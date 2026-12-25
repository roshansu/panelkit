# Signing and publishing PanelKit

GitHub releases, operating system trust and public package registries are separate. A passing package build does not establish a publisher identity. Do not send private keys in a message or put them in the repository. Rotate credentials after any unintended disclosure.

## GitHub settings

1. As a repository administrator open [Settings → Environments](https://github.com/roshansu/panelkit/settings/environments). Create platform-signing and sdk-publishing using those exact names.
2. In each environment restrict deployment branches to main, configure a trusted reviewer and enable approval protection where available. Protect main against direct unreviewed workflow changes. Review changes to scripts and actions before approving a deployment.
3. Add entries marked var below under Environment variables. All others belong in Environment secrets. Use the original case. Enter each value separately. Do not paste a whole environment file.
4. With an authenticated GitHub CLI and Node installed, run node release/check-setup.mjs from the source directory. The checker lists missing names only and cannot certify that a key works. Use --example without a login. Only the selected provider needs credentials.

## Windows

### Managed signing

Follow [Microsoft Artifact Signing setup](https://learn.microsoft.com/en-us/azure/artifact-signing/quickstart). Check eligibility for public trust in your country and account category before paying. Create an Azure signing account, complete identity validation and create a Public Trust certificate profile. A private trust profile does not establish general public trust.

Create an Entra application and a federated credential for GitHub Actions. Select organization roshansu, repository panelkit, entity Environment and name platform-signing. The subject is repo:roshansu/panelkit:environment:platform-signing. Use audience api://AzureADTokenExchange and issuer https://token.actions.githubusercontent.com. Grant its service principal the certificate profile signer role scoped to this profile. The signing key stays in Azure.

| Entry | Source |
| --- | --- |
| AZURE_CLIENT_ID | Entra application client ID |
| AZURE_TENANT_ID | Directory tenant ID |
| AZURE_SUBSCRIPTION_ID | Subscription containing the account |
| var AZURE_SIGNING_ENDPOINT | Account regional HTTPS endpoint from Azure |
| var AZURE_SIGNING_ACCOUNT | Signing account name |
| var AZURE_CERTIFICATE_PROFILE | Exact profile name |

Open [Platform signing](https://github.com/roshansu/panelkit/actions/workflows/platform.yml), select main, target windows and provider azure. The [Azure action](https://github.com/Azure/artifact-signing-action) signs both architectures. The workflow checks the signatures and timestamps.

### Existing exportable certificates

If a certificate authority already issued you an exportable Windows code-signing identity permitted for this use, select pfx. Put the base64 PFX in WINDOWS_PFX_BASE64 and its password in WINDOWS_PFX_PASSWORD. To copy an authorized file on Windows use PowerShell locally.

    [Convert]::ToBase64String([IO.File]::ReadAllBytes((Resolve-Path .\signing.pfx))) | Set-Clipboard

Clear the clipboard after saving. Do not export hardware-backed keys or try to convert a public certificate into a PFX without a private identity. Use the issuing provider's integration for hardware tokens. Self-signed certificates do not establish public trust.

## macOS

1. Enroll in the [Apple Developer Program](https://developer.apple.com/programs/enroll/). On a Mac, use Keychain Access to create a certificate signing request. Follow Apple's [Developer ID instructions](https://developer.apple.com/help/account/certificates/create-developer-id-certificates/) to request Developer ID Application for an executable. The Account Holder or another eligible team member must perform this step.
2. Install the issued certificate in the same keychain. Under My Certificates export the certificate and associated private key as an encrypted .p12. Use security find-identity -v -p codesigning to find the full identity label.
3. Request [App Store Connect API access](https://developer.apple.com/help/app-store-connect/get-started/app-store-connect-api/). In Users and Access → Integrations create a team API key authorized for notarization. Record the key ID and issuer ID. Download the .p8 once and store it securely.
4. Copy each file separately using base64 < identity.p12 | pbcopy and base64 < AuthKey.p8 | pbcopy on a trusted Mac. Clear the clipboard after each secret is saved. Base64 is an encoding, not encryption.

| Environment secret | Value |
| --- | --- |
| APPLE_P12_BASE64 | Encoded .p12 identity |
| APPLE_P12_PASSWORD | Export password |
| APPLE_SIGN_IDENTITY | Full Developer ID Application label including team ID |
| APPLE_API_KEY_BASE64 | Encoded .p8 team key |
| APPLE_KEY_ID | App Store Connect key ID |
| APPLE_ISSUER_ID | App Store Connect issuer ID |

Run Platform signing on main with target macos. The job checks the channel manifest, signs both architectures, submits the ZIP to Apple, requires an Accepted result and runs Gatekeeper assessment. Inspect the receipt and artifacts. The raw CLI ZIP has no stapled offline ticket. Windows and macOS can be run independently.

## SDK registries

Use [Publish SDK](https://github.com/roshansu/panelkit/actions/workflows/publish.yml) on main. Select operation verify first. It performs a dry run or build only. Publish is a separate, deliberate operation. Confirm package names, versions, license, namespace ownership and reviewers first. Never overwrite an existing package version.

* **npm**. Sign in, enable 2FA and confirm permission to create @panelkit/core in the panelkit scope. Configure [trusted publishing](https://docs.npmjs.com/trusted-publishers/) for roshansu/panelkit, publish.yml and sdk-publishing where supported. Leave NPM_TOKEN unset for trusted publishing. For initial publication where needed use a short-lived [granular token](https://docs.npmjs.com/creating-and-viewing-access-tokens/) limited to the correct scope and authorized for unattended publishing. Store as NPM_TOKEN and revoke after bootstrap.
* **Maven Central**. [Verify the namespace](https://central.sonatype.org/register/namespace/) dev.panelkit by proving control of panelkit.dev. If you do not control that domain, verify an alternative such as io.github.roshansu and change the Maven coordinates and consumer documentation before publication. Generate a Central Portal user token. Save its username as CENTRAL_USER and password as CENTRAL_TOKEN. Create a separate OpenPGP release-signing key, publish its public key, and store its ASCII-armored private key and passphrase as MAVEN_GPG_PRIVATE_KEY and MAVEN_GPG_PASSPHRASE. The [Central plugin](https://central.sonatype.org/publish/publish-portal-maven/) signs and publishes after validation. Never reuse the CLI update signing key.
* **NuGet**. Create a nuget.org account and establish rights to PanelKit. Configure a [trusted publishing policy](https://learn.microsoft.com/en-us/nuget/nuget-org/trusted-publishing) for this repository, publish.yml and sdk-publishing. Set var NUGET_USER to your NuGet username. Alternatively leave NUGET_USER empty and configure a scoped expiring NUGET_API_KEY with permission to create and publish PanelKit. Use the [NuGet publishing guide](https://learn.microsoft.com/en-us/nuget/nuget-org/publish-a-package) to confirm ownership and publication.

## Promotion

The platform jobs produce review artifacts. Signing changes file bytes. Preserve the signed files, rebuild all release hashes and Ed25519 metadata, regenerate the pinned installers and publish a new patch version. Never retrofit a different binary into a published version. Verify the signatures on clean Windows and macOS machines and test upgrades before promoting a signed channel. The public 1.1.0 release does not claim OS signatures or registry availability.
