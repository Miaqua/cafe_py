from django.urls import path
from . import views

app_name = 'game'

urlpatterns = [
    path('customizer/', views.customizer, name='customizer'),
    path('save-drink/', views.save_drink, name='save_drink'),
    path('share/<str:drink_id>/', views.share_drink, name='share_drink'),
    path('api/drink/<str:drink_id>/', views.get_drink_data, name='get_drink_data'),
]