"""
Deploy script: uploads updated frontend + backend files to hosting.
"""
import ftplib
import os

BASE = '/Users/glebshkurevskikh/Diplom'

print("Connecting to FTP...")
ftp = ftplib.FTP('31.31.197.37')
ftp.login('u3473838', 'JKV465XehbMAAc9S')
print("Connected!")

# 1. Upload frontend.zip
print("\n[1/3] Uploading frontend.zip...")
with open(f'{BASE}/frontend/frontend.zip', 'rb') as f:
    ftp.storbinary('STOR www/xn----btbbelpmbe0ahb0a.xn--p1ai/frontend.zip', f)
print("  ✓ frontend.zip uploaded")

# 2. Upload deploy.php trigger
print("\n[2/3] Uploading deploy.php...")
with open(f'{BASE}/deploy.php', 'rb') as f:
    ftp.storbinary('STOR www/xn----btbbelpmbe0ahb0a.xn--p1ai/deploy.php', f)
print("  ✓ deploy.php uploaded")

# 3. Upload updated backend files
print("\n[3/3] Uploading backend files...")
backend_files = [
    ('backend/bookings/views.py', 'django_app/bookings/views.py'),
    ('backend/payments/views.py', 'django_app/payments/views.py'),
    ('backend/core/settings.py', 'django_app/core/settings.py'),
]

for local_path, remote_path in backend_files:
    full_path = os.path.join(BASE, local_path)
    with open(full_path, 'rb') as f:
        ftp.storbinary(f'STOR {remote_path}', f)
        print(f"  ✓ {remote_path}")

ftp.quit()
print("\n✅ All files uploaded!")
print("Now open deploy.php in browser to extract frontend:")
print("   https://xn----btbbelpmbe0ahb0a.xn--p1ai/deploy.php")
