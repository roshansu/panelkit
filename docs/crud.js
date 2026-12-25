const hosts = {
 express: {lang:"javascript", name:"Express", orm:"Prisma", db:"SQLite", file:"prisma/orders.db",
   port:8443, tools:"Node.js 22 and npm", check:"node --version\nnpm --version",
   install:"npm install\nnpm run setup", start:"npm start", model:"prisma/schema.prisma",
   mapping:"Prisma maps the Order model to a SQLite table. The setup command generates the client and creates the schema. The id mapping converts PanelKit’s string IDs to integers.",
   auth:"Express middleware checks the HTTP Basic credentials against an in-memory account map. The adapter reads the resulting req.user. The browser never supplies a trusted role."},
 spring: {lang:"java", name:"Spring Boot", orm:"Hibernate", db:"H2", file:"data/orders.mv.db",
   port:8444, tools:"JDK 17 and Maven 3.9", check:"java -version\nmvn -version",
   install:"mvn package", start:"java -jar target/orders-1.0.0.jar", model:"src/main/java/example/Purchase.java",
   mapping:"Hibernate maps Purchase to the orders table. Spring creates the file-backed H2 database on first launch. WRITE_DELAY=0 flushes each commit immediately. Schema updates are for this tutorial database only.",
   auth:"Spring Security verifies BCrypt passwords and assigns ROLE_viewer, ROLE_editor or ROLE_admin. The Spring controller embeds a CSRF token in the page. PanelKit sends it back with the session cookie on writes."},
 aspnet: {lang:"dotnet", name:"ASP.NET Core", orm:"Entity Framework Core", db:"SQLite", file:"orders.db",
   port:8445, tools:".NET 8 SDK", check:"dotnet --version",
   install:"dotnet build", start:"dotnet run --no-build --no-launch-profile", model:"Program.cs",
   mapping:"OrdersDb exposes the Orders table. EnsureCreated builds it on first start. The adapter maps Title and Status to writable properties and uses the generated integer Id for lookups.",
   auth:"The Basic handler creates a ClaimsPrincipal only after checking the password. The staff policy requires an authenticated role. PanelKit reads the role claims to enforce each operation."}
}
function crudGuide(key){
 const a=hosts[key], files=crudSources[key], origin='https://127.0.0.1:'+a.port
 const cert='openssl req -x509 -newkey rsa:2048 -nodes -days 7 -keyout key.pem -out cert.pem -subj "/CN=127.0.0.1" -addext "subjectAltName=IP:127.0.0.1"'
 const main=Object.keys(files)[0]
 const steps=[
 ['Create','Sign in as editor. Click New record, enter Office chairs for the title, select Draft and save.'],
 ['Read','Reload Orders. Find Office chairs in the table. In another browser profile, sign in as viewer and confirm the same record is visible.'],
 ['Update','Back in the editor profile, edit Office chairs, change Draft to Paid and save. Refresh the viewer page to confirm the change.'],
 ['Delete','After the restart check below, sign in as admin, delete Office chairs and refresh the table. The record should be gone.']
 ]
 return note('Local tutorial with temporary logins. '+go('deployment','Deploy '+a.name+' with client certificates and a managed database')+'.')+'<div class="crudtools"><a class="primary" download href="'+key+'-crud.zip">'+icons.Download+'Download '+a.name+' project</a><a href="'+base+'/tree/main/docs/crud/'+key+'">View source '+icons.ArrowUpRight+'</a></div>'+
 h('1. Prepare the project')+p('Extract the ZIP into a private folder and open a terminal beside README.md. You’ll need '+a.tools+' and OpenSSL 3. The project uses the published PanelKit 1.2.0 SDK. The database runs in the app process.')+
 code(a.check+'\nopenssl version')+p('Use a PowerShell or POSIX terminal. On Windows with Git for Windows installed, run this first in PowerShell if OpenSSL is missing from PATH.')+
 code('$env:Path += ";C:\\Program Files\\Git\\usr\\bin"','PowerShell')+
 h('2. Set up local HTTPS')+
 p('Generate a seven-day self-signed certificate in the extracted folder. Run this once in a fresh directory. It writes <code>cert.pem</code> and <code>key.pem</code> and will replace files with those names.')+
 code(cert+'\nopenssl x509 -in cert.pem -noout -fingerprint -sha256')+
 note('Keep the unencrypted private key on your machine. The example listens on loopback only. Use this certificate only for this local demo.')+
 h('3. Connect the database')+p(a.mapping+' The database file is <code>'+a.file+'</code>.')+
 code(a.install)+
 '<details><summary>Inspect the '+a.orm+' model</summary>'+code(key==='aspnet'?files[main].split('public class OrdersDb')[1].split('public sealed class LocalLogin')[0].replace(/^/,'public class OrdersDb'):files[a.model],a.model)+'</details>'+
 h('4. Start and sign in')+code(a.start)+
 p('Keep this terminal open. Look for three <code>LOCAL LOGIN</code> lines. Each shows a username followed by its temporary password. Open <a href="'+origin+'/admin/" target="_blank" rel="noopener">'+origin+'/admin/</a> and use the editor account. Keep the address exactly as shown, including 127.0.0.1.')+
 p('If your browser warns about the local certificate, compare its SHA-256 fingerprint with step 2. Only proceed for that exact certificate and address if your device policy allows it. Never disable browser certificate checks globally.')+
 p(a.auth)+note('Tutorial only. Passwords appear in the local terminal and change on restart. Keep logs private. HTTP Basic caches credentials. Use separate browser profiles to switch users and close private sessions when finished.')+
 h('5. Check permissions')+
 '<div class="perm"><table><thead><tr><th>Role</th><th>Read</th><th>Create</th><th>Update</th><th>Delete</th></tr></thead><tbody>'+
 ['viewer','editor','admin'].map((role,i)=>'<tr><th>'+role+'</th>'+[0,1,1,2].map(n=>'<td>'+(i>=n?'<span>Yes</span>':'No')+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>'+
 p('PanelKit checks permissions on the server. A missing or invalid login returns 401 on GET. An authenticated viewer cannot write. An editor cannot delete. Both forbidden operations return 403.')+
 h('6. Work with orders')+steps.map(([label,text],i)=>(i===3?'<h3>Check persistence</h3>'+p('Stop the server with Ctrl+C, run the start command again in the same folder, then sign in with the new admin password in a fresh profile. Office chairs should still be Paid.'):'')+p('<strong>'+label+'.</strong> '+text)).join('')+
 h('7. Inspect the code')+p('Open any file below. The source matches the starter ZIP. The form writes only title and status. The database supplies the primary key.')+
 Object.entries(files).map(([name,s])=>'<details><summary>'+name+'</summary>'+code(s,name)+'</details>').join('')+
 h('Troubleshooting')+p('<strong>401 after restarting.</strong> Close the old session and use the newest credentials. <strong>403 on save.</strong> Confirm the editor or admin account, original HTTPS address and port. Refresh the page to load a fresh session before editing.')+
 p('Use the '+go('hosting','integration guide')+' before adapting this starter. Replace terminal passwords with a managed identity provider, use trusted TLS and migrations, and enforce your application’s data access rules. These examples share one table across all three users.')
}
