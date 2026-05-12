import ftplib
import io

ftp = ftplib.FTP('31.31.197.37')
ftp.login('u3473838', 'JKV465XehbMAAc9S')

migrate_content = """#!/var/www/u3473838/data/django_app/venv/bin/python
import sys
import os

print("Content-Type: text/plain\\n")

os.chdir('/var/www/u3473838/data/django_app')
result = os.popen('/var/www/u3473838/data/django_app/venv/bin/python manage.py migrate').read()
print(result)
"""

# Upload migrate.cgi
ftp.storbinary('STOR www/xn----btbbelpmbe0ahb0a.xn--p1ai/migrate.cgi', io.BytesIO(migrate_content.encode('utf-8')))

try:
    ftp.sendcmd('SITE CHMOD 755 www/xn----btbbelpmbe0ahb0a.xn--p1ai/migrate.cgi')
except:
    pass

ftp.quit()
