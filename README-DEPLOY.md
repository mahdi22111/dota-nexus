# استقرار Dota Nexus روی VPS (Ubuntu 22.04 / 24.04)

## ۱. آماده‌سازی سرور
```bash
sudo apt update && sudo apt upgrade -y
curl -fsSL https://get.docker.com | sudo sh
sudo apt install -y nginx certbot python3-certbot-nginx git
sudo usermod -aG docker $USER   # بعد از این دستور یک بار خارج و دوباره وصل شوید
```

فایروال (فقط SSH و HTTP/HTTPS باز باشد):
```bash
sudo ufw allow OpenSSH
sudo ufw allow 'Nginx Full'
sudo ufw enable
```

## ۲. اتصال دامنه
در پنل DNS دامنه، یک رکورد **A** به IP سرور اضافه کنید. صبر کنید تا منتشر شود.

## ۳. دریافت کد و اجرا
```bash
git clone <https://github.com/mahdi22111/dota-nexus> ~/dota-nexus
cd ~/dota-nexus
docker compose up -d --build
curl -I http://127.0.0.1:3000   # باید 200 برگرداند
```

## ۴. تنظیم Nginx
```bash
sudo cp deploy/nginx.conf /etc/nginx/sites-available/dota-nexus
sudo nano /etc/nginx/sites-available/dota-nexus   # example.com را با دامنهٔ خودتان عوض کنید
sudo ln -s /etc/nginx/sites-available/dota-nexus /etc/nginx/sites-enabled/
sudo rm -f /etc/nginx/sites-enabled/default
sudo nginx -t && sudo systemctl reload nginx
```

## ۵. گواهی SSL (HTTPS)
```bash
sudo certbot --nginx -d example.com -d www.example.com
```
certbot تمدید خودکار را هم تنظیم می‌کند.

## ۶. به‌روزرسانی بعد از هر تغییر
```bash
cd ~/dota-nexus
./deploy/deploy.sh
```

## دستورات مفید
```bash
docker compose logs -f web     # لاگ زنده
docker compose restart web     # ری‌استارت
docker compose ps              # وضعیت
```

## نکات
- کانتینر فقط روی `127.0.0.1:3000` گوش می‌دهد و از بیرون مستقیم در دسترس نیست.
- فونت Vazirmatn موقع ساخت از Google Fonts دانلود می‌شود، پس سرور باید به اینترنت دسترسی داشته باشد.
- اعداد فعلی **نمایشی** هستند. بعد از مرحلهٔ ۳ داده‌ی واقعی OpenDota جایگزین می‌شود.
