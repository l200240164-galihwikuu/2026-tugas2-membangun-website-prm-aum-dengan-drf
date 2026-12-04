from django.urls import path
from .views import BeritaListAPIView, BeritaDetailAPIView

urlpatterns = [
    path('', BeritaListAPIView.as_view(), name='berita-list'),
    path('<slug:slug>/', BeritaDetailAPIView.as_view(), name='berita-detail'),
]