from django.db import models
from django.utils.text import slugify


class Guru(models.Model):
    nama = models.CharField(max_length=150)
    foto = models.ImageField(
        upload_to='guru/',
        blank=True,
        null=True
    )
    jabatan = models.CharField(max_length=100, blank=True)
    mata_pelajaran = models.CharField(max_length=100, blank=True)
    deskripsi = models.TextField(blank=True)
    urutan = models.PositiveIntegerField(default=0)
    aktif = models.BooleanField(default=True)
    dibuat_pada = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['urutan', 'nama']
        verbose_name = 'Guru'
        verbose_name_plural = 'Data Guru'

    def __str__(self):
        return self.nama


class Ekstrakurikuler(models.Model):
    nama = models.CharField(max_length=150)
    gambar = models.ImageField(
        upload_to='ekstrakurikuler/',
        blank=True,
        null=True
    )
    deskripsi = models.TextField()
    jadwal = models.CharField(max_length=150, blank=True)
    pembina = models.CharField(max_length=150, blank=True)
    aktif = models.BooleanField(default=True)
    dibuat_pada = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['nama']
        verbose_name = 'Ekstrakurikuler'
        verbose_name_plural = 'Data Ekstrakurikuler'

    def __str__(self):
        return self.nama


class Fasilitas(models.Model):
    nama = models.CharField(max_length=150)
    slug = models.SlugField(max_length=220, unique=True, blank=True, null=True)
    gambar = models.ImageField(
        upload_to='fasilitas/',
        blank=True,
        null=True
    )
    deskripsi = models.TextField(blank=True)
    aktif = models.BooleanField(default=True)
    urutan = models.PositiveIntegerField(default=0)
    dibuat_pada = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['urutan', 'nama']
        verbose_name = 'Fasilitas'
        verbose_name_plural = 'Data Fasilitas'

    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = slugify(self.nama)
        super().save(*args, **kwargs)

    def __str__(self):
        return self.nama