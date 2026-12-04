from django.urls import path
from .views import GuruListAPIView, EkstrakurikulerListAPIView

urlpatterns = [
    path('guru/', GuruListAPIView.as_view(), name='guru-list'),
    path(
        'ekstrakurikuler/',
        EkstrakurikulerListAPIView.as_view(),
        name='ekstrakurikuler-list'
    ),
]