
from rest_framework import generics
from rest_framework.permissions import AllowAny

from .models import ProfilSekolah
from .serializers import ProfilSekolahSerializer


class ProfilSekolahDetailAPIView(generics.RetrieveAPIView):
    queryset = ProfilSekolah.objects.all()
    serializer_class = ProfilSekolahSerializer
    permission_classes = [AllowAny]

    def get_object(self):
        return self.get_queryset().first()
