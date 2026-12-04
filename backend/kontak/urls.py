from django.urls import path
from .views import PesanKontakCreateAPIView

urlpatterns = [
    path(
        '',
        PesanKontakCreateAPIView.as_view(),
        name='pesan-kontak-create'
    ),
]