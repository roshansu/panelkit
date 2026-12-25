# Spring Boot orders

Use Java 17 and Maven 3.9 and OpenSSL 3. Extract to a private folder. For a local demo only. Avoid shared terminals and do not capture logs. The app prints fresh random credentials for three local accounts on each start.

Run these commands in the project root. Use PowerShell or a POSIX terminal. Create the key pair once in a new folder. If you already have cert.pem and key.pem, skip the first command.

```
openssl req -x509 -newkey rsa:2048 -nodes -days 7 -keyout key.pem -out cert.pem -subj "/CN=127.0.0.1" -addext "subjectAltName=IP:127.0.0.1"
mvn package
java -jar target/orders-1.0.0.jar
```

Open https://127.0.0.1:8444/admin/ and use a LOCAL LOGIN username and password from your terminal. Use only your own local certificate. Compare its SHA-256 fingerprint with `openssl x509 -in cert.pem -noout -fingerprint -sha256`. For an isolated local demo you can trust that certificate for this site only. Never disable certificate checking globally.

1. Sign in as editor. Create Office chairs with status Draft. Save and edit the record to Paid.
2. Open another browser profile as viewer. Verify the saved row is visible and cannot be changed.
3. Stop with Ctrl+C and restart with the last command. Use a fresh browser profile and the new admin password. Verify the row persisted and delete it.

Local data is stored in `data/orders.mv.db`. Close private sessions to clear cached HTTP Basic credentials. Keep the unencrypted private key and database outside version control. Use managed identity, authorization based on real users, migrations and trusted TLS before deployment.

[PanelKit CRUD guide](https://roshansu.github.io/panelkit/#spring)
