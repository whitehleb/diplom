from rest_framework import viewsets, views
from rest_framework.permissions import IsAuthenticatedOrReadOnly
from rest_framework.response import Response
from .models import Coworking, AboutInfo
from .serializers import CoworkingSerializer, AboutInfoSerializer

class AboutInfoView(views.APIView):
    authentication_classes = []
    permission_classes = []

    def get(self, request):
        info = AboutInfo.objects.first()
        if not info:
            # Create a default one if none exists to prevent crashes
            info = AboutInfo.objects.create()
        return Response(AboutInfoSerializer(info).data)

class CoworkingViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Coworking.objects.filter(is_active=True).prefetch_related('tariffs')
    serializer_class = CoworkingSerializer
    permission_classes = [IsAuthenticatedOrReadOnly]
