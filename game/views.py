from django.shortcuts import render, get_object_or_404
from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
import json
from .models import CustomDrink

def customizer(request):
    """Страница кастомизации напитка"""
    return render(request, 'game/customizer.html')

@csrf_exempt
def save_drink(request):
    """Сохранение созданного напитка"""


    if request.method == 'POST':
        try:
            data = json.loads(request.body)
            
            drink = CustomDrink(
                drink_name=data.get('drink_name', 'Мой напиток'),
                drink_type=data.get('type', 'slush'),
                base_flavor=data.get('base_flavor', 'strawberry'),
                secondary_flavor=data.get('secondary_flavor'),
                sweetness=data.get('sweetness', 5),
                ice_level=data.get('ice_level', 5),
                cup_color=data.get('cup_color', '#FF0000'),
                liquid_color=data.get('liquid_color', '#FF3366'),
                straw_color=data.get('straw_color', '#00CCFF'),
                topping=data.get('topping'),
            )
            
            if request.user.is_authenticated:
                drink.user = request.user
            
            drink.save()
            
            return JsonResponse({
                'status': 'success',
                'drink_id': str(drink.id),
                'share_url': drink.share_url
            })
            
        except Exception as e:
            return JsonResponse({
                'status': 'error',
                'message': str(e)
            }, status=400)
    
    return JsonResponse({'status': 'error', 'message': 'Метод не поддерживается'})

def share_drink(request, drink_id):
    """Страница для просмотра и шеринга напитка"""
    drink = get_object_or_404(CustomDrink, id=drink_id)
    
    drink.share_count += 1
    drink.save()
    
    return render(request, 'game/share_drink.html', {'drink': drink})

def get_drink_data(request, drink_id):
    """API для получения данных напитка"""
    drink = get_object_or_404(CustomDrink, id=drink_id)
    return JsonResponse(drink.get_drink_data())