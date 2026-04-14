from django.conf import settings

def lumi_colors(request):
    """Добавляет цвета LUMI в контекст всех шаблонов"""
    return {
        'lumi_colors': getattr(settings, 'LUMI_COLORS', {}),
        'pixel_border': "4px solid #000",
    }