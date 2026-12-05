from django.contrib import admin
from .models import Guru, Ekstrakurikuler, Fasilitas


@admin.register(Guru)
class GuruAdmin(admin.ModelAdmin):
    list_display = (
        'nama',
        'jabatan',
        'mata_pelajaran',
        'aktif',
    )

    list_filter = ('aktif', 'jabatan')
    search_fields = ('nama', 'mata_pelajaran')
    list_editable = ('aktif',)


@admin.register(Ekstrakurikuler)
class EkstrakurikulerAdmin(admin.ModelAdmin):
    list_display = (
        'nama',
        'jadwal',
        'pembina',
        'aktif',
    )

    list_filter = ('aktif',)
    search_fields = ('nama', 'pembina')
    list_editable = ('aktif',)


@admin.register(Fasilitas)
class FasilitasAdmin(admin.ModelAdmin):
    list_display = (
        'nama',
        'aktif',
        'urutan',
    )

    list_filter = ('aktif',)
    search_fields = ('nama',)
    list_editable = ('aktif', 'urutan')
    prepopulated_fields = {'slug': ('nama',)}