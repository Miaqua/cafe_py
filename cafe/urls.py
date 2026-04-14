from django.urls import path
from . import views
from django.conf import settings
from django.conf.urls.static import static

urlpatterns = [
    path('', views.index, name='index'),
    path('menu/', views.menu_categories, name='menu_categories'),
    path('menu/<slug:category_slug>/', views.menu_category, name='menu_category'),
    path('item/<int:item_id>/', views.item_detail, name='item_detail'),
    path('about/', views.about, name='about'),
    path('locations/', views.locations, name='locations'),
    path('contact/', views.contact, name='contact'),
    path('order/', views.order_online, name='order_online'),
    path('cart/add/<int:product_id>/', views.add_to_cart, name='add_to_cart'),
    path('cart/remove/<int:product_id>/', views.remove_from_cart, name='remove_from_cart'),
    path('cart/update/<int:product_id>/', views.update_cart, name='update_cart'),
    path('order/submit/', views.submit_order, name='submit_order'),
    path('order/confirmation/<int:order_id>/', views.order_confirmation, name='order_confirmation'),
    path('cart/count/', views.cart_count, name='cart_count'),
]

urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)