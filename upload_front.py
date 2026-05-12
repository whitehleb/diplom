import ftplib
import io

ftp = ftplib.FTP('31.31.197.37')
ftp.login('u3473838', 'JKV465XehbMAAc9S')

# Upload frontend
with open('/Users/glebshkurevskikh/Diplom/frontend/frontend.zip', 'rb') as f:
    ftp.storbinary('STOR www/xn----btbbelpmbe0ahb0a.xn--p1ai/frontend.zip', f)

with open('/Users/glebshkurevskikh/Diplom/deploy.php', 'rb') as f:
    ftp.storbinary('STOR www/xn----btbbelpmbe0ahb0a.xn--p1ai/deploy.php', f)

update_images_content = """import os
import django

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'core.settings')
django.setup()

from spaces.models import Coworking

# Image mappings
img_map = {
    "Ельцин Центр Коворкинг": [
        "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1556761175-5973dc0f32d7?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1527192491265-7e15c55b1ed2?auto=format&fit=crop&w=800&q=80"
    ],
    "ВЫСОЦКИЙ Coworking": [
        "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1556656736-4c8d50b4d455?auto=format&fit=crop&w=800&q=80"
    ],
    "Names Екатеринбург": [
        "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1604328698692-f76ea9498e76?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80"
    ],
    "SmartSpace": [
        "https://images.unsplash.com/photo-1527192491265-7e15c55b1ed2?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1556761175-5973dc0f32d7?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&w=800&q=80"
    ],
    "Free People": [
        "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1556656736-4c8d50b4d455?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=800&q=80"
    ],
    "Рубин Coworking": [
        "https://images.unsplash.com/photo-1556656736-4c8d50b4d455?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1604328698692-f76ea9498e76?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80"
    ],
    "Креативный кластер «Домна»": [
        "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1556761175-5973dc0f32d7?auto=format&fit=crop&w=800&q=80"
    ],
    "Clever Park Coworking": [
        "https://images.unsplash.com/photo-1604328698692-f76ea9498e76?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1527192491265-7e15c55b1ed2?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1556656736-4c8d50b4d455?auto=format&fit=crop&w=800&q=80"
    ]
}

fixed = 0
for cw in Coworking.objects.all():
    if cw.name in img_map:
        cw.image_url = img_map[cw.name][0]
        cw.image_url_2 = img_map[cw.name][1]
        cw.image_url_3 = img_map[cw.name][2]
        cw.save()
        fixed += 1

print(f"Updated images for {fixed} coworkings!")
"""

ftp.storbinary('STOR django_app/update_images.py', io.BytesIO(update_images_content.encode('utf-8')))

print("Deploy trigger uploaded")
ftp.quit()
