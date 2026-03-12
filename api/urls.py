from django.contrib import admin
from django.urls import path,include
from . import views
urlpatterns = [
    path("user_login/",views.user_login,name="user Login"),
    path("insurance_login/",views.insurance_login,name="insurance login"),
    path("user_register/",views.register_broker,name="user Register"),
    path("insurance_register/",views.insurance_register,name="insurance register"),
    path('insurance/list/',views.insurance_list,  name="insurance_list"),
    path("update-claim/<int:id>/", views.update_claim_status, name='status'),
    path('user_list/',views.insurance_list,name='userlist'),
    path('insurance_data/',views.insurancedata,name='insurancedata'),
    path('get_insurance/',views.get_insurance_data,name='get_insurance_data')
]