
from django.urls import path
from .views import ProfilSekolahDetailAPIView


urlpatterns = [
    path(
        'profil/',
        ProfilSekolahDetailAPIView.as_view(),
        name='profil-sekolah-detail',
    ),
]
