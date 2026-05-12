import ftplib
import io

ftp = ftplib.FTP('31.31.197.37')
ftp.login('u3473838', 'JKV465XehbMAAc9S')

content = """<html>
    <head>
        <meta http-equiv="Content-Type" content="text/html; charset=UTF-8">
    </head>
    <body>Verification: d86425f7ff25eda0</body>
</html>""".encode('utf-8')

ftp.storbinary('STOR www/xn----btbbelpmbe0ahb0a.xn--p1ai/yandex_d86425f7ff25eda0.html', io.BytesIO(content))
print("Uploaded yandex_d86425f7ff25eda0.html")
ftp.quit()
