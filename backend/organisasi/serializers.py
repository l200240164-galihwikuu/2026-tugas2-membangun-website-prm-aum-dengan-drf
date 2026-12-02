from rest_framework import serializers
from .models import Profil, Pengurus


class ProfilSerializer(serializers.ModelSerializer):
    class Meta:
        model = Profil
        fields = '__all__'

class PengurusSerializer(serializers.ModelSerializer):
    class Meta:
        model = Pengurus
        fields = '__all__'