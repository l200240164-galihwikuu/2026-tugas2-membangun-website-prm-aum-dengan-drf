
from django.contrib import admin
from .models import ProfilSekolah


@admin.register(ProfilSekolah)
class ProfilSekolahAdmin(admin.ModelAdmin):
    list_display = (
        'nama_sekolah',
        'nama_singkat',
        'email',
        'nomor_telepon',
        'diperbarui_pada',
    )

    search_fields = (
        'nama_sekolah',
        'nama_singkat',
        'alamat',
    )
