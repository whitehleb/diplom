import ftplib
import io

ftp = ftplib.FTP('31.31.197.37')
ftp.login('u3473838', 'JKV465XehbMAAc9S')

# On REG.RU shared hosting, Nginx handles SSL and proxies to Apache.
# Apache sees HTTP even for HTTPS requests. We check X-Forwarded-Proto instead.
htaccess_content = """Options +ExecCGI
AddHandler cgi-script .cgi
CGIPassAuth On

# Force HTTPS redirect (via Nginx proxy header)
RewriteEngine On
RewriteCond %{HTTP:X-Forwarded-Proto} !https
RewriteCond %{HTTPS} !=on
RewriteRule ^(.*)$ https://%{HTTP_HOST}/$1 [R=301,L]

# Pass Authorization header to CGI
RewriteCond %{HTTP:Authorization} ^(.*)
RewriteRule .* - [e=HTTP_AUTHORIZATION:%1]

# Route all non-file requests to Django CGI
RewriteCond %{REQUEST_FILENAME} !-f
RewriteRule ^(.*)$ dispatch.cgi/$1 [QSA,L]
""".encode('utf-8')

ftp.storbinary('STOR www/xn----btbbelpmbe0ahb0a.xn--p1ai/.htaccess', io.BytesIO(htaccess_content))
print("Uploaded .htaccess with fixed HTTPS redirect")
ftp.quit()
