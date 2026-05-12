import uuid
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from rest_framework.permissions import IsAuthenticated
from bookings.models import Booking
from .models import Payment


class CreatePaymentIntentView(APIView):
    """
    Мок-эндпоинт для демонстрации оплаты в дипломном проекте.
    Имитирует создание платёжного намерения без реального вызова Stripe API.
    """
    permission_classes = [IsAuthenticated]

    def post(self, request, *args, **kwargs):
        booking_id = request.data.get('booking_id')
        try:
            booking = Booking.objects.get(id=booking_id, user=request.user)

            # Генерируем мок-данные вместо реального вызова Stripe
            mock_intent_id = f"pi_mock_{uuid.uuid4().hex[:24]}"
            mock_client_secret = f"{mock_intent_id}_secret_{uuid.uuid4().hex[:24]}"

            payment, created = Payment.objects.get_or_create(
                booking=booking,
                defaults={
                    'amount': booking.total_price or 10.0,
                    'stripe_payment_intent_id': mock_intent_id,
                }
            )
            if not created:
                payment.stripe_payment_intent_id = mock_intent_id
                payment.save()

            # Обновляем статус бронирования на "Подтверждено"
            booking.status = Booking.Status.CONFIRMED
            booking.save(update_fields=['status'])

            # Обновляем статус платежа на "Успешно"
            payment.status = Payment.Status.SUCCESS
            payment.save(update_fields=['status'])

            return Response({
                'clientSecret': mock_client_secret,
                'status': 'success',
                'message': 'Демо-платёж успешно обработан'
            })
        except Booking.DoesNotExist:
            return Response({'error': 'Бронирование не найдено'}, status=status.HTTP_404_NOT_FOUND)
        except Exception as e:
            return Response({'error': str(e)}, status=status.HTTP_400_BAD_REQUEST)
