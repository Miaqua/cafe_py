document.addEventListener('DOMContentLoaded', function() {

    let currentDrink = {
        type: 'slush',
        base_flavor: 'strawberry',
        base_color: '#FF3366',
        secondary_flavor: null,
        secondary_color: null,
        sweetness: 5,
        ice_level: 5,
        cup_color: '#FF0000',
        straw_color: '#00CCFF',
        topping: null,
        drink_name: 'Мой напиток'
    };
    
    const elements = {
        drinkPreview: document.getElementById('drink-preview'),
        cup: document.getElementById('cup'),
        liquid: document.getElementById('liquid'),
        baseLayer: document.getElementById('base-layer'),
        secondaryLayer: document.getElementById('secondary-layer'),
        iceParticles: document.getElementById('ice-particles'),
        toppingLayer: document.getElementById('topping-layer'),
        straw: document.getElementById('straw'),
        sweetnessBar: document.getElementById('sweetness-bar'),
        iceBar: document.getElementById('ice-bar'),
        currentDrinkName: document.getElementById('current-drink-name'),
        flavorTags: document.getElementById('flavor-tags'),
        saveButton: document.getElementById('save-drink'),
        shareButton: document.getElementById('share-drink'),
        resetButton: document.getElementById('reset-drink'),
        shareLink: document.getElementById('share-link'),
        shareUrl: document.getElementById('share-url'),
        copyButton: document.getElementById('copy-link'),
        drinkNameInput: document.getElementById('drink-name')
    };
    
    init();
    
    function init() {
        initControls();
        renderDrink();
        setupEventListeners();
    }
    
    function initControls() {
        document.getElementById('sweetness-slider').value = currentDrink.sweetness;
        document.getElementById('ice-slider').value = currentDrink.ice_level;
        
        elements.drinkNameInput.value = currentDrink.drink_name;
        elements.currentDrinkName.textContent = currentDrink.drink_name;
    }
    
    function setupEventListeners() {
        document.querySelectorAll('.drink-type-btn').forEach(btn => {
            btn.addEventListener('click', function() {
                document.querySelectorAll('.drink-type-btn').forEach(b => b.classList.remove('active'));
                this.classList.add('active');
                currentDrink.type = this.dataset.type;
                renderDrink();
            });
        });
        
        document.querySelectorAll('#base-flavor .color-option').forEach(option => {
            option.addEventListener('click', function() {
                document.querySelectorAll('#base-flavor .color-option').forEach(o => o.classList.remove('active'));
                this.classList.add('active');
                currentDrink.base_flavor = this.dataset.flavor;
                currentDrink.base_color = this.dataset.color || this.style.backgroundColor;
                updateFlavorTags();
                renderDrink();
            });
        });
        
        document.querySelectorAll('#secondary-flavor .color-option').forEach(option => {
            option.addEventListener('click', function() {
                document.querySelectorAll('#secondary-flavor .color-option').forEach(o => o.classList.remove('active'));
                this.classList.add('active');
                
                if (this.dataset.flavor === 'none') {
                    currentDrink.secondary_flavor = null;
                    currentDrink.secondary_color = null;
                } else {
                    currentDrink.secondary_flavor = this.dataset.flavor;
                    currentDrink.secondary_color = this.dataset.color || this.style.backgroundColor;
                }
                
                updateFlavorTags();
                renderDrink();
            });
        });
        
        document.querySelectorAll('#cup-color .color-option').forEach(option => {
            option.addEventListener('click', function() {
                document.querySelectorAll('#cup-color .color-option').forEach(o => o.classList.remove('active'));
                this.classList.add('active');
                currentDrink.cup_color = this.dataset.color || this.style.backgroundColor;
                renderDrink();
            });
        });
        
        document.querySelectorAll('.topping-option').forEach(option => {
            option.addEventListener('click', function() {
                document.querySelectorAll('.topping-option').forEach(o => o.classList.remove('active'));
                this.classList.add('active');
                currentDrink.topping = this.dataset.topping === 'none' ? null : this.dataset.topping;
                renderDrink();
            });
        });
        
        document.getElementById('sweetness-slider').addEventListener('input', function() {
            currentDrink.sweetness = parseInt(this.value);
            elements.sweetnessBar.style.width = (currentDrink.sweetness * 10) + '%';
            renderDrink();
        });
        
        document.getElementById('ice-slider').addEventListener('input', function() {
            currentDrink.ice_level = parseInt(this.value);
            elements.iceBar.style.width = (currentDrink.ice_level * 10) + '%';
            renderDrink();
        });
        
        elements.drinkNameInput.addEventListener('input', function() {
            currentDrink.drink_name = this.value.trim() || 'Мой напиток';
            elements.currentDrinkName.textContent = currentDrink.drink_name;
        });
        
        elements.saveButton.addEventListener('click', saveDrink);
        
        elements.resetButton.addEventListener('click', resetDrink);
        
        elements.copyButton.addEventListener('click', copyShareLink);
    }
    
    function renderDrink() {
        elements.cup.style.background = `linear-gradient(145deg, ${currentDrink.cup_color}, ${darkenColor(currentDrink.cup_color, 20)})`;
        
        elements.baseLayer.style.background = `linear-gradient(to bottom, 
            ${currentDrink.base_color} 0%,
            ${lightenColor(currentDrink.base_color, 30)} 50%,
            ${lightenColor(currentDrink.base_color, 60)} 100%)`;
        
        if (currentDrink.secondary_color) {
            elements.secondaryLayer.style.opacity = '0.3';
            elements.secondaryLayer.style.background = `linear-gradient(to bottom, 
                ${currentDrink.secondary_color} 0%,
                ${lightenColor(currentDrink.secondary_color, 20)} 50%,
                transparent 100%)`;
        } else {
            elements.secondaryLayer.style.opacity = '0';
        }
        
        const iceOpacity = currentDrink.ice_level / 10;
        elements.iceParticles.style.opacity = iceOpacity;
        
        elements.toppingLayer.style.opacity = currentDrink.topping ? '1' : '0';
        if (currentDrink.topping) {
            switch(currentDrink.topping) {
                case 'whipped_cream':
                    elements.toppingLayer.style.background = 'linear-gradient(to bottom, #fff, #f8f8f8)';
                    break;
                case 'chocolate_chips':
                    elements.toppingLayer.style.background = `
                        radial-gradient(circle at 30% 30%, #8B4513 3px, transparent 4px),
                        radial-gradient(circle at 70% 40%, #8B4513 4px, transparent 5px),
                        radial-gradient(circle at 50% 70%, #8B4513 3px, transparent 4px),
                        #f0e6d2`;
                    break;
                case 'sprinkles':
                    elements.toppingLayer.style.background = `
                        repeating-linear-gradient(45deg, 
                            #ff6b6b, #ff6b6b 10px,
                            #4ecdc4 10px, #4ecdc4 20px,
                            #ffd166 20px, #ffd166 30px)`;
                    break;
                case 'fruit_slices':
                    elements.toppingLayer.style.background = `
                        radial-gradient(circle at 30% 30%, #ff3366 15px, transparent 16px),
                        radial-gradient(circle at 70% 40%, #ffdd00 12px, transparent 13px),
                        radial-gradient(circle at 50% 70%, #00cc66 10px, transparent 11px),
                        #fff8f0`;
                    break;
            }
        }
        
        const strawColors = {
            slush: '#00CCFF',
            smoothie: '#4ECDC4',
            tea: '#FFD166',
            coffee: '#8B4513'
        };
        const strawColor = strawColors[currentDrink.type] || '#00CCFF';
        elements.straw.style.background = `linear-gradient(to bottom, ${strawColor}, ${darkenColor(strawColor, 20)})`;
    }
    
    function updateFlavorTags() {
        elements.flavorTags.innerHTML = '';
        
        const baseTag = document.createElement('span');
        baseTag.className = 'flavor-tag';
        baseTag.textContent = getFlavorEmoji(currentDrink.base_flavor) + ' ' + 
                             getFlavorName(currentDrink.base_flavor);
        elements.flavorTags.appendChild(baseTag);
        
        if (currentDrink.secondary_flavor) {
            const secondaryTag = document.createElement('span');
            secondaryTag.className = 'flavor-tag';
            secondaryTag.textContent = getFlavorEmoji(currentDrink.secondary_flavor) + ' ' + 
                                      getFlavorName(currentDrink.secondary_flavor);
            elements.flavorTags.appendChild(secondaryTag);
        }
    }
    
    function getFlavorEmoji(flavor) {
        const emojis = {
            strawberry: '🍓',
            lemon: '🍋',
            mango: '🥭',
            grape: '🍇',
            melon: '🍈',
            vanilla: '🌼',
            chocolate: '🍫',
            coconut: '🥥'
        };
        return emojis[flavor] || '🍹';
    }
    
    function getFlavorName(flavor) {
        const names = {
            strawberry: 'Клубничный',
            lemon: 'Лимонный',
            mango: 'Манговый',
            grape: 'Виноградный',
            melon: 'Дынный',
            vanilla: 'Ванильный',
            chocolate: 'Шоколадный',
            coconut: 'Кокосовый'
        };
        return names[flavor] || flavor;
    }
    
    function saveDrink() {
    elements.saveButton.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Сохранение...';
    elements.saveButton.disabled = true;
    
    fetch('/game/save-drink/', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'X-CSRFToken': getCookie('csrftoken')
        },
        body: JSON.stringify(currentDrink)
    })
    .then(response => response.json())
    .then(data => {
        if (data.status === 'success') {
            elements.shareLink.style.display = 'block';
            elements.shareUrl.value = window.location.origin + data.share_url;
            
            elements.saveButton.innerHTML = '<i class="fas fa-check"></i> Сохранено!';
            elements.saveButton.style.background = 'linear-gradient(145deg, #06d6a0, #05c593)';
            
            setTimeout(() => {
                elements.saveButton.innerHTML = '<i class="fas fa-save"></i> Сохранить напиток';
                elements.saveButton.style.background = 'linear-gradient(145deg, #ff6b6b, #ff5252)';
                elements.saveButton.disabled = false;
            }, 2000);
        } else {
            throw new Error(data.message || 'Ошибка сервера');
        }
    })
    .catch(error => {
        console.error('Ошибка сохранения:', error);
        alert('Ошибка сохранения напитка: ' + error.message);
        
        elements.saveButton.innerHTML = '<i class="fas fa-save"></i> Сохранить напиток';
        elements.saveButton.style.background = 'linear-gradient(145deg, #ff6b6b, #ff5252)';
        elements.saveButton.disabled = false;
    });
}
    
    function resetDrink() {
        if (confirm('Сбросить все изменения?')) {
            currentDrink = {
                type: 'slush',
                base_flavor: 'strawberry',
                base_color: '#FF3366',
                secondary_flavor: null,
                secondary_color: null,
                sweetness: 5,
                ice_level: 5,
                cup_color: '#FF0000',
                straw_color: '#00CCFF',
                topping: null,
                drink_name: 'Мой напиток'
            };
            
            document.getElementById('sweetness-slider').value = 5;
            document.getElementById('ice-slider').value = 5;
            elements.drinkNameInput.value = 'Мой напиток';
            
            document.querySelectorAll('.drink-type-btn').forEach((btn, index) => {
                btn.classList.toggle('active', index === 0);
            });
            
            document.querySelectorAll('.color-option').forEach((option, index) => {
                if (index === 0 || option.dataset.flavor === 'none') {
                    option.classList.add('active');
                } else {
                    option.classList.remove('active');
                }
            });
            
            document.querySelectorAll('.topping-option').forEach((option, index) => {
                option.classList.toggle('active', index === 0);
            });
            
            renderDrink();
            updateFlavorTags();
            
            elements.shareLink.style.display = 'none';
        }
    }
    
    function copyShareLink() {
        navigator.clipboard.writeText(elements.shareUrl.value)
            .then(() => {
                elements.copyButton.innerHTML = '<i class="fas fa-check"></i> Скопировано!';
                setTimeout(() => {
                    elements.copyButton.innerHTML = '<i class="fas fa-copy"></i> Копировать';
                }, 2000);
            })
            .catch(err => {
                console.error('Ошибка копирования:', err);
            });
    }
    
    function lightenColor(color, percent) {
        const num = parseInt(color.replace("#", ""), 16);
        const amt = Math.round(2.55 * percent);
        const R = (num >> 16) + amt;
        const G = (num >> 8 & 0x00FF) + amt;
        const B = (num & 0x0000FF) + amt;
        return "#" + (
            0x1000000 +
            (R < 255 ? R < 1 ? 0 : R : 255) * 0x10000 +
            (G < 255 ? G < 1 ? 0 : G : 255) * 0x100 +
            (B < 255 ? B < 1 ? 0 : B : 255)
        ).toString(16).slice(1);
    }
    
    function darkenColor(color, percent) {
        const num = parseInt(color.replace("#", ""), 16);
        const amt = Math.round(2.55 * percent);
        const R = (num >> 16) - amt;
        const G = (num >> 8 & 0x00FF) - amt;
        const B = (num & 0x0000FF) - amt;
        return "#" + (
            0x1000000 +
            (R > 0 ? R : 0) * 0x10000 +
            (G > 0 ? G : 0) * 0x100 +
            (B > 0 ? B : 0)
        ).toString(16).slice(1);
    }
    
    function getCookie(name) {
        let cookieValue = null;
        if (document.cookie && document.cookie !== '') {
            const cookies = document.cookie.split(';');
            for (let i = 0; i < cookies.length; i++) {
                const cookie = cookies[i].trim();
                if (cookie.substring(0, name.length + 1) === (name + '=')) {
                    cookieValue = decodeURIComponent(cookie.substring(name.length + 1));
                    break;
                }
            }
        }
        return cookieValue;
    }
});