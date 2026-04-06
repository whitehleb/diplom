import paramiko

host = '31.31.197.37'
user = 'u3473838'
password = '8H8q8SyXaQHUs0y0'

print("Attempting SSH connection...")
client = paramiko.SSHClient()
client.set_missing_host_key_policy(paramiko.AutoAddPolicy())
try:
    client.connect(host, username=user, password=password, port=22, timeout=10)
    print("SSH connection successful!")
    
    wsgi_content = """import sys
import os

INTERP = "/var/www/u3473838/data/django_app/venv/bin/python"
if sys.executable != INTERP:
    os.execl(INTERP, INTERP, *sys.argv)

sys.path.append(os.getcwd())
os.environ['DJANGO_SETTINGS_MODULE'] = 'core.settings'

from django.core.wsgi import get_wsgi_application
application = get_wsgi_application()
"""
    
    cgi_content = """#!/var/www/u3473838/data/django_app/venv/bin/python
import sys
import os

sys.path.insert(0, '/var/www/u3473838/data/django_app')
os.environ['DJANGO_SETTINGS_MODULE'] = 'core.settings'

from django.core.wsgi import get_wsgi_application
from wsgiref.handlers import CGIHandler

application = get_wsgi_application()

CGIHandler().run(application)
"""
    htaccess_content = """Options +ExecCGI
AddHandler cgi-script .cgi
RewriteEngine On
RewriteCond %{REQUEST_FILENAME} !-f
RewriteRule ^(.*)$ dispatch.cgi/$1 [QSA,L]
"""
    commands = [
        "tail -n 20 ~/logs/xn----btbbelpmbe0ahb0a.xn--p1ai.error.log"
    ]
    
    for cmd in commands:
        print(f"Executing: {cmd}")
        stdin, stdout, stderr = client.exec_command(cmd)
        print(stdout.read().decode())
        err = stderr.read().decode()
        if err:
            print("ERROR", err)
            
except Exception as e:
    print("Failed to connect or execute:", e)
finally:
    client.close()
