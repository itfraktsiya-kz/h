// ============================================================================
// STATE.JS - ЦЕНТРАЛИЗОВАННОЕ СОСТОЯНИЕ ПРИЛОЖЕНИЯ
// ============================================================================

// ============================================================================
// ГЛОБАЛЬНОЕ СОСТОЯНИЕ
// ============================================================================

const AppState = {
    // Финансовые данные
    financeData: {
        kaspi: { 
            connected: false, 
            name: 'Kaspi Bank', 
            country: 'Казахстан', 
            icon: 'fas fa-mobile-alt', 
            color: '#e53e3e', 
            accounts: [],
            transactions: [], 
            files: [] 
        },
        halyk: { 
            connected: false, 
            name: 'Halyk Bank', 
            country: 'Казахстан', 
            icon: 'fas fa-university', 
            color: '#3182ce', 
            accounts: [],
            transactions: [], 
            files: [] 
        },
        sber: { 
            connected: false, 
            name: 'Сбербанк', 
            country: 'Россия', 
            icon: 'fas fa-ruble-sign', 
            color: '#38a169', 
            accounts: [],
            transactions: [], 
            files: [] 
        },
        jusan: { 
            connected: false, 
            name: 'Jusan Bank', 
            country: 'Казахстан', 
            icon: 'fas fa-credit-card', 
            color: '#805ad5', 
            accounts: [],
            transactions: [], 
            files: [] 
        }
    },
    
    // Цели
    goals: [],
    
    // Баланс FinCoin
    fincoinBalance: 0,
    
    // Купленные предметы
    purchasedItems: [],
    
    // Активные бустеры
    activeBoosters: [],
    
    // Активные предметы
    currentActiveTheme: null,
    activeIcon: null,
    activePet: null,
    activeEmote: null,
    
    // Состояние миссий
    missionsState: {
        availableMissions: [],
        completedMissions: [],
        userLevel: 1,
        userXP: 0,
        totalXPEarned: 0,
        totalFinCoinEarned: 0,
        achievements: []
    },
    
    // Календарь
    paymentCalendar: [],
    reminders: [],
    
    // Теги транзакций
    transactionTags: {},
    availableTags: [
        '🍔 Еда', '🚗 Такси', '🏠 Дом', '🎮 Игры', '👕 Одежда', 
        '📚 Учеба', '💊 Здоровье', '🎁 Подарки', '✈️ Путешествия'
    ],
    
    // UI состояние
    currentPage: 'home',
    currentBank: 'all',
    currentAccount: 'all',
    currentDateFilter: 'all',
    currentTypeFilter: 'all',
    currentPeriod: { start: null, end: null, type: 'all' },
    currentMissionFilter: 'all',
    currentLanguage: 'ru',
    currentCurrency: '₸',
    
    // Чарты
    charts: {
        pieChart: null,
        incomePieChart: null,
        lineChart: null,
        barChart: null
    },
    
    // Загрузка
    isLoading: false,
    error: null
};

// ============================================================================
// ОБНОВЛЕНИЕ СОСТОЯНИЯ (С УВЕДОМЛЕНИЯМИ)
// ============================================================================

const stateListeners = [];

function subscribeToState(listener) {
    stateListeners.push(listener);
    return () => {
        const index = stateListeners.indexOf(listener);
        if (index !== -1) stateListeners.splice(index, 1);
    };
}

function notifyStateListeners(changes) {
    stateListeners.forEach(listener => listener(changes));
}

function updateState(changes) {
    const oldState = { ...AppState };
    
    // Применяем изменения
    Object.assign(AppState, changes);
    
    // Уведомляем слушателей
    notifyStateListeners({
        oldState,
        newState: AppState,
        changes: Object.keys(changes)
    });
    
    // Авто-сохранение для критических данных
    if (changes.financeData || changes.goals || changes.fincoinBalance !== undefined || 
        changes.purchasedItems || changes.missionsState) {
        if (typeof saveUserData === 'function') {
            saveUserData({
                financeData: AppState.financeData,
                goals: AppState.goals,
                fincoinBalance: AppState.fincoinBalance,
                purchasedItems: AppState.purchasedItems,
                missionsState: AppState.missionsState,
                paymentCalendar: AppState.paymentCalendar,
                reminders: AppState.reminders,
                transactionTags: AppState.transactionTags
            }).catch(console.error);
        }
    }
}

// ============================================================================
// УДОБНЫЕ GETTERS
// ============================================================================

function getTotalTransactions() {
    return Object.values(AppState.financeData).reduce(
        (sum, bank) => sum + (bank.transactions?.length || 0), 0
    );
}

function getTotalIncome() {
    let total = 0;
    Object.values(AppState.financeData).forEach(bank => {
        bank.transactions?.forEach(tx => {
            if (tx.type === 'income') total += tx.amount || 0;
        });
    });
    return total;
}

function getTotalExpense() {
    let total = 0;
    Object.values(AppState.financeData).forEach(bank => {
        bank.transactions?.forEach(tx => {
            if (tx.type === 'expense') total += tx.amount || 0;
        });
    });
    return total;
}

