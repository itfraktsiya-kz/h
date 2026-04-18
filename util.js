// ============================================================================
// UTILS.JS - ВСПОМОГАТЕЛЬНЫЕ ФУНКЦИИ
// ============================================================================

// ============================================================================
// ФОРМАТИРОВАНИЕ
// ============================================================================

function formatCurrency(amount, currency = '₸') {
    if (amount === undefined || amount === null) amount = 0;
    const formatted = amount.toFixed(2).replace('.', ',');
    const parts = formatted.split(',');
    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
    return parts.join(',') + ' ' + currency;
}

function formatAmountWithSign(amount, type, currency = '₸') {
    const formatted = formatCurrency(amount, currency);
    return type === 'income' ? '+' + formatted : '-' + formatted;
}

function formatDate(date, format = 'dd.mm.yyyy') {
    const d = new Date(date);
    const day = String(d.getDate()).padStart(2, '0');
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const year = d.getFullYear();
    
    switch(format) {
        case 'dd.mm.yyyy': return `${day}.${month}.${year}`;
        case 'yyyy-mm-dd': return `${year}-${month}-${day}`;
        case 'dd MMM': return `${day} ${getMonthName(d.getMonth())}`;
        default: return `${day}.${month}.${year}`;
    }
}

function getMonthName(month) {
    const months = ['Янв', 'Фев', 'Мар', 'Апр', 'Май', 'Июн', 'Июл', 'Авг', 'Сен', 'Окт', 'Ноя', 'Дек'];
    return months[month];
}

function formatTime(timestamp) {
    const date = new Date(timestamp);
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

function formatCooldown(timestamp) {
    if (!timestamp) return null;
    
    const remaining = timestamp - Date.now();
    if (remaining <= 0) return null;
    
    const hours = Math.floor(remaining / (60 * 60 * 1000));
    const minutes = Math.floor((remaining % (60 * 60 * 1000)) / (60 * 1000));
    const seconds = Math.floor((remaining % (60 * 1000)) / 1000);
    
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
}

// ============================================================================
// ВАЛИДАЦИЯ
// ============================================================================

function validateEmail(email) {
    const re = /^[^\s@]+@([^\s@.,]+\.)+[^\s@.,]{2,}$/;
    return re.test(email);
}

function validatePassword(password) {
    return password && password.length >= 6;
}

function validateAmount(amount) {
    return amount && !isNaN(amount) && amount > 0;
}

// ============================================================================
// РАБОТА С DOM
// ============================================================================

function showLoading(element) {
    if (!element) return;
    const originalHtml = element.innerHTML;
    element.setAttribute('data-original-html', originalHtml);
    element.innerHTML = '<i class="fas fa-spinner fa-spin"></i>';
    element.disabled = true;
}

function hideLoading(element) {
    if (!element) return;
    const originalHtml = element.getAttribute('data-original-html');
    if (originalHtml) {
        element.innerHTML = originalHtml;
        element.removeAttribute('data-original-html');
    }
    element.disabled = false;
}

function showNotification(message, type = 'success') {
    const notification = document.getElementById('notification');
    if (!notification) return;
    
    const text = document.getElementById('notificationText');
    const icon = notification.querySelector('i');
    
    text.textContent = message;
    
    const icons = {
        success: 'fa-check-circle',
        error: 'fa-exclamation-circle',
        warning: 'fa-exclamation-triangle',
        info: 'fa-info-circle'
    };
    
    icon.className = `fas ${icons[type] || icons.success}`;
    notification.classList.add('show');
    
    setTimeout(() => notification.classList.remove('show'), 3000);
}

function closeAllModals() {
    document.querySelectorAll('.modal').forEach(modal => {
        modal.classList.remove('active');
    });
}

function showModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.add('active');
    }
}

function hideModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.remove('active');
    }
}

// ============================================================================
// ЦВЕТА КАТЕГОРИЙ
// ============================================================================

const CATEGORY_COLORS = {
    'Доход': '#10b981',
    'Зарплата': '#34d399',
    'Бонусы': '#6ee7b7',
    'Кэшбэк': '#a7f3d0',
    'Пополнение': '#d1fae5',
    'Возврат': '#d1fae5',
    'Переводы': '#6b7280',
    'Продукты': '#ef4444',
    'Рестораны и кафе': '#f97316',
    'Транспорт': '#3b82f6',
    'Покупки': '#8b5cf6',
    'Развлечения': '#ec4899',
    'Здоровье': '#14b8a6',
    'Жильё и коммунальные': '#f59e0b',
    'Связь и интернет': '#6366f1',
    'Образование': '#a855f7',
    'Подписки': '#06b6d4',
    'Снятие': '#9ca3af',
    'Другое': '#9ca3af'
};

function getCategoryColor(category) {
    return CATEGORY_COLORS[category] || '#9ca3af';
}

// ============================================================================
// ГЕНЕРАЦИЯ ID
// ============================================================================

function generateId(prefix = '') {
    return `${prefix}${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}

// ============================================================================
// РАБОТА С ARRAY
// ============================================================================

function groupBy(array, key) {
    return array.reduce((result, item) => {
        const groupKey = item[key];
        if (!result[groupKey]) {
            result[groupKey] = [];
        }
        result[groupKey].push(item);
        return result;
    }, {});
}

function sortByDate(array, field = 'date', ascending = false) {
    return [...array].sort((a, b) => {
        const dateA = new Date(a[field]);
        const dateB = new Date(b[field]);
        return ascending ? dateA - dateB : dateB - dateA;
    });
}

// ============================================================================
// ЭКСПОРТ
// ============================================================================

window.formatCurrency = formatCurrency;
window.formatAmountWithSign = formatAmountWithSign;
window.formatDate = formatDate;
window.formatTime = formatTime;
window.formatCooldown = formatCooldown;
window.validateEmail = validateEmail;
window.validatePassword = validatePassword;
window.validateAmount = validateAmount;
window.showLoading = showLoading;
window.hideLoading = hideLoading;
window.showNotification = showNotification;
window.closeAllModals = closeAllModals;
window.showModal = showModal;
window.hideModal = hideModal;
window.getCategoryColor = getCategoryColor;
window.generateId = generateId;
window.groupBy = groupBy;
window.sortByDate = sortByDate;