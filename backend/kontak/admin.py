from django.contrib import admin
from .models import PesanKontak


@admin.register(PesanKontak)
class PesanKontakAdmin(admin.ModelAdmin):
    list_display = (
        'nama',
        'email',
        'subjek',
        'sudah_dibaca',
        'dibuat_pada',
    )

    list_filter = ('sudah_dibaca', 'dibuat_pada')
    search_fields = ('nama', 'email', 'subjek', 'pesan')
    list_editable = ('sudah_dibaca',)
    readonly_fields = ('dibuat_pada',)