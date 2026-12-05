
from django.db import models


class ProfilSekolah(models.Model):
    nama_sekolah = models.CharField(max_length=200)
    nama_singkat = models.CharField(max_length=50, blank=True)
    deskripsi = models.TextField(blank=True)
    sejarah = models.TextField(blank=True)

    visi = models.TextField(blank=True)
    misi = models.TextField(blank=True)

    logo = models.ImageField(
        upload_to='sekolah/logo/',
        blank=True,
        null=True,
    )

    background_hero = models.ImageField(
        upload_to='sekolah/hero/',
        blank=True,
        null=True,
    )

    alamat = models.TextField(blank=True)
    email = models.EmailField(blank=True)
    nomor_telepon = models.CharField(max_length=20, blank=True)

    latitude = models.DecimalField(
        max_digits=10,
        decimal_places=7,
        blank=True,
        null=True,
    )
    longitude = models.DecimalField(
        max_digits=10,
        decimal_places=7,
        blank=True,
        null=True,
    )
    google_maps_url = models.URLField(blank=True)

    diperbarui_pada = models.DateTimeField(auto_now=True)

    class Meta:
        verbose_name = 'Profil Sekolah'
        verbose_name_plural = 'Profil Sekolah'

    def __str__(self):
        return self.nama_sekolah
