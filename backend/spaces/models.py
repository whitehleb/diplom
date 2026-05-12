from django.db import models

class Coworking(models.Model):
    name = models.CharField(max_length=255, verbose_name="Название коворкинга")
    address = models.CharField(max_length=255, verbose_name="Адрес в Екатеринбурге", default="Екатеринбург")
    latitude = models.FloatField(verbose_name="Широта (Lat)", default=56.8389)
    longitude = models.FloatField(verbose_name="Долгота (Lng)", default=60.6057)
    description = models.TextField(verbose_name="Описание")
    is_active = models.BooleanField(default=True, verbose_name="Активен (Отображается на сайте)")
    image_url = models.URLField(blank=True, null=True, verbose_name="Ссылка на главное фото")
    image_url_2 = models.URLField(blank=True, null=True, verbose_name="Фото 2")
    image_url_3 = models.URLField(blank=True, null=True, verbose_name="Фото 3")
    created_at = models.DateTimeField(auto_now_add=True, verbose_name="Дата создания")

    class Meta:
        verbose_name = "Коворкинг Екатеринбурга"
        verbose_name_plural = "Коворкинги Екатеринбурга"

    def __str__(self):
        return f"{self.name} ({self.address})"

class AboutInfo(models.Model):
    title = models.CharField(max_length=255, default="О проекте Коворкинги.Екб", verbose_name="Заголовок страницы")
    mission_statement = models.TextField(verbose_name="Миссия проекта (Главный текст)", default="Мы — как Booking, только для коворкингов. Наш сервис помогает находить идеальные рабочие пространства в Екатеринбурге.")
    developer_info = models.TextField(verbose_name="Информация о разработчике", default="Разработано в рамках дипломного проекта.")
    
    class Meta:
        verbose_name = "Информация 'О нас'"
        verbose_name_plural = "Настройки 'О нас'"

    def __str__(self):
        return self.title

class Tariff(models.Model):
    class SpaceType(models.TextChoices):
        DESK = 'DESK', 'Рабочее место'
        MEETING_ROOM = 'MEETING_ROOM', 'Переговорная комната'
        OFFICE = 'OFFICE', 'Мини-офис'

    class BillingPeriod(models.TextChoices):
        HOURLY = 'HOURLY', '1 час'
        DAILY = 'DAILY', '1 день (Сутки)'
        WEEKLY = 'WEEKLY', '1 неделя'
        MONTHLY = 'MONTHLY', '1 месяц'

    coworking = models.ForeignKey(Coworking, on_delete=models.CASCADE, related_name='tariffs', verbose_name="Коворкинг")
    name = models.CharField(max_length=100, verbose_name="Название тарифа")
    space_type = models.CharField(
        max_length=50,
        choices=SpaceType.choices,
        default=SpaceType.DESK,
        verbose_name="Тип помещения"
    )
    price = models.DecimalField(max_digits=10, decimal_places=2, verbose_name="Цена (Руб)")
    period = models.CharField(
        max_length=20,
        choices=BillingPeriod.choices,
        default=BillingPeriod.DAILY,
        verbose_name="Период оплаты"
    )

    class Meta:
        verbose_name = "Тариф"
        verbose_name_plural = "Тарифы"

    def __str__(self):
        return f"{self.name} в {self.coworking.name} - {self.price}₽ ({self.get_period_display()})"
