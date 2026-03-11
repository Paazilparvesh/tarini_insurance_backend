from django.contrib import admin
from django.urls import path,include
from . import views
urlpatterns = [
    path("user_login/",views.user_login,name="user Login"),
    path("user_register/",views.register_broker,name="user Register")
]