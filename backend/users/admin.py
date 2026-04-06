from django.contrib import admin
from django.contrib.auth.admin import UserAdmin
from .models import CustomUser
from bookings.models import Booking

class BookingInline(admin.TabularInline):
    model = Booking
    extra = 0
    readonly_fields = ['coworking', 'tariff', 'start_time', 'end_time', 'status', 'total_price', 'payment_status']
    can_delete = False
    
    def payment_status(self, obj):
        if hasattr(obj, 'payment'):
            return obj.payment.get_status_display()
        return "Нет данных"
    payment_status.short_description = "Статус оплаты"
    
    # Hide all fields except the readonly ones for clean display
    fields = ['coworking', 'tariff', 'start_time', 'end_time', 'status', 'total_price', 'payment_status']

class CustomUserAdmin(UserAdmin):
    model = CustomUser
    list_display = ['username', 'email', 'phone_number', 'is_coworking_admin', 'is_staff']
    fieldsets = UserAdmin.fieldsets + (
        ('Custom Fields', {'fields': ('phone_number', 'is_coworking_admin')}),
    )
    inlines = [BookingInline]

admin.site.register(CustomUser, CustomUserAdmin)
