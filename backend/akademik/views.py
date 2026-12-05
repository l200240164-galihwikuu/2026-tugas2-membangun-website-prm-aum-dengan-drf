from rest_framework import generics
from rest_framework.permissions import AllowAny

from .models import Guru, Ekstrakurikuler, Fasilitas
from .serializers import GuruSerializer, EkstrakurikulerSerializer, FasilitasSerializer


class GuruListAPIView(generics.ListAPIView):
    queryset = Guru.objects.filter(aktif=True)
    serializer_class = GuruSerializer
    permission_classes = [AllowAny]


class EkstrakurikulerListAPIView(generics.ListAPIView):
    queryset = Ekstrakurikuler.objects.filter(aktif=True)
    serializer_class = EkstrakurikulerSerializer
    permission_classes = [AllowAny]


class FasilitasListAPIView(generics.ListAPIView):
    queryset = Fasilitas.objects.filter(aktif=True).order_by('urutan')
    serializer_class = FasilitasSerializer
    permission_classes = [AllowAny]


class FasilitasDetailAPIView(generics.RetrieveAPIView):
    queryset = Fasilitas.objects.filter(aktif=True)
    serializer_class = FasilitasSerializer
    permission_classes = [AllowAny]
    lookup_field = 'slug'