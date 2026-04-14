import colorsys
import random

def generate_color_palette(base_color, n_colors=5):
    """Генерация палитры цветов на основе базового цвета"""
    try:
        # Конвертируем HEX в RGB
        if base_color.startswith('#'):
            r, g, b = tuple(int(base_color[i:i+2], 16) for i in (1, 3, 5))
        else:
            r, g, b = base_color
        
        # Конвертируем RGB в HSL
        h, l, s = colorsys.rgb_to_hls(r/255, g/255, b/255)
        
        colors = []
        for i in range(n_colors):
            # Вариации яркости и насыщенности
            new_l = max(0.1, min(0.9, l + (i - n_colors//2) * 0.1))
            new_s = max(0.3, min(1.0, s + random.uniform(-0.1, 0.1)))
            
            # Конвертируем обратно в RGB
            r_new, g_new, b_new = colorsys.hls_to_rgb(h, new_l, new_s)
            
            # Конвертируем в HEX
            hex_color = '#{:02x}{:02x}{:02x}'.format(
                int(r_new * 255),
                int(g_new * 255),
                int(b_new * 255)
            )
            colors.append(hex_color)
        
        return colors
    except:
        # В случае ошибки возвращаем стандартную палитру
        return ['#FF3366', '#FF6699', '#FF99CC', '#FFCCE6', '#FFE6F2']