from django.contrib import admin
from .models import Berita


@admin.register(Berita)
class BeritaAdmin(admin.ModelAdmin):
    list_display = (
        'judul',
        'tanggal_publikasi',
        'status',
        'dibuat_pada',
    )

    list_filter = (
        'status',
        'tanggal_publikasi',
    )

    search_fields = (
        'judul',
        'ringkasan',
        'isi',
    )

    prepopulated_fields = {
        'slug': ('judul',)
    }

    readonly_fields = (
        'dibuat_pada',
        'diperbarui_pada',
    )

    list_editable = ('status',)