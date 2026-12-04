from django.contrib import admin
from django.urls import path, include
from drf_spectacular.views import (
    SpectacularAPIView,
    SpectacularSwaggerView,
)

urlpatterns = [
    path('admin/', admin.site.urls),

    # API Profil Sekolah
    path('api/sekolah/',
         include('profil_sekolah.urls')),

    # API Berita
    path('api/berita/', include('berita.urls')),

    # API Akademik
    path('api/akademik/', include('akademik.urls')),

    # API Kontak
    path('api/kontak/', include('kontak.urls')),

    # API Documentation
    path('api/schema/', SpectacularAPIView.as_view(), name='schema'),
    path(
        'api/docs/',
        SpectacularSwaggerView.as_view(url_name='schema'),
        name='swagger-ui',
    ),
]