function getBalance() {
    return getTotalIncome() - getTotalExpense();
}

function getConnectedBanksCount() {
    return Object.values(AppState.financeData).filter(b => b.connected).length;
}

function getActiveGoals() {
    return AppState.goals.filter(g => !g.completed);
}

function getCompletedGoals() {
    return AppState.goals.filter(g => g.completed);
}

function getXPForNextLevel() {
    const levels = [100, 250, 500, 1000, 2000, 3500, 5000, 7500, 10000];
    if (AppState.missionsState.userLevel <= levels.length) {
        return levels[AppState.missionsState.userLevel - 1];
    }
    return AppState.missionsState.userXP + 500;
}

function getLevelProgress() {
    const nextLevelXP = getXPForNextLevel();
    return Math.min((AppState.missionsState.userXP / nextLevelXP) * 100, 100);
}

function getLevelName() {
    const levelNames = ['Новичок', 'Контролёр', 'Инвестор', 'Стратег', 'Эксперт', 'Мастер', 'Гуру', 'Легенда', 'Миллионер', 'Банкир'];
    return levelNames[Math.min(AppState.missionsState.userLevel - 1, 9)];
}

// ============================================================================
// ЗАГРУЗКА ДАННЫХ ИЗ API
// ============================================================================

async function loadAppState() {
    AppState.isLoading = true;
    notifyStateListeners({ loading: true });
    
    try {
        const data = await loadUserData();
        
        if (data) {
            updateState({
                financeData: data.financeData || AppState.financeData,
                goals: data.goals || [],
                fincoinBalance: data.fincoinBalance || 0,
                purchasedItems: data.purchasedItems || [],
                missionsState: data.missionsState || AppState.missionsState,
                paymentCalendar: data.paymentCalendar || [],
                reminders: data.reminders || [],
                transactionTags: data.transactionTags || {}
            });
        }
        
        // Загружаем курсы валют
        const rates = await fetchExchangeRates();
        if (rates && typeof updateExchangeRates === 'function') {
            updateExchangeRates(rates);
        }
        
        AppState.isLoading = false;
        notifyStateListeners({ loading: false });
        
        return AppState;
    } catch (error) {
        AppState.isLoading = false;
        AppState.error = error.message;
        notifyStateListeners({ loading: false, error: error.message });
        throw error;
    }
}

function clearAppCache() {
    // Очищаем только временные данные, не затрагивая localStorage
    // Фактические данные остаются для текущего пользователя
}

// ============================================================================
// ФУНКЦИИ ОБНОВЛЕНИЯ ДАННЫХ
// ============================================================================

function addTransaction(bankId, transaction) {
    const bank = AppState.financeData[bankId];
    if (bank) {
        bank.transactions = [transaction, ...(bank.transactions || [])];
        bank.connected = true;
        updateState({ financeData: { ...AppState.financeData } });
    }
}

function addGoal(goal) {
    updateState({ goals: [...AppState.goals, goal] });
}

function updateGoal(goalId, updates) {
    const index = AppState.goals.findIndex(g => g.id === goalId);
    if (index !== -1) {
        const newGoals = [...AppState.goals];
        newGoals[index] = { ...newGoals[index], ...updates };
        updateState({ goals: newGoals });
    }
}

function deleteGoal(goalId) {
    updateState({ goals: AppState.goals.filter(g => g.id !== goalId) });
}

function addFinCoin(amount) {
    updateState({ fincoinBalance: AppState.fincoinBalance + amount });
}

function subtractFinCoin(amount) {
    updateState({ fincoinBalance: Math.max(0, AppState.fincoinBalance - amount) });
}

function purchaseItem(itemId, price) {
    if (AppState.fincoinBalance >= price && !AppState.purchasedItems.includes(itemId)) {
        updateState({
            fincoinBalance: AppState.fincoinBalance - price,
            purchasedItems: [...AppState.purchasedItems, itemId]
        });
        return true;
    }
    return false;
}

// ============================================================================
// ЭКСПОРТ ДЛЯ ГЛОБАЛЬНОГО ДОСТУПА
// ============================================================================

window.AppState = AppState;
window.updateState = updateState;
window.subscribeToState = subscribeToState;
window.getTotalTransactions = getTotalTransactions;
window.getTotalIncome = getTotalIncome;
window.getTotalExpense = getTotalExpense;
window.getBalance = getBalance;
window.getConnectedBanksCount = getConnectedBanksCount;
window.getActiveGoals = getActiveGoals;
window.getCompletedGoals = getCompletedGoals;
window.getXPForNextLevel = getXPForNextLevel;
window.getLevelProgress = getLevelProgress;
window.getLevelName = getLevelName;
window.loadAppState = loadAppState;
window.clearAppCache = clearAppCache;
window.addTransaction = addTransaction;
window.addGoal = addGoal;
window.updateGoal = updateGoal;
window.deleteGoal = deleteGoal;
window.addFinCoin = addFinCoin;
window.subtractFinCoin = subtractFinCoin;
window.purchaseItem = purchaseItem;