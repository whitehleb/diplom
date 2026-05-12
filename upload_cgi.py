import ftplib
import io

ftp = ftplib.FTP('31.31.197.37')
ftp.login('u3473838', 'JKV465XehbMAAc9S')

cgi_content = """#!/var/www/u3473838/data/django_app/venv/bin/python
import sys
import os

sys.path.insert(0, '/var/www/u3473838/data/django_app')
os.environ['DJANGO_SETTINGS_MODULE'] = 'core.settings'

from django.core.wsgi import get_wsgi_application
from wsgiref.handlers import CGIHandler

application = get_wsgi_application()
CGIHandler().run(application)
""".encode('utf-8')

htaccess_content = """Options +ExecCGI
AddHandler cgi-script .cgi
CGIPassAuth On
RewriteEngine On
RewriteCond %{HTTP:Authorization} ^(.*)
RewriteRule .* - [e=HTTP_AUTHORIZATION:%1]
RewriteCond %{REQUEST_FILENAME} !-f
RewriteRule ^(.*)$ dispatch.cgi/$1 [QSA,L]
""".encode('utf-8')

# Upload dispatch.cgi and .htaccess
ftp.storbinary('STOR www/xn----btbbelpmbe0ahb0a.xn--p1ai/dispatch.cgi', io.BytesIO(cgi_content))
ftp.storbinary('STOR www/xn----btbbelpmbe0ahb0a.xn--p1ai/.htaccess', io.BytesIO(htaccess_content))

# Make dispatch.cgi executable using SITE CHMOD
try:
    ftp.sendcmd('SITE CHMOD 755 www/xn----btbbelpmbe0ahb0a.xn--p1ai/dispatch.cgi')
except Exception as e:
    print("CHMOD failed over FTP, will need SSH if it fails:", e)

print("Uploaded CGI and .htaccess")
ftp.quit()
