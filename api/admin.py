from django.contrib import admin
from .models import broker_user,insurance_user,insurance_details

admin.site.register(broker_user)
admin.site.register(insurance_user)
admin.site.register(insurance_details)