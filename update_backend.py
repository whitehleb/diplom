import ftplib
import os

ftp = ftplib.FTP('31.31.197.37')
ftp.login('u3473838', 'JKV465XehbMAAc9S')

files = [
    ('backend/spaces/models.py', 'django_app/spaces/models.py'),
    ('backend/spaces/serializers.py', 'django_app/spaces/serializers.py'),
    ('backend/spaces/migrations/0004_coworking_image_url_2_coworking_image_url_3.py', 'django_app/spaces/migrations/0004_coworking_image_url_2_coworking_image_url_3.py'),
]

for local_path, remote_path in files:
    with open(os.path.join('/Users/glebshkurevskikh/Diplom', local_path), 'rb') as f:
        ftp.storbinary(f'STOR {remote_path}', f)
        print(f"Uploaded {remote_path}")

ftp.quit()
