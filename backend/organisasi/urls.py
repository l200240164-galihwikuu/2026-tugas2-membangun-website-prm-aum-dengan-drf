from django.urls import path
from .views import ProfilDetailAPIView, PengurusListAPIView

urlpatterns = [
    path('profil/', ProfilDetailAPIView.as_view(), name='profil-detail'),
    path('pengurus/', PengurusListAPIView.as_view(), name='pengurus-list'),
]