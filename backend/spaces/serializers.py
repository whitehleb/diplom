from rest_framework import serializers
from .models import Coworking, Tariff, AboutInfo

class AboutInfoSerializer(serializers.ModelSerializer):
    class Meta:
        model = AboutInfo
        fields = '__all__'

class TariffSerializer(serializers.ModelSerializer):
    period_display = serializers.CharField(source='get_period_display', read_only=True)
    space_type_display = serializers.CharField(source='get_space_type_display', read_only=True)

    class Meta:
        model = Tariff
        fields = ['id', 'name', 'space_type', 'space_type_display', 'price', 'period', 'period_display']

class CoworkingSerializer(serializers.ModelSerializer):
    tariffs = TariffSerializer(many=True, read_only=True)

    class Meta:
        model = Coworking
        fields = ['id', 'name', 'address', 'latitude', 'longitude', 'description', 'is_active', 'image_url', 'image_url_2', 'image_url_3', 'tariffs']
