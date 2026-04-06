from django.db import models
from bookings.models import Booking

class Payment(models.Model):
    class Status(models.TextChoices):
        PENDING = 'PENDING', 'Ожидает'
        SUCCESS = 'SUCCESS', 'Успешно'
        FAILED = 'FAILED', 'Ошибка'

    booking = models.OneToOneField(Booking, on_delete=models.CASCADE, related_name='payment', verbose_name="Бронирование")
    stripe_payment_intent_id = models.CharField(max_length=255, blank=True, null=True, verbose_name="ID платежа Stripe")
    amount = models.DecimalField(max_digits=10, decimal_places=2, verbose_name="Сумма (Руб)")
    status = models.CharField(
        max_length=20,
        choices=Status.choices,
        default=Status.PENDING,
        verbose_name="Статус оплаты"
    )
    created_at = models.DateTimeField(auto_now_add=True, verbose_name="Дата платежа")

    class Meta:
        verbose_name = "Платеж"
        verbose_name_plural = "Платежи"

    def __str__(self):
        return f"Платеж за Бронь №{self.booking.id} - {self.get_status_display()}"
