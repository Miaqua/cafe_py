from django.shortcuts import render, get_object_or_404, redirect
from django.http import HttpResponse, JsonResponse
from .models import Category, Product, Order, OrderItem
from django.contrib import messages
import json
from datetime import datetime, timedelta


def index(request):
    """Главная страница LUMI CAFE"""
    categories = Category.objects.all()
    featured_products = Product.objects.filter(is_featured=True)[:3]
    
    context = {
        'categories': categories,
        'featured_products': featured_products,
        'game_promo': {
            'title': 'Build Your Own Drink!',
            'description': 'Customize your perfect beverage in our pixel game',
            'image': 'game-preview.png'
        }
    }
    return render(request, 'index.html', context)

def menu_categories(request):
    """Страница с категориями меню"""
    categories = Category.objects.all()
    return render(request, 'menu/categories.html', {'categories': categories})

def menu_category(request, category_slug):
    """Страница конкретной категории меню"""
    category = get_object_or_404(Category, slug=category_slug)
    products = Product.objects.filter(category=category)
    
    context = {
        'category': category,
        'products': products
    }
    return render(request, 'menu/category_detail.html', context)

def item_detail(request, item_id):
    """Детальная страница товара"""
    product = get_object_or_404(Product, id=item_id)
    
    context = {
        'product': product,
        'related_products': Product.objects.filter(category=product.category).exclude(id=product.id)[:3]
    }
    return render(request, 'menu/item_detail.html', context)

def about(request):
    """Страница 'О нас'"""
    context = {
        'team_members': [
            {
                'name': 'Luna Pixel',
                'role': 'Founder & Head Barista',
                'description': 'Pixel art enthusiast with 10+ years of coffee experience',
                'emoji': '👩‍💻',
                'color': '#ff6b8b'
            },
            {
                'name': 'Byte Brewster',
                'role': 'Master Baker',
                'description': 'Creates pixel-perfect pastries and donuts',
                'emoji': '🧑‍🍳',
                'color': '#4ecdc4'
            },
            {
                'name': 'Chroma Cupcake',
                'role': 'Creative Director',
                'description': 'Makes every dessert a colorful masterpiece',
                'emoji': '🎨',
                'color': '#45b7d1'
            },
            {
                'name': 'Pixel Pippin',
                'role': 'Game Developer',
                'description': 'Creator of our interactive drink customizer',
                'emoji': '👾',
                'color': '#96ceb4'
            }
        ],
        'milestones': [
            {'year': '2020', 'event': 'First pixel drawn', 'emoji': '✏️'},
            {'year': '2021', 'event': 'LUMI CAFE concept created', 'emoji': '💡'},
            {'year': '2022', 'event': 'First location opened', 'emoji': '🏪'},
            {'year': '2023', 'event': 'Drink customizer launched', 'emoji': '🎮'},
            {'year': '2024', 'event': '3 locations and growing!', 'emoji': '🚀'},
        ],
        'values': [
            {'title': 'Pixel Perfection', 'emoji': '🎯', 'desc': 'Every detail matters in our creations'},
            {'title': 'Retro Vibes', 'emoji': '📺', 'desc': 'Bringing back 8-bit nostalgia'},
            {'title': 'Sweet Innovation', 'emoji': '🔬', 'desc': 'Always experimenting with flavors'},
            {'title': 'Game On', 'emoji': '🕹️', 'desc': 'Making coffee fun and interactive'},
        ]
    }
    return render(request, 'about.html', context)

def locations(request):
    """Страница локаций"""
    return render(request, 'locations.html')

def contact(request):
    """Страница контактов"""
    return render(request, 'contact.html')

def order_online(request):
    """Страница онлайн-заказа"""
    return render(request, 'order_online.html')

def order_online(request):
    """Страница оформления заказа"""
    categories = Category.objects.all()
    products = Product.objects.all()
    
    cart = request.session.get('cart', {})
    cart_items = []
    total = 0
    
    for product_id, item_data in cart.items():
        try:
            product = Product.objects.get(id=product_id)
            quantity = item_data.get('quantity', 1)
            customization = item_data.get('customization', '')
            
            item_total = product.price * quantity
            total += item_total
            
            cart_items.append({
                'product': product,
                'quantity': quantity,
                'customization': customization,
                'item_total': item_total
            })
        except Product.DoesNotExist:
            continue
    
    context = {
        'categories': categories,
        'cart_items': cart_items,
        'cart_total': total,
        'min_pickup_time': datetime.now() + timedelta(minutes=30)
    }
    return render(request, 'order_online.html', context)

