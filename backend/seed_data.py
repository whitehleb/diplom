import os
import django

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'core.settings')
django.setup()

from spaces.models import Coworking, Tariff
from django.contrib.auth import get_user_model

User = get_user_model()

# Create superuser if not exists
if not User.objects.filter(username='admin').exists():
    User.objects.create_superuser('admin', 'admin@example.com', 'admin')

# Coworkings Data
coworkings_data = [
    {
        'name': 'Ельцин Центр Коворкинг',
        'address': 'г. Екатеринбург, ул. Бориса Ельцина, 3',
        'latitude': 56.8443,
        'longitude': 60.5898,
        'description': 'Современный коворкинг в самом центре города с видом на Городской пруд. Идеально для фрилансеров и небольших команд.',
        'image_url': 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80',
        'tariffs': [
            {'name': 'Горячий стол (День)', 'space_type': 'DESK', 'price': 800.00, 'period': 'DAILY'},
            {'name': 'Закрепленное место (Месяц)', 'space_type': 'DESK', 'price': 12000.00, 'period': 'MONTHLY'},
            {'name': 'Переговорная (Час)', 'space_type': 'MEETING_ROOM', 'price': 1500.00, 'period': 'HOURLY'},
        ]
    },
    {
        'name': 'ВЫСОЦКИЙ Coworking',
        'address': 'г. Екатеринбург, ул. Малышева, 51',
        'latitude': 56.8361,
        'longitude': 60.6133,
        'description': 'Коворкинг на верхних этажах БЦ "Высоцкий" с панорамными видами. Премиальный сервис, быстрый интернет и переговорные комнаты.',
        'image_url': 'https://images.unsplash.com/photo-1556761175-5973dc0f32d7?auto=format&fit=crop&w=800&q=80',
        'tariffs': [
            {'name': 'Day Pass', 'space_type': 'DESK', 'price': 1000.00, 'period': 'DAILY'},
            {'name': 'Private Office (Month)', 'space_type': 'OFFICE', 'price': 45000.00, 'period': 'MONTHLY'},
        ]
    },
    {
        'name': 'Names Екатеринбург',
        'address': 'г. Екатеринбург, ул. Добролюбова, 16',
        'latitude': 56.8315,
        'longitude': 60.6015,
        'description': 'Креативное пространство в историческом центре Екатеринбурга. Отличный нетворкинг и тематические мероприятия каждую пятницу.',
        'image_url': 'https://images.unsplash.com/photo-1527192491265-7e15c55b1ed2?auto=format&fit=crop&w=800&q=80',
        'tariffs': [
            {'name': 'Свободное место', 'space_type': 'DESK', 'price': 900.00, 'period': 'DAILY'},
            {'name': 'Фиксированное', 'space_type': 'DESK', 'price': 14000.00, 'period': 'MONTHLY'},
            {'name': 'Переговорная большая', 'space_type': 'MEETING_ROOM', 'price': 2000.00, 'period': 'HOURLY'},
        ]
    },
    {
        'name': 'SmartSpace',
        'address': 'г. Екатеринбург, ул. Куйбышева, 44',
        'latitude': 56.8267,
        'longitude': 60.6074,
        'description': 'Тихий коворкинг для сосредоточенной работы. Эргономичные кресла, бесплатный кофе и зоны для зум-звонков.',
        'image_url': 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=800&q=80',
        'tariffs': [
            {'name': 'Тестовый день', 'space_type': 'DESK', 'price': 500.00, 'period': 'DAILY'},
            {'name': 'Месяц (безлимит)', 'space_type': 'DESK', 'price': 9000.00, 'period': 'MONTHLY'},
]
    },
    {
        'name': 'Free People',
        'address': 'г. Екатеринбург, ул. 8 Марта, 8Б',
        'latitude': 56.8364,
        'longitude': 60.5982,
        'description': 'Стильный коворкинг в самом центре с панорамными окнами. Большое комьюнити айтишников и предпринимателей.',
        'image_url': 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&w=800&q=80',
        'tariffs': [
            {'name': 'Гостевой день', 'space_type': 'DESK', 'price': 850.00, 'period': 'DAILY'},
            {'name': 'Месяц (Нефиксированное)', 'space_type': 'DESK', 'price': 13000.00, 'period': 'MONTHLY'},
        ]
    },
    {
        'name': 'Рубин Coworking',
        'address': 'г. Екатеринбург, ул. Малышева, 44',
        'latitude': 56.8335,
        'longitude': 60.6033,
        'description': 'Камерный коворкинг в здании бывшего завода Рубин. Высокие потолки, лофт-дизайн и тишина.',
        'image_url': 'https://images.unsplash.com/photo-1556656736-4c8d50b4d455?auto=format&fit=crop&w=800&q=80',
        'tariffs': [
            {'name': 'День', 'space_type': 'DESK', 'price': 700.00, 'period': 'DAILY'},
            {'name': 'Резидент', 'space_type': 'DESK', 'price': 11000.00, 'period': 'MONTHLY'},
        ]
    },
    {
        'name': 'Креативный кластер «Домна»',
        'address': 'г. Екатеринбург, ул. Вайнера, 16',
        'latitude': 56.8351,
        'longitude': 60.5956,
        'description': 'Пространство для креативных индустрий. Лектории, переговорные и зоны тестирования продукции на пешеходной улице города.',
        'image_url': 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=800&q=80',
        'tariffs': [
            {'name': 'Пробный день', 'space_type': 'DESK', 'price': 0.00, 'period': 'DAILY'},
            {'name': 'Месячный абонемент', 'space_type': 'DESK', 'price': 8000.00, 'period': 'MONTHLY'},
            {'name': 'Зал для мероприятий', 'space_type': 'MEETING_ROOM', 'price': 3000.00, 'period': 'HOURLY'},
        ]
    },
    {
        'name': 'Clever Park Coworking',
        'address': 'г. Екатеринбург, ул. Ткачей, 23',
        'latitude': 56.8116,
        'longitude': 60.6329,
        'description': 'Бизнес-класс коворкинг в престижном районе у ЦПКиО. Подземный паркинг, спортзал в здании и множество кафе.',
        'image_url': 'https://images.unsplash.com/photo-1604328698692-f76ea9498e76?auto=format&fit=crop&w=800&q=80',
        'tariffs': [
            {'name': 'Smart Day', 'space_type': 'DESK', 'price': 1200.00, 'period': 'DAILY'},
            {'name': 'Smart Month Fix', 'space_type': 'DESK', 'price': 18000.00, 'period': 'MONTHLY'},
            {'name': 'Smart Office 4pax', 'space_type': 'OFFICE', 'price': 60000.00, 'period': 'MONTHLY'},
        ]
    }
]

def seed():
    Coworking.objects.all().delete()
    for item in coworkings_data:
        coworking = Coworking.objects.create(
            name=item['name'],
            address=item['address'],
            latitude=item['latitude'],
            longitude=item['longitude'],
            description=item['description'],
            image_url=item['image_url'],
            is_active=True
        )
        for t in item['tariffs']:
            Tariff.objects.create(
                coworking=coworking,
                name=t['name'],
                space_type=t['space_type'],
                price=t['price'],
                period=t['period']
            )
    print("Database seeded with Yekaterinburg coworkings!")

if __name__ == "__main__":
    seed()
