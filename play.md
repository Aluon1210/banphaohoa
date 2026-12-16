docker compose up -d --no-build --force-recreate &&
docker compose ps &&
nginx -t &&
systemctl reload nginx