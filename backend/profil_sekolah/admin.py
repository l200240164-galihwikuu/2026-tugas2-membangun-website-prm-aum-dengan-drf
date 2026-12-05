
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

    fieldsets = (
        ('Informasi Sekolah', {
            'fields': (
                'nama_sekolah',
                'nama_singkat',
                'deskripsi',
                'sejarah',
                'visi',
                'misi',
            ),
        }),
        ('Identitas Visual', {
            'fields': (
                'logo',
                'background_hero',
            ),
        }),
        ('Informasi Kontak', {
            'fields': (
                'alamat',
                'email',
                'nomor_telepon',
            ),
        }),
        ('Lokasi Sekolah', {
            'fields': (
                'latitude',
                'longitude',
                'google_maps_url',
            ),
        }),
        ('Informasi Sistem', {
            'fields': (
                'diperbarui_pada',
            ),
        }),
    )

    readonly_fields = (
        'diperbarui_pada',
    )
