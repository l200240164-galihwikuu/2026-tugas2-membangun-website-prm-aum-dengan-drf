from django.contrib import admin
from .models import Profil, Pengurus


@admin.register(Profil)
class ProfilAdmin(admin.ModelAdmin):
    list_display = (
        'nama_organisasi',
        'email',
        'nomor_telepon',
        'diperbarui_pada',
    )

    search_fields = ('nama_organisasi', 'alamat')


@admin.register(Pengurus)
class PengurusAdmin(admin.ModelAdmin):
    list_display = (
        'nama',
        'jabatan',
        'periode',
        'aktif',
        'urutan',
    )

    list_filter = ('aktif', 'periode', 'jabatan')
    search_fields = ('nama', 'jabatan')
    list_editable = ('aktif', 'urutan')