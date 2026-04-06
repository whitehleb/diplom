from django.db import models
from django.conf import settings
from spaces.models import Coworking, Tariff

class Booking(models.Model):
    class Status(models.TextChoices):
        PENDING = 'PENDING', 'Ожидает оплаты'
        CONFIRMED = 'CONFIRMED', 'Подтверждено'
        CANCELLED = 'CANCELLED', 'Отменено'

    user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='bookings', verbose_name="Клиент")
    coworking = models.ForeignKey(Coworking, on_delete=models.CASCADE, related_name='bookings', verbose_name="Коворкинг")
    tariff = models.ForeignKey(Tariff, on_delete=models.SET_NULL, null=True, related_name='bookings', verbose_name="Выбранный тариф")
    
    start_time = models.DateTimeField(verbose_name="Начало аренды")
    end_time = models.DateTimeField(verbose_name="Конец аренды")
    
    status = models.CharField(
        max_length=20,
        choices=Status.choices,
        default=Status.PENDING,
        verbose_name="Статус"
    )
    total_price = models.DecimalField(max_digits=10, decimal_places=2, null=True, blank=True, verbose_name="Итоговая сумма")
    
    created_at = models.DateTimeField(auto_now_add=True, verbose_name="Дата создания брони")

    class Meta:
        verbose_name = "Бронирование"
        verbose_name_plural = "Бронирования"

    def __str__(self):
        return f"Бронь №{self.id} - {self.user.username} - {self.coworking.name}"
