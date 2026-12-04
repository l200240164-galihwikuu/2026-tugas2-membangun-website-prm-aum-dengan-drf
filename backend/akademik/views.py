from rest_framework import generics
from rest_framework.permissions import AllowAny

from .models import Guru, Ekstrakurikuler
from .serializers import GuruSerializer, EkstrakurikulerSerializer


class GuruListAPIView(generics.ListAPIView):
    queryset = Guru.objects.filter(aktif=True)
    serializer_class = GuruSerializer
    permission_classes = [AllowAny]


class EkstrakurikulerListAPIView(generics.ListAPIView):
    queryset = Ekstrakurikuler.objects.filter(aktif=True)
    serializer_class = EkstrakurikulerSerializer
    permission_classes = [AllowAny]