from django.db import models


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