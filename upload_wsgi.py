import ftplib
import io

ftp = ftplib.FTP('31.31.197.37')
ftp.login('u3473838', 'JKV465XehbMAAc9S')

wsgi_content = """import sys
import os

INTERP = "/var/www/u3473838/data/django_app/venv/bin/python"
if sys.executable != INTERP:
    os.execl(INTERP, INTERP, *sys.argv)

sys.path.insert(0, "/var/www/u3473838/data/django_app")
os.environ['DJANGO_SETTINGS_MODULE'] = 'core.settings'

from django.core.wsgi import get_wsgi_application
application = get_wsgi_application()
""".encode('utf-8')

# Upload passenger_wsgi.py to BOTH places just in case
ftp.storbinary('STOR django_app/passenger_wsgi.py', io.BytesIO(wsgi_content))
ftp.storbinary('STOR www/xn----btbbelpmbe0ahb0a.xn--p1ai/passenger_wsgi.py', io.BytesIO(wsgi_content))

print("Uploaded passenger_wsgi.py")
ftp.quit()
