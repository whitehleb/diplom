from django.contrib import admin
from .models import Coworking, Tariff, AboutInfo

@admin.register(AboutInfo)
class AboutInfoAdmin(admin.ModelAdmin):
    list_display = ('title',)
    
    # Optional limit to 1 instance
    def has_add_permission(self, request):
        if self.model.objects.count() >= 1:
            return False
        return super().has_add_permission(request)

class TariffInline(admin.TabularInline):
    model = Tariff
    extra = 1

@admin.register(Coworking)
class CoworkingAdmin(admin.ModelAdmin):
    list_display = ['name', 'address', 'is_active', 'created_at']
    list_filter = ['is_active']
    search_fields = ['name', 'address']
    inlines = [TariffInline]

@admin.register(Tariff)
class TariffAdmin(admin.ModelAdmin):
    list_display = ['name', 'coworking', 'space_type', 'price', 'period']
    list_filter = ['space_type', 'period']
