from rest_framework import generics
from rest_framework.permissions import AllowAny

from .models import PesanKontak
from .serializers import PesanKontakSerializer


class PesanKontakCreateAPIView(generics.CreateAPIView):
    queryset = PesanKontak.objects.all()
    serializer_class = PesanKontakSerializer
    permission_classes = [AllowAny]