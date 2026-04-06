import os
import sys

# Set the path to your Django app
sys.path.insert(0, os.path.dirname(__file__))

# Point to your settings module
os.environ.setdefault("DJANGO_SETTINGS_MODULE", "core.settings")

# Allow PyMySQL to act as MySQLdb
try:
    import pymysql
    pymysql.install_as_MySQLdb()
except ImportError:
    pass

from django.core.wsgi import get_wsgi_application
application = get_wsgi_application()
