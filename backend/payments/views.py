import stripe
from django.conf import settings
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from rest_framework.permissions import IsAuthenticated
from bookings.models import Booking
from .models import Payment

stripe.api_key = "sk_test_mock_key_for_diploma"

class CreatePaymentIntentView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request, *args, **kwargs):
        booking_id = request.data.get('booking_id')
        try:
            booking = Booking.objects.get(id=booking_id, user=request.user)
            
            # Create a PaymentIntent with the order amount and currency
            intent = stripe.PaymentIntent.create(
                amount=int(booking.total_price * 100) if booking.total_price else 1000,
                currency='rub',
                automatic_payment_methods={
                    'enabled': True,
                },
            )
            
            payment, created = Payment.objects.get_or_create(
                booking=booking,
                defaults={
                    'amount': booking.total_price or 10.0,
                    'stripe_payment_intent_id': intent['id'],
                }
            )
            if not created:
                payment.stripe_payment_intent_id = intent['id']
                payment.save()

            return Response({
                'clientSecret': intent['client_secret']
            })
        except Exception as e:
            return Response({'error': str(e)}, status=status.HTTP_400_BAD_REQUEST)