def add_to_cart(request, product_id):
    """Добавить товар в корзину"""
    if request.method == 'POST':
        try:
            product = Product.objects.get(id=product_id)
            quantity = int(request.POST.get('quantity', 1))
            customization = request.POST.get('customization', '')
            
            cart = request.session.get('cart', {})
            
            if str(product_id) in cart:
                cart[str(product_id)]['quantity'] += quantity
                if customization:
                    cart[str(product_id)]['customization'] = customization
            else:
                cart[str(product_id)] = {
                    'quantity': quantity,
                    'customization': customization,
                    'name': product.name,
                    'price': str(product.price),
                    'image': product.real_image.url if product.real_image else ''
                }
            
            request.session['cart'] = cart
            request.session.modified = True
            
            if request.headers.get('X-Requested-With') == 'XMLHttpRequest':
                return JsonResponse({
                    'success': True,
                    'cart_count': sum(item['quantity'] for item in cart.values()),
                    'message': f'{product.name} added to cart!'
                })
            else:
                messages.success(request, f'{product.name} added to cart!')
                return redirect('item_detail', item_id=product_id)
                
        except Product.DoesNotExist:
            if request.headers.get('X-Requested-With') == 'XMLHttpRequest':
                return JsonResponse({'success': False, 'error': 'Product not found'})
            messages.error(request, 'Product not found')
            return redirect('index')
    
    return redirect('index')

def remove_from_cart(request, product_id):
    """Удалить товар из корзины"""
    cart = request.session.get('cart', {})
    
    if str(product_id) in cart:
        del cart[str(product_id)]
        request.session['cart'] = cart
        request.session.modified = True
    
    return redirect('order_online')

def update_cart(request, product_id):
    """Обновить количество товара в корзине"""
    if request.method == 'POST':
        quantity = int(request.POST.get('quantity', 1))
        
        cart = request.session.get('cart', {})
        
        if str(product_id) in cart and quantity > 0:
            cart[str(product_id)]['quantity'] = quantity
            request.session['cart'] = cart
            request.session.modified = True
            
        return redirect('order_online')
    
    return redirect('order_online')

def submit_order(request):
    """Оформить заказ"""
    if request.method == 'POST':
        try:
            cart = request.session.get('cart', {})
            
            if not cart:
                messages.error(request, 'Your cart is empty!')
                return redirect('order_online')
            
            order = Order.objects.create(
                customer_name=request.POST.get('customer_name'),
                customer_email=request.POST.get('customer_email'),
                customer_phone=request.POST.get('customer_phone'),
                pickup_location=request.POST.get('pickup_location'),
                pickup_time=request.POST.get('pickup_time'),
                special_instructions=request.POST.get('special_instructions', ''),
                status='pending'
            )
            
            total = 0
            for product_id, item_data in cart.items():
                product = Product.objects.get(id=product_id)
                quantity = item_data['quantity']
                customization = item_data.get('customization', '')
                
                OrderItem.objects.create(
                    order=order,
                    product=product,
                    quantity=quantity,
                    unit_price=product.price,
                    customization=customization
                )
                
                total += product.price * quantity
            
            order.total_amount = total
            order.save()
            
            del request.session['cart']
            request.session.modified = True
            
            messages.success(request, f'Order #{order.order_number} created successfully!')
            return redirect('order_confirmation', order_id=order.id)
            
        except Exception as e:
            messages.error(request, f'Error creating order: {str(e)}')
            return redirect('order_online')
    
    return redirect('order_online')

def order_confirmation(request, order_id):
    """Страница подтверждения заказа"""
    order = get_object_or_404(Order, id=order_id)
    return render(request, 'order_confirmation.html', {'order': order})

def cart_count(request):
    """Получить количество товаров в корзине (для AJAX)"""
    cart = request.session.get('cart', {})
    count = sum(item['quantity'] for item in cart.values())
    return JsonResponse({'count': count})