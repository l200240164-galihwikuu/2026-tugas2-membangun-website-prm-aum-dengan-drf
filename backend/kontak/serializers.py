from rest_framework import serializers
from .models import PesanKontak


class PesanKontakSerializer(serializers.ModelSerializer):
    class Meta:
        model = PesanKontak
        fields = [
            'id',
            'nama',
            'email',
            'subjek',
            'pesan',
            'dibuat_pada',
        ]
        read_only_fields = ['id', 'dibuat_pada']