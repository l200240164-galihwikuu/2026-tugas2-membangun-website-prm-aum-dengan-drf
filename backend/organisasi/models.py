from django.db import models


class Profil(models.Model):
    nama_organisasi = models.CharField(max_length=150)
    deskripsi = models.TextField(blank=True)
    alamat = models.TextField(blank=True)
    email = models.EmailField(blank=True)
    nomor_telepon = models.CharField(max_length=20, blank=True)
    visi = models.TextField(blank=True)
    misi = models.TextField(blank=True)
    logo = models.ImageField(
        upload_to='profil/',
        blank=True,
        null=True,
    )

    diperbarui_pada = models.DateTimeField(auto_now=True)

    class Meta:
        verbose_name = 'Profil Organisasi'
        verbose_name_plural = 'Profil Organisasi'

    def __str__(self):
        return self.nama_organisasi

class Pengurus(models.Model):
    nama = models.CharField(max_length=150)
    jabatan = models.CharField(max_length=100)
    periode = models.CharField(max_length=20)
    foto = models.ImageField(
        upload_to='pengurus/',
        blank=True,
        null=True,
    )
    urutan = models.PositiveIntegerField(default=0)
    aktif = models.BooleanField(default=True)

    class Meta:
        verbose_name = 'Pengurus'
        verbose_name_plural = 'Pengurus'
        ordering = ['urutan', 'nama']

    def __str__(self):
        return f'{self.nama} - {self.jabatan}'
