from rest_framework import generics
from rest_framework.permissions import AllowAny

from .models import Profil, Pengurus
from .serializers import ProfilSerializer, PengurusSerializer


class ProfilDetailAPIView(generics.RetrieveAPIView):
    queryset = Profil.objects.all()
    serializer_class = ProfilSerializer
    permission_classes = [AllowAny]

    def get_object(self):
        return self.get_queryset().first()


class PengurusListAPIView(generics.ListAPIView):
    queryset = Pengurus.objects.filter(aktif=True)
    serializer_class = PengurusSerializer
    permission_classes = [AllowAny]