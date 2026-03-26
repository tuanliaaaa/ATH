from django.urls import path

from . import views

urlpatterns = [
    path("health/", views.health),
    path("v1/estimate/", views.investment_estimate),
]
