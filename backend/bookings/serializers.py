from rest_framework import serializers
from .models import Booking
from spaces.serializers import CoworkingSerializer, TariffSerializer

class BookingSerializer(serializers.ModelSerializer):
    coworking_detail = CoworkingSerializer(source='coworking', read_only=True)
    tariff_detail = TariffSerializer(source='tariff', read_only=True)

    class Meta:
        model = Booking
        fields = ['id', 'coworking', 'coworking_detail', 'tariff', 'tariff_detail', 'start_time', 'end_time', 'status', 'total_price', 'created_at']
        read_only_fields = ['status', 'total_price', 'created_at']

    def create(self, validated_data):
        validated_data['user'] = self.context['request'].user
        tariff = validated_data.get('tariff')
        booking = super().create(validated_data)
        if tariff:
            booking.total_price = tariff.price
            booking.save()
        return booking
