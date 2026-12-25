#!/usr/bin/env bash
# Disposable credentials for the isolated CI network only.
set -euo pipefail
umask 077
mkdir "$KEY_DIR"
cd "$KEY_DIR"
openssl req -newkey rsa:2048 -nodes -x509 -days 1 -subj /CN=TestOnly -keyout root.key -out clients.pem -addext basicConstraints=critical,CA:TRUE -addext keyUsage=critical,keyCertSign,cRLSign 2>/dev/null
for who in server viewer editor admin unknown; do
  purpose=clientAuth
  if [[ $who == server ]]; then purpose=serverAuth; fi
  openssl req -nodes -new -newkey rsa:2048 -subj "/CN=$who" -out request -keyout "$who.key" 2>/dev/null
  printf 'basicConstraints=critical,CA:FALSE\nsubjectAltName=IP:127.0.0.1\nextendedKeyUsage=%s\nkeyUsage=critical,digitalSignature,keyEncipherment\n' "$purpose" > ext
  openssl x509 -req -in request -CA clients.pem -CAkey root.key -CAcreateserial -days 1 -extfile ext -out "$who.pem"
done
python3 - <<'PY'
from pathlib import Path
import hashlib,ssl,json
Path('roles.json').write_text(json.dumps({hashlib.sha256(ssl.PEM_cert_to_DER_cert(Path(role+'.pem').read_text())).hexdigest():role for role in ['viewer','editor','admin']}))
PY
