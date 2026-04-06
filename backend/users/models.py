from django.contrib.auth.models import AbstractUser
from django.db import models

class CustomUser(AbstractUser):
    phone_number = models.CharField(max_length=20, blank=True, null=True, verbose_name="Номер телефона")
    is_coworking_admin = models.BooleanField(default=False, verbose_name="Является ли владельцем коворкинга?")
    favorites = models.ManyToManyField('spaces.Coworking', blank=True, related_name='favorited_by', verbose_name="Избранные коворкинги")

    class Meta:
        verbose_name = "Пользователь"
        verbose_name_plural = "Пользователи"

    def __str__(self):
        return f"{self.first_name} {self.last_name} ({self.username})".strip() or self.username
