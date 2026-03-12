from rest_framework import serializers,
from .models import broker_user

class brokerserializers(serializers.ModelSerializer):
    class Meta :
        model = broker_user
        fields = "__all__"