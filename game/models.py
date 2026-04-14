from django.db import models
from django.contrib.auth.models import User
from django.utils import timezone
import uuid

class CustomDrink(models.Model):
    """Модель для кастомного напитка"""
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    user = models.ForeignKey(User, on_delete=models.SET_NULL, null=True, blank=True)
    
    drink_type = models.CharField(max_length=50, default='slush')  # slush, smoothie, tea, coffee
    base_flavor = models.CharField(max_length=50, default='strawberry')
    secondary_flavor = models.CharField(max_length=50, blank=True, null=True)
    sweetness = models.IntegerField(default=5)  # 1-10
    ice_level = models.IntegerField(default=5)  # 1-10
    
    cup_color = models.CharField(max_length=20, default='#FF0000')
    liquid_color = models.CharField(max_length=20, default='#FF3366')
    straw_color = models.CharField(max_length=20, default='#00CCFF')
    topping = models.CharField(max_length=50, blank=True, null=True)  # whipped_cream, chocolate_chips, etc
    
    drink_name = models.CharField(max_length=100, default='Мой напиток')
    
    created_at = models.DateTimeField(default=timezone.now)
    share_count = models.IntegerField(default=0)
    
    class Meta:
        ordering = ['-created_at']
    
    def __str__(self):
        return f"{self.drink_name} ({self.base_flavor})"
    
    @property
    def share_url(self):
        return f"/game/share/{self.id}/"
    
    def get_drink_data(self):
        """Возвращает данные напитка для фронтенда"""
        return {
            'id': str(self.id),
            'drink_name': self.drink_name,
            'type': self.drink_type,
            'base_flavor': self.base_flavor,
            'secondary_flavor': self.secondary_flavor,
            'sweetness': self.sweetness,
            'ice_level': self.ice_level,
            'cup_color': self.cup_color,
            'liquid_color': self.liquid_color,
            'straw_color': self.straw_color,
            'topping': self.topping,
            'created_at': self.created_at.isoformat(),
        }