#!/bin/sh
set -eu
if [ -n "${MONGODB_URI:-}" ]; then
  exec node server/index.js
fi

# Single-container classroom deployment. Only Express listens on a public port.
mkdir -p /tmp/recall-db
mongod --bind_ip 127.0.0.1 --port 27017 --dbpath /tmp/recall-db \
  --wiredTigerCacheSizeGB 0.25 --logpath /tmp/recall-mongo.log --fork || {
    tail -n 30 /tmp/recall-mongo.log
    exit 1
  }
exec node server/index.js
