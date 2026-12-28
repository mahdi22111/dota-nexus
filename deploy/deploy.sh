#!/usr/bin/env bash
# استقرار یا به‌روزرسانی روی VPS
set -euo pipefail

cd "$(dirname "$0")/.."

echo ">> دریافت آخرین نسخه"
git pull --ff-only

echo ">> ساخت و اجرای مجدد کانتینر"
docker compose up -d --build

echo ">> پاکسازی تصاویر قدیمی"
docker image prune -f

echo ">> بررسی سلامت"
sleep 5
curl -fsS http://127.0.0.1:3000/ > /dev/null && echo "سایت بالاست ✔"
