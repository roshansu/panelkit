# Orders deployment starter

Follow the [PanelKit deployment guide](https://roshansu.github.io/panelkit/#deployment) for your host and database. This archive contains one application, four alternative baseline migrations and a Linux systemd unit. Use one engine and a fresh dedicated database. It does not import or convert tutorial data.

## Required settings

Use ENGINE=postgres, mysql, sqlserver or mongodb. Set ORIGIN to the exact public HTTPS origin without a trailing slash. The service listens on 8443. Use direct TLS or TCP passthrough only. Set KEY_DIR to an absolute private directory containing server.pem, server.key, clients.pem and roles.json. The role file maps lower-case SHA-256 hashes of client certificate DER bytes (no colons) to viewer, editor or admin. Use separate end-user certificates signed directly by the dedicated client CA. Never distribute the CA signing key. Remove an entry and restart all instances to revoke access.

Set DATABASE_URL using the selected framework's driver syntax. Spring SQL requires DB_USER and DB_PASS separately. MongoDB uses database panelkit and a replica set. Require verified TLS, a dedicated application account and separate migration credentials. Do not commit secrets, record environment dumps or use development certificates.

## Operations

Apply migrations/ENGINE/001_orders to an empty database before starting. Use a single migration job. Check the panelkit_migrations record and schema before granting application access. Keep numbered migrations immutable. Take and test backups before changes. MySQL and MongoDB DDL can partially succeed. Inspect and repair partial runs before retrying. The application uses a shared staff dataset. There is no per-tenant isolation, user interface for enrollment or automatic revocation feed.

Run under a dedicated system user. Only expose the listener inside a private network. Restrict inbound access, set resource limits, enforce database encryption, centralize access logs, monitor certificate expiry and test restore and role changes before go-live. The systemd unit requires an executable start wrapper as described in the guide.
