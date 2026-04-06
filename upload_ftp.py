import ftplib
import io

ftp = ftplib.FTP('31.31.197.37')
ftp.login('u3473838', 'JKV465XehbMAAc9S')

# Upload .env
env_content = "USE_MYSQL=true\nMYSQL_DATABASE=u3473838_default\nMYSQL_USER=u3473838_default\nMYSQL_PASSWORD=Dp5zy2UyJ7b6fGuU\nMYSQL_HOST=localhost\n".encode('utf-8')
ftp.storbinary('STOR django_app/.env', io.BytesIO(env_content))
print("Uploaded .env")

# Upload .htaccess
htaccess_content = "PassengerEnabled on\nPassengerAppRoot /var/www/u3473838/data/django_app\nPassengerAppType wsgi\nPassengerStartupFile passenger_wsgi.py\n".encode('utf-8')
ftp.storbinary('STOR www/xn----btbbelpmbe0ahb0a.xn--p1ai/.htaccess', io.BytesIO(htaccess_content))
print("Uploaded .htaccess")

ftp.quit()
