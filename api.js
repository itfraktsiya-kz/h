// ============================================================================
// API.JS - УПРАВЛЕНИЕ ДАННЫМИ (Server + localStorage)
// ============================================================================

// Конфигурация API (для реального бэкенда)
const API_CONFIG = {
    baseUrl: 'http://localhost:3000/api',
    useLocalStorage: true, // В демо-режиме используем localStorage
    timeout: 10000
};

// ============================================================================
// КЛАСС ДЛЯ РАБОТЫ С ДАННЫМИ
// ============================================================================

class DataAPI {
    constructor() {
        this.cache = new Map();
        this.pendingRequests = new Map();
    }

    // Получение заголовков для авторизованных запросов
    getHeaders() {
        const token = localStorage.getItem('finapp_auth_token');
        return {
            'Content-Type': 'application/json',
            'Authorization': token ? `Bearer ${token}` : '',
            'X-User-Id': authManager.currentUser?.id || ''
        };
    }

    // Универсальный метод запроса
    async request(endpoint, options = {}) {
        const url = `${API_CONFIG.baseUrl}${endpoint}`;
        const headers = this.getHeaders();
        
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), API_CONFIG.timeout);
        
        try {
            const response = await fetch(url, {
                ...options,
                headers: { ...headers, ...options.headers },
                signal: controller.signal
            });
            
            clearTimeout(timeoutId);
            
            if (!response.ok) {
                const error = await response.json().catch(() => ({}));
                throw new Error(error.message || `HTTP ${response.status}`);
            }
            
            return await response.json();
        } catch (error) {
            if (error.name === 'AbortError') {
                throw new Error('Превышено время ожидания');
            }
            throw error;
        }
    }

    // ========================================================================
    // ПОЛЬЗОВАТЕЛЬСКИЕ ДАННЫЕ
    // ========================================================================

    async loadUserData() {
        if (API_CONFIG.useLocalStorage) {
            return this.loadUserDataFromLocal();
        }
        
        try {
            return await this.request('/user/data');
        } catch (error) {
            console.warn('API error, falling back to localStorage:', error);
            return this.loadUserDataFromLocal();
        }
    }
    
    loadUserDataFromLocal() {
        const userId = authManager.currentUser?.id;
        const prefix = userId ? `${userId}_` : '';
        
        return {
            financeData: this.loadFinanceData(prefix),
            goals: this.loadGoals(prefix),
            fincoinBalance: this.loadBalance(prefix),
            purchasedItems: this.loadPurchasedItems(prefix),
            missionsState: this.loadMissionsState(prefix),
            paymentCalendar: this.loadPayments(prefix),
            reminders: this.loadReminders(prefix),
            transactionTags: this.loadTags(prefix)
        };
    }
    
    async saveUserData(data) {
        if (API_CONFIG.useLocalStorage) {
            return this.saveUserDataToLocal(data);
        }
        
        try {
            return await this.request('/user/data', {
                method: 'PUT',
                body: JSON.stringify(data)
            });
        } catch (error) {
            console.warn('API save error, falling back to localStorage:', error);
            return this.saveUserDataToLocal(data);
        }
    }
    
    saveUserDataToLocal(data) {
        const userId = authManager.currentUser?.id;
        const prefix = userId ? `${userId}_` : '';
        
        if (data.financeData) this.saveFinanceData(data.financeData, prefix);
        if (data.goals) this.saveGoals(data.goals, prefix);
        if (data.fincoinBalance !== undefined) this.saveBalance(data.fincoinBalance, prefix);
        if (data.purchasedItems) this.savePurchasedItems(data.purchasedItems, prefix);
        if (data.missionsState) this.saveMissionsState(data.missionsState, prefix);
        if (data.paymentCalendar) this.savePayments(data.paymentCalendar, prefix);
        if (data.reminders) this.saveReminders(data.reminders, prefix);
        if (data.transactionTags) this.saveTags(data.transactionTags, prefix);
        
        return { success: true };
    }
    
    // ========================================================================
    // ФИНАНСОВЫЕ ДАННЫЕ
    // ========================================================================
    
    loadFinanceData(prefix = '') {
        const saved = localStorage.getItem(`${prefix}finapp_finance`);
        if (saved) {
            try {
                return JSON.parse(saved);
            } catch(e) {
                console.error('Failed to load finance data:', e);
            }
        }
        return null;
    }
    
    saveFinanceData(data, prefix = '') {
        localStorage.setItem(`${prefix}finapp_finance`, JSON.stringify(data));
    }
    
    // ========================================================================
    // ЦЕЛИ
    // ========================================================================
    
    loadGoals(prefix = '') {
        const saved = localStorage.getItem(`${prefix}finapp_goals`);
        if (saved) {
            try {
                return JSON.parse(saved);
            } catch(e) {
                console.error('Failed to load goals:', e);
            }
        }
        return [];
    }
    
    saveGoals(goals, prefix = '') {
        localStorage.setItem(`${prefix}finapp_goals`, JSON.stringify(goals));
    }
    
    // ========================================================================
    // БАЛАНС
    // ========================================================================
    
    loadBalance(prefix = '') {
        const saved = localStorage.getItem(`${prefix}finapp_balance`);
        if (saved) {
            try {
                return parseInt(saved);
            } catch(e) {
                console.error('Failed to load balance:', e);
            }
        }
        return 0;
    }
    
    saveBalance(balance, prefix = '') {
        localStorage.setItem(`${prefix}finapp_balance`, balance.toString());
    }
    
    // ========================================================================
    // ПОКУПКИ
    // ========================================================================
    
    loadPurchasedItems(prefix = '') {
        const saved = localStorage.getItem(`${prefix}finapp_purchased_items`);
        if (saved) {
            try {
                return JSON.parse(saved);
            } catch(e) {
                console.error('Failed to load purchased items:', e);
            }
        }
        return [];
    }
    
    savePurchasedItems(items, prefix = '') {
        localStorage.setItem(`${prefix}finapp_purchased_items`, JSON.stringify(items));
    }
    
    // ========================================================================
    // МИССИИ
    // ========================================================================
    
    loadMissionsState(prefix = '') {
        const saved = localStorage.getItem(`${prefix}finapp_missions_state`);
        if (saved) {
            try {
                return JSON.parse(saved);
            } catch(e) {
                console.error('Failed to load missions state:', e);
            }
        }
        return null;
    }
    
    saveMissionsState(state, prefix = '') {
        localStorage.setItem(`${prefix}finapp_missions_state`, JSON.stringify(state));
    }
    
    // ========================================================================
    // ПЛАТЕЖИ
    // ========================================================================
    
    loadPayments(prefix = '') {
        const saved = localStorage.getItem(`${prefix}finapp_payments`);
        if (saved) {
            try {
                return JSON.parse(saved);
            } catch(e) {
                console.error('Failed to load payments:', e);
            }
        }
        return [];
    }
    
    savePayments(payments, prefix = '') {
        localStorage.setItem(`${prefix}finapp_payments`, JSON.stringify(payments));
    }
    
    // ========================================================================
    // НАПОМИНАНИЯ
    // ========================================================================
    
    loadReminders(prefix = '') {
        const saved = localStorage.getItem(`${prefix}finapp_reminders`);
        if (saved) {
            try {
                return JSON.parse(saved);
            } catch(e) {
                console.error('Failed to load reminders:', e);
            }
        }
        return [];
    }
    
    saveReminders(reminders, prefix = '') {
        localStorage.setItem(`${prefix}finapp_reminders`, JSON.stringify(reminders));
    }
    
    // ========================================================================
    // ТЕГИ
    // ========================================================================
    
    loadTags(prefix = '') {
        const saved = localStorage.getItem(`${prefix}finapp_tags`);
        if (saved) {
            try {
                return JSON.parse(saved);
            } catch(e) {
                console.error('Failed to load tags:', e);
            }
        }
        return {};
    }
    
    saveTags(tags, prefix = '') {
        localStorage.setItem(`${prefix}finapp_tags`, JSON.stringify(tags));
    }
    
    // ========================================================================
    // КУРСЫ ВАЛЮТ (публичное API)
    // ========================================================================
    
    async fetchExchangeRates() {
        try {
            // Используем бесплатное API для курсов валют
            const response = await fetch('https://api.exchangerate-api.com/v4/latest/KZT');
            if (response.ok) {
                const data = await response.json();
                return {
                    USD: { rate: data.rates.USD, change: '+0.5' },
                    EUR: { rate: data.rates.EUR, change: '+0.3' },
                    RUB: { rate: data.rates.RUB, change: '-0.2' },
                    CNY: { rate: data.rates.CNY, change: '+0.4' }
                };
            }
        } catch(e) {
            console.warn('Failed to fetch exchange rates:', e);
        }
        
        // Fallback данные
        return {
            USD: { rate: 450, change: '+2.5' },
            EUR: { rate: 490, change: '+1.8' },
            RUB: { rate: 5.2, change: '-0.3' },
            CNY: { rate: 62, change: '+1.2' }
        };
    }
    
    // ========================================================================
    // ЗАГРУЗКА ФАЙЛОВ (для банковских выписок)
    // ========================================================================
    
    async uploadStatement(file, bankId) {
        const formData = new FormData();
        formData.append('file', file);
        formData.append('bankId', bankId);
        
        if (API_CONFIG.useLocalStorage) {
            // Демо-обработка файла
            return this.processStatementLocally(file, bankId);
        }
        
        try {
            const response = await fetch(`${API_CONFIG.baseUrl}/banks/upload`, {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${localStorage.getItem('finapp_auth_token')}`
                },
                body: formData
            });
            
            if (!response.ok) {
                throw new Error('Upload failed');
            }
            
            return await response.json();
        } catch (error) {
            console.warn('API upload error, falling back to local:', error);
            return this.processStatementLocally(file, bankId);
        }
    }
    
    processStatementLocally(file, bankId) {
        // Демо-обработка: возвращаем мок-данные
        return new Promise((resolve) => {
            setTimeout(() => {
                resolve({
                    success: true,
                    transactions: [
                        {
                            id: `tx_${Date.now()}_1`,
                            date: new Date().toLocaleDateString('ru-RU'),
                            amount: 5000,
                            type: 'expense',
                            description: 'Продукты',
                            category: 'Продукты'
                        },
                        {
                            id: `tx_${Date.now()}_2`,
                            date: new Date().toLocaleDateString('ru-RU'),
                            amount: 15000,
                            type: 'expense',
                            description: 'Ресторан',
                            category: 'Рестораны и кафе'
                        },
                        {
                            id: `tx_${Date.now()}_3`,
                            date: new Date().toLocaleDateString('ru-RU'),
                            amount: 1200,
                            type: 'expense',
                            description: 'Такси',
                            category: 'Транспорт'
                        }
                    ],
                    totalIncome: 0,
                    totalExpense: 21200
                });
            }, 500);
        });
    }
}

// Глобальный экземпляр API
const api = new DataAPI();

// Функции для удобного доступа из app.js
async function loadUserData() {
    const data = await api.loadUserData();
    if (typeof window.updateAppData === 'function') {
        window.updateAppData(data);
    }
    return data;
}

async function saveUserData(data) {
    return await api.saveUserData(data);
}

async function fetchExchangeRates() {
    return await api.fetchExchangeRates();
}

async function uploadStatement(file, bankId) {
    return await api.uploadStatement(file, bankId);
}

function clearUserData() {
    // Очищаем кэш при выходе из системы
    // Данные остаются в localStorage для этого пользователя
    if (typeof window.clearAppCache === 'function') {
        window.clearAppCache();
    }
}