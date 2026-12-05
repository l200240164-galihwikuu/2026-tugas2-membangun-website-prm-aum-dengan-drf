from django.urls import path
from .views import GuruListAPIView, EkstrakurikulerListAPIView, FasilitasListAPIView, FasilitasDetailAPIView

urlpatterns = [
    path('guru/', GuruListAPIView.as_view(), name='guru-list'),
    path(
        'ekstrakurikuler/',
        EkstrakurikulerListAPIView.as_view(),
        name='ekstrakurikuler-list'
    ),
    path(
        'fasilitas/',
        FasilitasListAPIView.as_view(),
        name='fasilitas-list'
    ),
    path(
        'fasilitas/<slug:slug>/',
        FasilitasDetailAPIView.as_view(),
        name='fasilitas-detail'
    ),
]