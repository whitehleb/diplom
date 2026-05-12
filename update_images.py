"""
Update coworking images with unique, diverse Unsplash photos for each space.
Each coworking gets 3 unique photos matching its style.
"""
import ftplib
import io

# Each coworking: 3 unique, non-repeating photos
# Подобраны уникальные фото под стиль каждого коворкинга
update_images_content = """import os
import django

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'core.settings')
django.setup()

from spaces.models import Coworking

img_map = {
    "Ельцин Центр Коворкинг": [
        "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1497215842964-222b430dc094?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1517502884422-41eae696c396?auto=format&fit=crop&w=800&q=80"
    ],
    "ВЫСОЦКИЙ Coworking": [
        "https://images.unsplash.com/photo-1556761175-5973dc0f32d7?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1564069114553-7215e1ff1890?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1568992687947-868a62a9f521?auto=format&fit=crop&w=800&q=80"
    ],
    "Names Екатеринбург": [
        "https://images.unsplash.com/photo-1527192491265-7e15c55b1ed2?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80"
    ],
    "SmartSpace": [
        "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1462826303086-329426d1aef5?auto=format&fit=crop&w=800&q=80"
    ],
    "Free People": [
        "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1606857521015-7f9fcf423740?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=800&q=80"
    ],
    "Рубин Coworking": [
        "https://images.unsplash.com/photo-1556656736-4c8d50b4d455?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1498409785966-ab341407de6e?auto=format&fit=crop&w=800&q=80"
    ],
    "Креативный кластер «Домна»": [
        "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&w=800&q=80"
    ],
    "Clever Park Coworking": [
        "https://images.unsplash.com/photo-1604328698692-f76ea9498e76?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1560472355-536de3962603?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1572025442646-866d16c84a54?auto=format&fit=crop&w=800&q=80"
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
        print(f"  ✓ {cw.name}")

print(f"\\nUpdated images for {fixed} coworkings!")
"""

print("Connecting to FTP...")
ftp = ftplib.FTP('31.31.197.37')
ftp.login('u3473838', 'JKV465XehbMAAc9S')

# Upload the image update script
ftp.storbinary('STOR django_app/update_images.py', io.BytesIO(update_images_content.encode('utf-8')))
print("✓ update_images.py uploaded")

ftp.quit()
print("Done! Now trigger deploy.php to run it.")
