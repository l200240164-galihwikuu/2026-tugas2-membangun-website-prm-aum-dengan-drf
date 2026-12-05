from django.contrib import admin
from django.urls import path, include
from django.conf import settings
from django.conf.urls.static import static

admin.site.site_url = "http://localhost:3000/"

urlpatterns = [
    path("admin/", admin.site.urls),
    path("api/sekolah/", include("profil_sekolah.urls")),
    path("api/berita/", include("berita.urls")),
    path("api/akademik/", include("akademik.urls")),
    path("api/kontak/", include("kontak.urls")),
]

if settings.DEBUG:
    urlpatterns += static(
        settings.MEDIA_URL,
        document_root=settings.MEDIA_ROOT
    )