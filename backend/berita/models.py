from django.db import models
from django.utils.text import slugify


class Berita(models.Model):
    judul = models.CharField(max_length=200)
    slug = models.SlugField(max_length=220, unique=True, blank=True)
    gambar = models.ImageField(
        upload_to='berita/',
        blank=True,
        null=True
    )
    ringkasan = models.TextField(max_length=500)
    isi = models.TextField()
    tanggal_publikasi = models.DateTimeField(
        blank=True,
        null=True
    )
    status = models.BooleanField(default=False)
    dibuat_pada = models.DateTimeField(auto_now_add=True)
    diperbarui_pada = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['-tanggal_publikasi', '-dibuat_pada']
        verbose_name = 'Berita'
        verbose_name_plural = 'Berita'

    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = slugify(self.judul)
        super().save(*args, **kwargs)

    def __str__(self):
        return self.judul