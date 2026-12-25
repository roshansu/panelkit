const engines={
 postgres:{
  title:'PostgreSQL',version:'17',port:5432,
  migration:'psql "host=db.example.org dbname=panelkit user=migrator sslmode=verify-full" -v ON_ERROR_STOP=1 -f migrations/postgres/001_orders.sql',
  express:'postgresql://orders_app:REPLACE@db.example.org:5432/panelkit?sslmode=require&sslaccept=strict',
  spring:'jdbc:postgresql://db.example.org:5432/panelkit?sslmode=verify-full',
  aspnet:'Host=db.example.org;Database=panelkit;Username=orders_app;Password=REPLACE;SSL Mode=VerifyFull'},
 mysql:{
  title:'MySQL',version:'8.4',port:3306,
  migration:'mysql --host=db.example.org --ssl-mode=VERIFY_IDENTITY --user=migrator -p panelkit < migrations/mysql/001_orders.sql',
  express:'mysql://orders_app:REPLACE@db.example.org:3306/panelkit?sslaccept=strict',
  spring:'jdbc:mysql://db.example.org:3306/panelkit?sslMode=VERIFY_IDENTITY',
  aspnet:'Server=db.example.org;Database=panelkit;User ID=orders_app;Password=REPLACE;SslMode=VerifyFull'},
 sqlserver:{
  title:'SQL Server',version:'2022',port:1433,
  migration:'sqlcmd -N -S tcp:db.example.org,1433 -U migrator -d panelkit -b -i migrations/sqlserver/001_orders.sql',
  express:'sqlserver://db.example.org:1433;database=panelkit;user=orders_app;password=REPLACE;encrypt=true;trustServerCertificate=false',
  spring:'jdbc:sqlserver://db.example.org:1433;databaseName=panelkit;encrypt=true;trustServerCertificate=false',
  aspnet:'Server=tcp:db.example.org,1433;Initial Catalog=panelkit;User ID=orders_app;Password=REPLACE;Encrypt=True;TrustServerCertificate=False'},
 mongodb:{
  title:'MongoDB',version:'8 replica set',port:27017,
  migration:'mongosh "mongodb://db.example.org:27017/panelkit?replicaSet=rs0&tls=true" --username migrator --authenticationDatabase admin --file migrations/mongodb/001_orders.js --password',
  uri:'mongodb://orders_app:REPLACE@db.example.org:27017/panelkit?replicaSet=rs0&authSource=admin&tls=true'}
}
function deployment(){
 const choice=location.hash.split('/')[2]
 const engine=Object.hasOwn(engines,choice)?choice:'postgres'
 const db=engines[engine], key=hostFor(lang), host=hosts[key], mongo=engine==='mongodb'
 const options=Object.entries(engines).map(([id,e])=>'<a href="#deployment/'+lang+'/'+id+'" '+(id===engine?'aria-current="true"':'')+'>'+e.title+'</a>').join('')
 const build={express:'npm ci --include=dev\nnpm audit --audit-level=high\nnpx --no-install prisma generate --schema '+engine+'.prisma\nnpm prune --omit=dev --ignore-scripts',spring:'mvn package',aspnet:'dotnet publish -c Release -o publish'}[key]
 const start={express:'/usr/bin/node server.mjs',spring:'/usr/bin/java -jar target/orders-1.0.0.jar',aspnet:'/usr/bin/dotnet publish/Orders.dll'}[key]
 const credentials=key==='spring'&&!mongo?'\nDB_USER=orders_app\nDB_PASS=REPLACE':''
 const binding='ENGINE='+engine+'\nORIGIN=https://orders.example.org:8443\nKEY_DIR=/etc/panelkit/keys\nDATABASE_URL="'+(db.uri||db[key])+'"'+credentials
 return '<div class="dbselect" aria-label="Database">'+options+'</div>'+
 '<div class="crudtools"><a class="primary" download href="'+key+'-production.zip">'+icons.Download+'Download '+host.name+' deployment</a><a href="'+base+'/tree/main/docs/deploy/'+key+'">View code '+icons.ArrowUpRight+'</a></div>'+
 p('Deploy a private Orders panel on Linux with systemd. This configuration pairs <strong>'+host.name+'</strong> with <strong>'+db.title+'</strong> using '+(mongo&&key==='spring'?'the MongoDB Java driver':host.orm)+'. It shares one dataset across staff and authenticates each person with a client certificate.')+
 note('Use the deployment ZIP above. The '+go(key,'local CRUD tutorial')+' uses temporary passwords and a different database schema. This guide starts with a new database. It will not transfer existing records.')+
 h('1. Prepare the host')+
 p('Use a dedicated Linux VM with '+host.tools+', OpenSSL 3 and the '+db.title+' client tools. Use current supported security patches. Create a non-login service account and restricted directories. These commands assume sudo access and a fresh host.')+
 code('sudo useradd --system --home-dir /var/lib/panelkit --shell /usr/sbin/nologin panelkit\nsudo install -d -o root -g panelkit -m 0750 /etc/panelkit /etc/panelkit/keys\nsudo install -d -o root -g root -m 0755 /opt/panelkit/releases')+
 p('Resolve orders.example.org to your private endpoint. Replace that hostname everywhere. Restrict TCP 8443 to staff networks. TLS must reach the application directly or via TCP passthrough. An HTTP proxy that terminates TLS will discard the client certificate.')+
 h('2. Provision the database')+
 p('Create a dedicated panelkit database on '+db.title+' '+db.version+'. Allow TCP '+db.port+' from the application and migration hosts only. Require encrypted connections on the database server. Install the database CA for the driver and CLI. Use a certificate whose DNS name matches db.example.org after substitution.')+
 p(mongo?'Use a replica set with a writable primary. Create separate migrator and orders_app users in admin. The migration creates a validated orders collection with string UUIDs.':'Use the default schema ('+(engine==='postgres'?'public':engine==='sqlserver'?'dbo':'panelkit')+'). Give migrator schema creation rights. Use a separate orders_app login for runtime.' )+
 h('3. Apply migration 001')+
 p('Extract the project on a trusted build machine. Back up the target and check restore access. Run one migration job from the project root with the migration account. Use the client password prompt or a private credential store.')+
 code(db.migration)+code(mongo?'db.panelkit_migrations.findOne({_id: 1})\ndb.orders.getIndexes()':'SELECT version_no, applied_at FROM panelkit_migrations;\nSELECT id, title, status FROM orders WHERE 1=0;',mongo?'mongosh · panelkit':'SQL · panelkit')+
 p('Confirm version 1, the orders schema and the primary key. Grant orders_app only read, insert, update and delete on orders and read on panelkit_migrations. Reapplying a completed baseline is supported. It does not repair schema drift. If a migration stops partway, inspect the schema and restore the snapshot before retrying. Keep future changes in new numbered files.')+
 h('4. Configure mutual TLS')+
 p('Request a server certificate for the public DNS name and a separate client certificate for each staff member. Use a dedicated private client CA that signs the staff certificates directly. Require the clientAuth extended key usage. Keep the CA signing key offline and each staff private key on its own managed device.')+
 p('Place the server certificate chain in server.pem, the matching unencrypted PKCS#8 key in server.key and the public client CA certificate in clients.pem. Never upload these files to GitHub. Verify each user’s public certificate, then calculate its fingerprint on the enrollment machine.')+
 code("openssl verify -purpose sslclient -CAfile clients.pem alice.pem\nopenssl x509 -in alice.pem -outform DER | openssl dgst -sha256 -r | cut -d' ' -f1")+
 p('Create roles.json with one lowercase 64-character hex fingerprint per person. Replace every placeholder. Only grant admin to staff who must delete orders.')+
 code('{\n  "VIEWER_FINGERPRINT": "viewer",\n  "EDITOR_FINGERPRINT": "editor",\n  "ADMIN_FINGERPRINT": "admin"\n}','roles.json')+
 code('sudo install -o root -g panelkit -m 0640 server.pem server.key clients.pem roles.json /etc/panelkit/keys/')+
 p('Use your device management system to install each user’s certificate and key in their browser profile. Unlisted certificates are denied. To remove access, remove the fingerprint, restart every instance, revoke the certificate at the CA and verify denial. This starter does not poll an online revocation service.')+
 h('5. Configure the service')+
 p('Write the following settings to /etc/panelkit/orders.env using your secret manager. Keep it root-owned and mode 0600. Replace REPLACE with the application credential using driver-specific escaping. Do not paste secrets into shell history. The origin must match the browser exactly, without a trailing slash.')+
 code(binding,'orders.env')+
 p('Verify your driver rejects a mismatched database certificate in staging. Require TLS on the database even when using a private network. The CI containers are disposable and use isolated loopback connections.')+
 h('6. Build and start')+
 p('Use the extracted project directory on a build worker matching the target operating system and architecture. '+(key==='express'?'Generate the client for this exact engine. Changing engines requires a new build. ':'')+'Check the executable path in the start wrapper against your server. Build without production credentials.')+
 code(build+'\nprintf \'%s\\n\' \'#!/bin/sh\' \'exec '+start+'\' > start\nchmod 755 start')+
 p('Copy the built directory to a new immutable release folder on the target. The following example assumes you are on the target in a clean staging directory containing only the built project, its dependencies and the wrapper.')+
 code('sudo mkdir /opt/panelkit/releases/orders-001\nsudo cp -R . /opt/panelkit/releases/orders-001/\nsudo chown -R root:root /opt/panelkit/releases/orders-001\nsudo ln -sfn /opt/panelkit/releases/orders-001 /opt/panelkit/current\nsudo install -m 0644 panelkit.service /etc/systemd/system/panelkit.service\nsudo systemctl daemon-reload\nsudo systemctl enable --now panelkit\nsudo systemctl status panelkit')+
 h('7. Verify access')+
 p('Open https://orders.example.org:8443/admin/ using your configured DNS name. Select the appropriate staff certificate. In staging, verify that a client without a certificate cannot connect and an unlisted staff certificate cannot read orders.')+
 code('curl --fail --cert alice.pem --key alice.key "https://orders.example.org:8443/admin/api/Orders?limit=1"')+
 p('Use separate browser profiles. Confirm a viewer can read but cannot save. Have an editor create a Draft order, change it to Paid and verify that delete is denied. Restart the service and confirm the row remains before deleting it as admin.')+
 h('8. Operate and roll back')+
 p('Monitor failed TLS handshakes, 403 and 5xx responses, database timeouts, disk usage and certificate expiry. Forward service logs to a restricted sink. Avoid recording secrets or order contents. Test backup restoration and an access revocation before admitting staff.')+
 p('For the next rollout, create a new release folder, verify schema compatibility, switch the current symlink and restart. To roll back, pause writes, point the symlink to the previous compatible build and restart. If the schema is incompatible, restore a verified backup into a separate database, reconcile newer writes and switch the connection after verification.')+
 p('<a href="'+base+'/actions/workflows/production.yml">View the database test matrix ↗</a>')
}
