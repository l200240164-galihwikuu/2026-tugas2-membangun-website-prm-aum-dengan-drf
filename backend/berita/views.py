from rest_framework import generics
from rest_framework.permissions import AllowAny
from django.db.models import Q

from .models import Berita
from .serializers import BeritaSerializer


class BeritaListAPIView(generics.ListAPIView):
    serializer_class = BeritaSerializer
    permission_classes = [AllowAny]

    def get_queryset(self):
        queryset = Berita.objects.filter(status=True)

        # Mengambil kata kunci pencarian dari URL
        keyword = self.request.query_params.get('search')

        if keyword:
            queryset = queryset.filter(
                Q(judul__icontains=keyword) |
                Q(ringkasan__icontains=keyword) |
                Q(isi__icontains=keyword)
            )

        return queryset


class BeritaDetailAPIView(generics.RetrieveAPIView):
    serializer_class = BeritaSerializer
    permission_classes = [AllowAny]
    lookup_field = 'slug'

    def get_queryset(self):
        return Berita.objects.filter(status=True)