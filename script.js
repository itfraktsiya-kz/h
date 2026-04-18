// ============================================================================
// FINANCEMIND - FULL FIXED VERSION (NO MOCK DATA, REAL SERVER PARSING)
// ============================================================================

// ============================================================================
// GLOBAL VARIABLES
// ============================================================================

const SERVER_URL = 'http://localhost:3000';
let currentUserId = `user_${Date.now()}`;
let currentLanguage = 'ru';
let financeData = {
    kaspi: { 
        connected: false, 
        name: 'Kaspi Bank', 
        country: 'Kazakhstan', 
        icon: 'fas fa-mobile-alt', 
        color: '#e53e3e', 
        accounts: [
            {
                id: 'kaspi_main',
                name: 'Main Card',
                number: '4400 **** **** 1234',
                currency: 'KZT',
                balance: 0,
                transactions: [],
                type: 'debit',
                income: 0,
                expense: 0
            }
        ],
        transactions: [], 
        files: [] 
    },
    halyk: { 
        connected: false, 
        name: 'Halyk Bank', 
        country: 'Kazakhstan', 
        icon: 'fas fa-university', 
        color: '#3182ce', 
        accounts: [
            {
                id: 'halyk_main',
                name: 'Halyk Card',
                number: '4400 **** **** 4321',
                currency: 'KZT',
                balance: 0,
                transactions: [],
                type: 'debit',
                income: 0,
                expense: 0
            }
        ],
        transactions: [], 
        files: [] 
    },
    sber: { 
        connected: false, 
        name: 'Sberbank', 
        country: 'Russia', 
        icon: 'fas fa-ruble-sign', 
        color: '#38a169', 
        accounts: [
            {
                id: 'sber_main',
                name: 'SberCard',
                number: '2200 **** **** 1111',
                currency: 'RUB',
                balance: 0,
                transactions: [],
                type: 'debit',
                income: 0,
                expense: 0
            }
        ],
        transactions: [], 
        files: [] 
    },
    jusan: { 
        connected: false, 
        name: 'Jusan Bank', 
        country: 'Kazakhstan', 
        icon: 'fas fa-credit-card', 
        color: '#805ad5', 
        accounts: [
            {
                id: 'jusan_main',
                name: 'Jusan Card',
                number: '4400 **** **** 8888',
                currency: 'KZT',
                balance: 0,
                transactions: [],
                type: 'debit',
                income: 0,
                expense: 0
            }
        ],
        transactions: [], 
        files: [] 
    }
};

let goals = [];
let fincoinBalance = 0;
let purchasedItems = [];
let activeBoosters = [];
let currentActiveTheme = null;
let activeIcon = null;
let activePet = null;
let activeEmote = null;

let currentBank = 'all';
let currentAccount = 'all';
let currentDateFilter = 'all';
let currentTypeFilter = 'all';
let currentPeriod = { start: null, end: null, type: 'all' };
let currentMissionFilter = 'all';

let pieChart, incomePieChart, lineChart, barChart;
let cart = [];

// ============================================================================
// CALENDAR AND REMINDERS
// ============================================================================

let paymentCalendar = [
    {
        id: 'payment_1',
        name: 'Rent',
        amount: 45000,
        date: '2026-04-10',
        category: 'Housing',
        paid: false,
        recurring: true,
        reminder: true
    },
    {
        id: 'payment_2',
        name: 'Internet',
        amount: 5000,
        date: '2026-04-15',
        category: 'Internet',
        paid: false,
        recurring: true,
        reminder: true
    },
    {
        id: 'payment_3',
        name: 'Netflix',
        amount: 3000,
        date: '2026-04-20',
        category: 'Subscriptions',
        paid: false,
        recurring: true,
        reminder: true
    }
];

let reminders = [
    {
        id: 'rem_1',
        title: 'Pay rent',
        date: '2026-04-10',
        completed: false,
        recurring: true
    },
    {
        id: 'rem_2',
        title: 'Top up phone',
        date: '2026-04-15',
        completed: false,
        recurring: true
    }
];

// ============================================================================
// EXCHANGE RATES
// ============================================================================

let exchangeRates = {
    USD: { rate: 450, change: '+2.5' },
    EUR: { rate: 490, change: '+1.8' },
    RUB: { rate: 5.2, change: '-0.3' },
    CNY: { rate: 62, change: '+1.2' }
};

// ============================================================================
// TAGS
// ============================================================================

let availableTags = [
    '🍔 Еда', '🚗 Такси', '🏠 Дом', '🎮 Игры', '👕 Одежда', 
    '📚 Образование', '💊 Здоровье', '🎁 Подарки', '✈️ Путешествия'
];

let transactionTags = {};

// ============================================================================
// CATEGORY COLORS
// ============================================================================

const CATEGORY_COLORS = {
    'Income': '#10b981',
    'Salary': '#34d399',
    'Bonus': '#6ee7b7',
    'Cashback': '#a7f3d0',
    'Top-up': '#d1fae5',
    'Refund': '#d1fae5',
    'Transfers': '#6b7280',
    'Groceries': '#ef4444',
    'Restaurants': '#f97316',
    'Transport': '#3b82f6',
    'Shopping': '#8b5cf6',
    'Entertainment': '#ec4899',
    'Health': '#14b8a6',
    'Housing': '#f59e0b',
    'Internet': '#6366f1',
    'Education': '#a855f7',
    'Subscriptions': '#06b6d4',
    'Withdrawal': '#9ca3af',
    'Other': '#9ca3af'
};

// ============================================================================
// MISSIONS DATABASE - РУССКАЯ ВЕРСИЯ
// ============================================================================

const MISSIONS_DATABASE = [
    {
        id: 'bank_first',
        title: '💰 Первый шаг к богатству',
        description: 'Загрузите первую банковскую выписку',
        type: 'banks',
        difficulty: 'Базовый',
        target: 1,
        rewardXP: 50,
        rewardFinCoin: 10,
        icon: 'fas fa-upload',
        flavor: 'Великая империя начиналась с первой монеты'
    },
    {
        id: 'bank_three',
        title: '📁 Коллекционер выписок',
        description: 'Загрузите 3 банковские выписки',
        type: 'banks',
        difficulty: 'Средний',
        target: 3,
        rewardXP: 100,
        rewardFinCoin: 20,
        icon: 'fas fa-copy',
        flavor: 'Больше данных — лучше анализ'
    },
    {
        id: 'bank_five',
        title: '🏦 Банковский магнат',
        description: 'Загрузите 5 банковских выписок',
        type: 'banks',
        difficulty: 'Сложный',
        target: 5,
        rewardXP: 200,
        rewardFinCoin: 40,
        icon: 'fas fa-university',
        flavor: 'Ты настоящий финансовый профи!'
    },
    {
        id: 'analytics_first',
        title: '📊 Финансовый детектив',
        description: 'Посмотрите аналитику расходов',
        type: 'analytics',
        difficulty: 'Базовый',
        target: 1,
        rewardXP: 30,
        rewardFinCoin: 5,
        icon: 'fas fa-chart-pie',
        flavor: 'Знание — сила, особенно когда речь о деньгах'
    },
    {
        id: 'goal_first',
        title: '🎯 Мечтатель',
        description: 'Создайте первую финансовую цель',
        type: 'goals',
        difficulty: 'Базовый',
        target: 1,
        rewardXP: 40,
        rewardFinCoin: 8,
        icon: 'fas fa-bullseye',
        flavor: 'Мечты становятся целями, когда ты их записываешь'
    },
    {
        id: 'goal_complete_first',
        title: '🏆 Первая победа',
        description: 'Достигните своей первой финансовой цели',
        type: 'goals',
        difficulty: 'Средний',
        target: 1,
        rewardXP: 150,
        rewardFinCoin: 30,
        icon: 'fas fa-trophy',
        flavor: 'Цель достигнута! Поздравляем!'
    },
    {
        id: 'transactions_10',
        title: '📝 Первые шаги',
        description: 'Достигните 10 транзакций',
        type: 'transactions',
        difficulty: 'Базовый',
        target: 10,
        rewardXP: 50,
        rewardFinCoin: 10,
        icon: 'fas fa-receipt',
        flavor: 'Каждая транзакция имеет значение'
    },
    {
        id: 'transactions_50',
        title: '📝 Летописец',
        description: 'Достигните 50 транзакций',
        type: 'transactions',
        difficulty: 'Средний',
        target: 50,
        rewardXP: 150,
        rewardFinCoin: 30,
        icon: 'fas fa-pen',
        flavor: 'Каждая транзакция — страница вашей финансовой истории'
    },
    {
        id: 'income_first',
        title: '💵 Первый доход',
        description: 'Получите свой первый доход',
        type: 'income',
        difficulty: 'Базовый',
        target: 1,
        rewardXP: 30,
        rewardFinCoin: 6,
        icon: 'fas fa-money-bill-wave',
        flavor: 'Деньги любят счёт, особенно когда они поступают'
    },
    {
        id: 'income_100k',
        title: '💰 Первые 100 000',
        description: 'Получите 100 000 ₸ дохода',
        type: 'income',
        difficulty: 'Средний',
        target: 100000,
        rewardXP: 200,
        rewardFinCoin: 40,
        icon: 'fas fa-coins',
        flavor: 'Деньги приходят к тем, кто их считает'
    },
    {
        id: 'edit_first',
        title: '✏️ Редактор',
        description: 'Измените категорию транзакции',
        type: 'edit',
        difficulty: 'Базовый',
        target: 1,
        rewardXP: 20,
        rewardFinCoin: 4,
        icon: 'fas fa-pencil-alt',
        flavor: 'Идеальных данных не существует, но вы можете их улучшить'
    },
    {
        id: 'ai_first',
        title: '🤖 Первый контакт',
        description: 'Задайте вопрос ИИ-помощнику',
        type: 'ai',
        difficulty: 'Базовый',
        target: 1,
        rewardXP: 20,
        rewardFinCoin: 4,
        icon: 'fas fa-robot',
        flavor: 'Искусственный интеллект может помочь с финансами'
    },
    {
        id: 'categories_5',
        title: '🏷️ Категоризатор',
        description: 'Используйте 5 различных категорий',
        type: 'categories',
        difficulty: 'Средний',
        target: 5,
        rewardXP: 80,
        rewardFinCoin: 16,
        icon: 'fas fa-tags',
        flavor: 'У каждого расхода есть своя категория'
    },
    {
        id: 'time_week',
        title: '⏰ Еженедельная активность',
        description: 'Заходите в приложение 7 дней подряд',
        type: 'time',
        difficulty: 'Средний',
        target: 7,
        rewardXP: 150,
        rewardFinCoin: 30,
        icon: 'fas fa-clock',
        flavor: 'Постоянство — ключ к успеху'
    },
    {
        id: 'savings_10k',
        title: '🐷 Первая копилка',
        description: 'Накопите 10 000 ₸',
        type: 'savings',
        difficulty: 'Средний',
        target: 10000,
        rewardXP: 100,
        rewardFinCoin: 20,
        icon: 'fas fa-piggy-bank',
        flavor: 'Каждая копейка имеет значение'
    },
    {
        id: 'special_boost',
        title: '⚡ Ускоритель',
        description: 'Купите бустер в магазине',
        type: 'special',
        difficulty: 'Средний',
        target: 1,
        rewardXP: 80,
        rewardFinCoin: 16,
        icon: 'fas fa-bolt',
        flavor: 'Скорость имеет значение'
    },
    {
        id: 'special_missions',
        title: '🎯 Охотник за миссиями',
        description: 'Выполните 10 миссий',
        type: 'special',
        difficulty: 'Сложный',
        target: 10,
        rewardXP: 400,
        rewardFinCoin: 80,
        icon: 'fas fa-bullseye',
        flavor: 'Ты настоящий охотник за наградами'
    }
];

// ============================================================================
// SHOP ITEMS
// ============================================================================

const SHOP_ITEMS = [
    {
        id: 'theme_starter',
        name: '🌟 Стартовый набор',
        description: 'Классическая тема для начинающих. Мягкие цвета и приятный дизайн.',
        price: 100,
        category: 'themes',
        rarity: 'common',
        icon: 'fas fa-star',
        preview: 'linear-gradient(135deg, #1e293b, #0f172a)',
        themeClass: 'theme-starter',
        bgEffect: 'Мерцающие звёзды'
    },
    {
        id: 'theme_epic_battle',
        name: '⚔️ Эпическая битва',
        description: 'Тема в стиле эпических сражений. Огненные акценты и динамичные эффекты.',
        price: 350,
        category: 'themes',
        rarity: 'epic',
        icon: 'fas fa-dragon',
        preview: 'linear-gradient(135deg, #dc2626, #f97316, #f59e0b)',
        themeClass: 'theme-epic-battle',
        bgEffect: 'Пылающие искры и парящие угольки'
    },
    {
        id: 'theme_legendary_arena',
        name: '🏆 Легендарная арена',
        description: 'Премиум тема для настоящих чемпионов. Золотые акценты и королевское свечение.',
        price: 800,
        category: 'themes',
        rarity: 'legendary',
        icon: 'fas fa-crown',
        preview: 'linear-gradient(135deg, #fbbf24, #f59e0b, #d97706)',
        themeClass: 'theme-legendary-arena',
        bgEffect: 'Плавающие золотые монеты и королевские огни'
    },
    {
        id: 'theme_cosmic',
        name: '🌌 Космический рейнджер',
        description: 'Погрузитесь в глубины космоса. Мерцающие звёзды и туманности вокруг.',
        price: 600,
        category: 'themes',
        rarity: 'epic',
        icon: 'fas fa-meteor',
        preview: 'linear-gradient(135deg, #2c3e50, #3498db, #8e44ad)',
        themeClass: 'theme-cosmic',
        bgEffect: 'Падающие звёзды и северное сияние'
    },
    {
        id: 'theme_ninja',
        name: '🥷 Тень ниндзя',
        description: 'Скрытность и скорость. Тёмная тема с красными акцентами.',
        price: 450,
        category: 'themes',
        rarity: 'rare',
        icon: 'fas fa-mask',
        preview: 'linear-gradient(135deg, #1a1a2e, #16213e, #e94560)',
        themeClass: 'theme-ninja',
        bgEffect: 'Летающие сюрикены и тени'
    },
    {
        id: 'theme_magical',
        name: '🔮 Академия магии',
        description: 'Волшебная тема с парящими заклинаниями и магическими огнями.',
        price: 550,
        category: 'themes',
        rarity: 'epic',
        icon: 'fas fa-hat-wizard',
        preview: 'linear-gradient(135deg, #8b5cf6, #a855f7, #d946ef)',
        themeClass: 'theme-magical',
        bgEffect: 'Летающие магические свитки и звёздная пыль'
    },
    {
        id: 'icon_warrior',
        name: '⚔️ Воин',
        description: 'Иконка профиля в стиле древнего воина. Готов к битве!',
        price: 80,
        category: 'icons',
        rarity: 'common',
        icon: 'fas fa-shield-alt',
        iconClass: 'warrior-icon'
    },
    {
        id: 'icon_mage',
        name: '🧙 Маг',
        description: 'Иконка мага с волшебным посохом. Сила знаний с тобой!',
        price: 120,
        category: 'icons',
        rarity: 'rare',
        icon: 'fas fa-magic',
        iconClass: 'mage-icon'
    },
    {
        id: 'icon_rogue',
        name: '🗡️ Разбойник',
        description: 'Скрытный и быстрый. Идеально для любителей риска.',
        price: 100,
        category: 'icons',
        rarity: 'rare',
        icon: 'fas fa-khanda',
        iconClass: 'rogue-icon'
    },
    {
        id: 'icon_king',
        name: '👑 Король',
        description: 'Повелитель финансов! Покажи всем, кто здесь главный.',
        price: 200,
        category: 'icons',
        rarity: 'epic',
        icon: 'fas fa-crown',
        iconClass: 'king-icon'
    },
    {
        id: 'icon_dragon',
        name: '🐉 Дракон',
        description: 'Мифический дракон, охраняющий твои сбережения.',
        price: 250,
        category: 'icons',
        rarity: 'epic',
        icon: 'fas fa-dragon',
        iconClass: 'dragon-icon'
    },
    {
        id: 'icon_phoenix',
        name: '🔥 Феникс',
        description: 'Восстающий из пепла. После каждой неудачи ты становишься сильнее!',
        price: 300,
        category: 'icons',
        rarity: 'legendary',
        icon: 'fas fa-fire',
        iconClass: 'phoenix-icon'
    },
    {
        id: 'booster_xp2',
        name: '⚡ Удвоитель XP',
        description: 'В 2 раза больше опыта за выполнение миссий. Действует 24 часа.',
        price: 200,
        category: 'boosters',
        rarity: 'rare',
        icon: 'fas fa-bolt',
        boosterType: 'xp',
        boosterValue: 2
    },
    {
        id: 'booster_xp3',
        name: '✨ Тройной XP',
        description: 'В 3 раза больше опыта за миссии! Быстрый прокачка. 12 часов.',
        price: 350,
        category: 'boosters',
        rarity: 'epic',
        icon: 'fas fa-bolt',
        boosterType: 'xp',
        boosterValue: 3
    },
    {
        id: 'booster_coin2',
        name: '💰 Удвоитель FinCoin',
        description: 'В 2 раза больше монет за миссии. Стань настоящим богачом!',
        price: 250,
        category: 'boosters',
        rarity: 'epic',
        icon: 'fas fa-coins',
        boosterType: 'coin',
        boosterValue: 2
    },
    {
        id: 'booster_instant_complete',
        name: '⏩ Мгновенное завершение',
        description: 'Мгновенно завершите любую активную миссию (одноразово).',
        price: 150,
        category: 'boosters',
        rarity: 'rare',
        icon: 'fas fa-hourglass-half',
        boosterType: 'instant'
    },
    {
        id: 'booster_daily_double',
        name: '🎁 Двойная ежедневная награда',
        description: 'В 2 раза больше награды за ежедневный вход. Действует 7 дней.',
        price: 300,
        category: 'boosters',
        rarity: 'epic',
        icon: 'fas fa-gift',
        boosterType: 'daily'
    },
    {
        id: 'special_starter_pack',
        name: '🎒 Стартовый набор',
        description: 'Иконка "Воин" + Удвоитель XP (24ч) + 50 FinCoin бонусом!',
        price: 250,
        category: 'special',
        rarity: 'rare',
        icon: 'fas fa-box-open',
        originalPrice: 400,
        discount: 38,
        items: ['icon_warrior', 'booster_xp2', 'bonus_coins_50']
    },
    {
        id: 'special_legendary_pack',
        name: '👑 Легендарный набор',
        description: 'Тема "Легендарная арена" + иконка "Феникс" + Тройной XP (12ч) + 200 FinCoin!',
        price: 1200,
        category: 'special',
        rarity: 'legendary',
        icon: 'fas fa-crown',
        originalPrice: 1800,
        discount: 33,
        items: ['theme_legendary_arena', 'icon_phoenix', 'booster_xp3', 'bonus_coins_200']
    },
    {
        id: 'special_magical_pack',
        name: '🔮 Магический набор',
        description: 'Тема "Академия магии" + иконка "Маг" + 100 FinCoin!',
        price: 600,
        category: 'special',
        rarity: 'epic',
        icon: 'fas fa-hat-wizard',
        originalPrice: 850,
        discount: 29,
        items: ['theme_magical', 'icon_mage', 'bonus_coins_100']
    },
    {
        id: 'special_ninja_pack',
        name: '🥷 Ниндзя-набор',
        description: 'Тема "Тень ниндзя" + иконка "Разбойник" + Удвоитель FinCoin!',
        price: 550,
        category: 'special',
        rarity: 'epic',
        icon: 'fas fa-mask',
        originalPrice: 800,
        discount: 31,
        items: ['theme_ninja', 'icon_rogue', 'booster_coin2']
    },
    {
        id: 'special_weekly_mega',
        name: '📅 Мега-неделя',
        description: 'ВСЕ бустеры на 7 дней + 500 FinCoin! Ограниченное предложение!',
        price: 1500,
        category: 'special',
        rarity: 'legendary',
        icon: 'fas fa-calendar-star',
        originalPrice: 2500,
        discount: 40,
        items: ['booster_xp2', 'booster_xp3', 'booster_coin2', 'booster_daily_double', 'bonus_coins_500']
    },
    {
        id: 'special_flash_sale',
        name: '⚡ Горячая распродажа!',
        description: 'Все иконки со скидкой 50% + иконка "Дракон" в подарок!',
        price: 400,
        category: 'special',
        rarity: 'epic',
        icon: 'fas fa-bolt',
        originalPrice: 800,
        discount: 50,
        items: ['icon_warrior', 'icon_mage', 'icon_rogue', 'icon_dragon']
    },
    {
        id: 'utility_extra_mission',
        name: '📋 Дополнительная миссия',
        description: 'Получите дополнительную миссию на сегодня!',
        price: 100,
        category: 'utilities',
        rarity: 'rare',
        icon: 'fas fa-tasks'
    },
    {
        id: 'utility_mission_skip',
        name: '⏭️ Пропуск миссии',
        description: 'Пропустите любую сложную миссию и получите награду (без кулдауна).',
        price: 120,
        category: 'utilities',
        rarity: 'rare',
        icon: 'fas fa-forward'
    },
    {
        id: 'utility_goal_boost',
        name: '🎯 Ускоритель цели',
        description: 'Добавьте 5000₸ к любой финансовой цели (одноразово).',
        price: 150,
        category: 'utilities',
        rarity: 'epic',
        icon: 'fas fa-bullseye'
    },
    {
        id: 'utility_cashback_boost',
        name: '🔄 Кэшбэк-бустер',
        description: '+10% кэшбэка на все транзакции на 24 часа.',
        price: 180,
        category: 'utilities',
        rarity: 'epic',
        icon: 'fas fa-percent'
    },
    {
        id: 'utility_interest_boost',
        name: '📈 Процентный бустер',
        description: 'Увеличьте процент накоплений на 50% на 24 часа.',
        price: 200,
        category: 'utilities',
        rarity: 'epic',
        icon: 'fas fa-chart-line'
    },
    {
        id: 'fun_confetti',
        name: '🎊 Конфетная бомба',
        description: 'Устройте вечеринку! Конфетти разлетается по экрану.',
        price: 50,
        category: 'fun',
        rarity: 'common',
        icon: 'fas fa-confetti'
    },
    {
        id: 'fun_party_hat',
        name: '🎩 Праздничная шляпа',
        description: 'Наденьте праздничную шляпу на свой аватар. Веселье гарантировано!',
        price: 80,
        category: 'fun',
        rarity: 'rare',
        icon: 'fas fa-hat-cowboy'
    },
    {
        id: 'fun_dance_emote',
        name: '💃 Танцевальный эмоут',
        description: 'Уникальная танцевальная анимация в чате и на главной странице.',
        price: 120,
        category: 'fun',
        rarity: 'rare',
        icon: 'fas fa-music'
    },
    {
        id: 'fun_pet_dragon',
        name: '🐉 Питомец-дракон',
        description: 'Маленький дракон跟随你 по приложению. Милота!',
        price: 200,
        category: 'fun',
        rarity: 'epic',
        icon: 'fas fa-dragon'
    },
    {
        id: 'fun_meme_pack',
        name: '😂 Мем-пак',
        description: 'Набор смешных мемов, которые появляются при выполнении миссий.',
        price: 90,
        category: 'fun',
        rarity: 'common',
        icon: 'fas fa-laugh-squint'
    },
    {
        id: 'fun_rainbow_trail',
        name: '🌈 Радужный след',
        description: 'Оставьте радужный след за курсором! Магия повсюду.',
        price: 150,
        category: 'fun',
        rarity: 'epic',
        icon: 'fas fa-rainbow'
    }
];

// ============================================================================
// FORMATTING FUNCTIONS
// ============================================================================

function formatCurrency(amount, currency = '₸') {
    if (amount === 0 || !amount) return `0,00 ${currency}`;
    const formatted = amount.toFixed(2).replace('.', ',');
    const parts = formatted.split(',');
    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
    return parts.join(',') + ' ' + currency;
}

function formatAmountWithSign(amount, type, currency = '₸') {
    const formatted = formatCurrency(amount, currency);
    return type === 'income' ? '+' + formatted : '-' + formatted;
}

function getCategoryColor(category) {
    return CATEGORY_COLORS[category] || '#9ca3af';
}

// ============================================================================
// THEME FUNCTIONS
// ============================================================================

function applyTheme(themeClass) {
    const themeClasses = ['theme-starter', 'theme-epic-battle', 'theme-legendary-arena', 'theme-cosmic', 'theme-ninja', 'theme-magical'];
    document.documentElement.classList.remove(...themeClasses);
    
    if (themeClass && themeClass !== 'default') {
        document.documentElement.classList.add(themeClass);
        currentActiveTheme = themeClass;
        localStorage.setItem('finapp_active_theme', themeClass);
        
        const themeItem = SHOP_ITEMS.find(item => item.themeClass === themeClass);
        if (themeItem) {
            showNotification(`✨ Тема "${themeItem.name}" активирована!`, 'success');
        }
    } else {
        currentActiveTheme = null;
        localStorage.removeItem('finapp_active_theme');
    }
    
    if (typeof renderPurchasedThemes === 'function') renderPurchasedThemes();
    if (typeof renderShopItems === 'function') renderShopItems();
    if (typeof renderMyItems === 'function') renderMyItems();
}

function loadAppliedTheme() {
    const savedTheme = localStorage.getItem('finapp_active_theme');
    if (savedTheme && purchasedItems.includes(savedTheme)) {
        applyTheme(savedTheme);
    } else if (savedTheme && !purchasedItems.includes(savedTheme)) {
        const themeItem = SHOP_ITEMS.find(item => item.themeClass === savedTheme);
        if (themeItem && !purchasedItems.includes(themeItem.id)) {
            purchasedItems.push(themeItem.id);
            savePurchasedItems();
        }
        applyTheme(savedTheme);
    }
}

// ============================================================================
// ICON FUNCTIONS
// ============================================================================

function applyIcon(iconId) {
    if (!purchasedItems.includes(iconId)) {
        showNotification('Сначала купите эту иконку!', 'warning');
        return;
    }
    
    activeIcon = iconId;
    localStorage.setItem('finapp_active_icon', iconId);
    
    const iconItem = SHOP_ITEMS.find(item => item.id === iconId);
    if (iconItem) {
        showNotification(`🎨 Иконка "${iconItem.name}" активирована!`, 'success');
    }
    
    renderProfileAvatar();
    renderMyItems();
}

function loadAppliedIcon() {
    const savedIcon = localStorage.getItem('finapp_active_icon');
    if (savedIcon && purchasedItems.includes(savedIcon)) {
        activeIcon = savedIcon;
    } else {
        activeIcon = null;
    }
    renderProfileAvatar();
}

function renderProfileAvatar() {
    const avatarElement = document.getElementById('profileAvatar');
    if (!avatarElement) return;
    
    if (activeIcon) {
        const iconItem = SHOP_ITEMS.find(item => item.id === activeIcon);
        if (iconItem) {
            avatarElement.innerHTML = `<i class="${iconItem.icon}" style="font-size: 48px; color: var(--primary);"></i>`;
            return;
        }
    }
    
    avatarElement.innerHTML = `<i class="fas fa-user-circle" style="font-size: 48px; color: var(--primary);"></i>`;
}

// ============================================================================
// PET AND EMOTE FUNCTIONS
// ============================================================================

function applyPet(petId) {
    if (!purchasedItems.includes(petId)) {
        showNotification('Сначала купите этого питомца!', 'warning');
        return;
    }
    
    activePet = petId;
    localStorage.setItem('finapp_active_pet', petId);
    
    const petItem = SHOP_ITEMS.find(item => item.id === petId);
    if (petItem) {
        showNotification(`🐉 Питомец "${petItem.name}" активирован!`, 'success');
    }
    
    renderPetEffect();
    renderMyItems();
}

function applyEmote(emoteId) {
    if (!purchasedItems.includes(emoteId)) {
        showNotification('Сначала купите этот эмоут!', 'warning');
        return;
    }
    
    activeEmote = emoteId;
    localStorage.setItem('finapp_active_emote', emoteId);
    
    const emoteItem = SHOP_ITEMS.find(item => item.id === emoteId);
    if (emoteItem) {
        showNotification(`💃 Эмоут "${emoteItem.name}" активирован!`, 'success');
    }
    
    renderMyItems();
}

function renderPetEffect() {
    const petContainer = document.getElementById('petContainer');
    if (!petContainer) return;
    
    if (activePet) {
        const petItem = SHOP_ITEMS.find(item => item.id === activePet);
        if (petItem) {
            petContainer.innerHTML = `
                <div class="pet-animation" style="position: fixed; bottom: 20px; right: 20px; z-index: 1000; pointer-events: none;">
                    <i class="${petItem.icon}" style="font-size: 60px; color: #f59e0b; filter: drop-shadow(0 0 10px rgba(245,158,11,0.5)); animation: float 3s ease-in-out infinite;"></i>
                </div>
                <style>
                    @keyframes float {
                        0%, 100% { transform: translateY(0px); }
                        50% { transform: translateY(-20px); }
                    }
                </style>
            `;
            return;
        }
    }
    
    petContainer.innerHTML = '';
}

function loadAppliedPet() {
    const savedPet = localStorage.getItem('finapp_active_pet');
    if (savedPet && purchasedItems.includes(savedPet)) {
        activePet = savedPet;
    } else {
        activePet = null;
    }
    renderPetEffect();
}

function loadAppliedEmote() {
    const savedEmote = localStorage.getItem('finapp_active_emote');
    if (savedEmote && purchasedItems.includes(savedEmote)) {
        activeEmote = savedEmote;
    } else {
        activeEmote = null;
    }
}

function showEmote() {
    if (!activeEmote) return;
    
    const emoteItem = SHOP_ITEMS.find(item => item.id === activeEmote);
    if (!emoteItem) return;
    
    const emoteDiv = document.createElement('div');
    emoteDiv.className = 'emote-popup';
    emoteDiv.innerHTML = `<i class="${emoteItem.icon}" style="font-size: 48px; color: #fff;"></i>`;
    emoteDiv.style.cssText = `
        position: fixed;
        left: 50%;
        top: 50%;
        transform: translate(-50%, -50%);
        z-index: 10000;
        animation: emotePop 1s ease-out forwards;
        pointer-events: none;
    `;
    
    document.body.appendChild(emoteDiv);
    
    setTimeout(() => {
        emoteDiv.remove();
    }, 1000);
}

const emoteStyle = document.createElement('style');
emoteStyle.textContent = `
    @keyframes emotePop {
        0% {
            opacity: 0;
            transform: translate(-50%, -50%) scale(0);
        }
        20% {
            opacity: 1;
            transform: translate(-50%, -50%) scale(1.2);
        }
        80% {
            opacity: 1;
            transform: translate(-50%, -50%) scale(1);
        }
        100% {
            opacity: 0;
            transform: translate(-50%, -50%) scale(0);
        }
    }
`;
document.head.appendChild(emoteStyle);

// ============================================================================
// BOOSTER FUNCTIONS
// ============================================================================

function useBooster(boosterId) {
    if (!purchasedItems.includes(boosterId)) {
        showNotification('Сначала купите этот бустер!', 'warning');
        return;
    }
    
    const booster = SHOP_ITEMS.find(item => item.id === boosterId);
    if (!booster || booster.category !== 'boosters') return;
    
    const existingBooster = activeBoosters.find(b => b.id === boosterId && b.expires > Date.now());
    if (existingBooster) {
        showNotification('Этот бустер уже активен!', 'warning');
        return;
    }
    
    activeBoosters.push({
        id: booster.id,
        expires: Date.now() + 24 * 60 * 60 * 1000,
        type: booster.boosterType,
        value: booster.boosterValue
    });
    
    savePurchasedItems();
    showNotification(`⚡ Бустер "${booster.name}" активирован на 24 часа!`, 'success');
    renderMyItems();
    
    updateAllMissionsProgress();
}

function useUtility(utilityId) {
    if (!purchasedItems.includes(utilityId)) {
        showNotification('Сначала купите этот предмет!', 'warning');
        return;
    }
    
    const utility = SHOP_ITEMS.find(item => item.id === utilityId);
    if (!utility || utility.category !== 'utilities') return;
    
    switch(utilityId) {
        case 'utility_extra_mission':
            addExtraMission();
            break;
        case 'utility_mission_skip':
            showMissionSkipSelector();
            break;
        case 'utility_goal_boost':
            showGoalBoostSelector();
            break;
        case 'utility_cashback_boost':
            activateCashbackBoost();
            break;
        case 'utility_interest_boost':
            activateInterestBoost();
            break;
        default:
            showNotification('Этот предмет пока нельзя использовать', 'info');
            return;
    }
    
    const index = purchasedItems.indexOf(utilityId);
    if (index !== -1) {
        purchasedItems.splice(index, 1);
        savePurchasedItems();
        renderMyItems();
    }
}

function addExtraMission() {
    const newMission = getRandomMissions(1)[0];
    missionsState.availableMissions.push({
        ...newMission,
        progress: 0,
        completed: false,
        rewarded: false,
        isActive: true,
        cooldownEnds: null
    });
    
    saveMissionsState();
    updateMissionsUI();
    showNotification('📋 Добавлена дополнительная миссия!', 'success');
}

function showMissionSkipSelector() {
    const activeMissions = missionsState.availableMissions.filter(m => m.isActive && !m.completed);
    
    if (activeMissions.length === 0) {
        showNotification('Нет активных миссий для пропуска!', 'warning');
        return;
    }
    
    const modal = document.createElement('div');
    modal.className = 'modal active';
    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h2>Пропустить миссию</h2>
                <button class="close-modal" onclick="this.closest('.modal').remove()">&times;</button>
            </div>
            <div class="modal-body">
                <p>Выберите миссию для пропуска:</p>
                ${activeMissions.map(mission => `
                    <div class="mission-skip-option" 
                         onclick="skipMission('${mission.id}'); this.closest('.modal').remove();"
                         style="padding: 10px; margin: 5px 0; background: #1e2436; border-radius: 8px; cursor: pointer;">
                        <strong>${mission.title}</strong>
                        <div style="color: #888; font-size: 12px;">${mission.description}</div>
                    </div>
                `).join('')}
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
}

function skipMission(missionId) {
    const mission = missionsState.availableMissions.find(m => m.id === missionId);
    if (!mission) return;
    
    completeMission(missionId);
    showNotification(`✅ Миссия "${mission.title}" пропущена, награда получена!`, 'success');
}

function showGoalBoostSelector() {
    const activeGoalsList = goals.filter(g => !g.completed);
    
    if (activeGoalsList.length === 0) {
        showNotification('Нет активных целей для ускорения!', 'warning');
        return;
    }
    
    const modal = document.createElement('div');
    modal.className = 'modal active';
    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h2>Ускорить цель</h2>
                <button class="close-modal" onclick="this.closest('.modal').remove()">&times;</button>
            </div>
            <div class="modal-body">
                <p>Выберите цель для добавления 5000₸:</p>
                ${activeGoalsList.map(goal => `
                    <div class="goal-boost-option" 
                         onclick="boostGoal('${goal.id}'); this.closest('.modal').remove();"
                         style="padding: 10px; margin: 5px 0; background: #1e2436; border-radius: 8px; cursor: pointer;">
                        <strong>${goal.name}</strong>
                        <div style="color: #888; font-size: 12px;">
                            ${goal.currentAmount.toLocaleString()} / ${goal.targetAmount.toLocaleString()} ₸
                        </div>
                    </div>
                `).join('')}
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
}

function boostGoal(goalId) {
    const goal = goals.find(g => g.id === parseInt(goalId));
    if (!goal) return;
    
    goal.currentAmount += 5000;
    
    if (goal.currentAmount >= goal.targetAmount) {
        goal.currentAmount = goal.targetAmount;
        goal.completed = true;
        goal.completedAt = new Date().toISOString();
        showNotification(`🎉 Цель "${goal.name}" достигнута!`, 'success');
        updateAllMissionsProgress();
    }
    
    renderGoals();
    updateGoalsOverview();
    saveToStorage();
    showNotification(`🎯 +5000₸ к цели "${goal.name}"!`, 'success');
}

function activateCashbackBoost() {
    activeBoosters.push({
        id: 'cashback_boost',
        expires: Date.now() + 24 * 60 * 60 * 1000,
        type: 'cashback',
        value: 10
    });
    savePurchasedItems();
    showNotification('🔄 Кэшбэк-бустер активирован на 24 часа! +10% кэшбэка на все транзакции', 'success');
}

function activateInterestBoost() {
    activeBoosters.push({
        id: 'interest_boost',
        expires: Date.now() + 24 * 60 * 60 * 1000,
        type: 'interest',
        value: 50
    });
    savePurchasedItems();
    showNotification('📈 Процентный бустер активирован на 24 часа! +50% к накоплениям', 'success');
}

function useFunItem(funId) {
    if (!purchasedItems.includes(funId)) {
        showNotification('Сначала купите этот предмет!', 'warning');
        return;
    }
    
    const funItem = SHOP_ITEMS.find(item => item.id === funId);
    if (!funItem || funItem.category !== 'fun') return;
    
    switch(funId) {
        case 'fun_confetti':
            showConfetti();
            break;
        case 'fun_party_hat':
            showPartyHat();
            break;
        case 'fun_dance_emote':
            showEmote();
            break;
        case 'fun_meme_pack':
            showRandomMeme();
            break;
        case 'fun_rainbow_trail':
            activateRainbowTrail();
            break;
        default:
            showNotification('🎉 Веселье!', 'success');
            return;
    }
    
    showNotification(`🎊 "${funItem.name}" использован!`, 'success');
}

function showConfetti() {
    const duration = 3000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 10000 };
    
    function randomInRange(min, max) {
        return Math.random() * (max - min) + min;
    }
    
    const interval = setInterval(function() {
        const timeLeft = animationEnd - Date.now();
        
        if (timeLeft <= 0) {
            return clearInterval(interval);
        }
        
        const particleCount = 50 * (timeLeft / duration);
        
        confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } }));
        confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } }));
    }, 250);
}

function showPartyHat() {
    const hat = document.createElement('div');
    hat.className = 'party-hat';
    hat.innerHTML = '🎩';
    hat.style.cssText = `
        position: fixed;
        top: 20px;
        left: 50%;
        transform: translateX(-50%);
        font-size: 48px;
        z-index: 10000;
        animation: hatWobble 2s ease-in-out;
        pointer-events: none;
    `;
    
    document.body.appendChild(hat);
    
    setTimeout(() => {
        hat.remove();
    }, 2000);
}

function showRandomMeme() {
    const memes = [
        '💸 "Когда видишь свой баланс после оплаты счетов"',
        '📉 "Мой бюджет в конце месяца"',
        '💰 "Мои накопления vs мои желания"',
        '🏦 "Когда приходит зарплата"',
        '📊 "Когда анализируешь расходы и понимаешь, что потратил половину зарплаты на кофе"'
    ];
    
    const randomMeme = memes[Math.floor(Math.random() * memes.length)];
    
    const memeDiv = document.createElement('div');
    memeDiv.className = 'meme-popup';
    memeDiv.textContent = randomMeme;
    memeDiv.style.cssText = `
        position: fixed;
        bottom: 20%;
        left: 50%;
        transform: translateX(-50%);
        background: rgba(0,0,0,0.9);
        color: #fff;
        padding: 15px 25px;
        border-radius: 50px;
        font-size: 16px;
        z-index: 10000;
        animation: memePop 3s ease-out forwards;
        white-space: nowrap;
        pointer-events: none;
        border: 2px solid var(--primary);
    `;
    
    document.body.appendChild(memeDiv);
    
    setTimeout(() => {
        memeDiv.remove();
    }, 3000);
}

function activateRainbowTrail() {
    let isActive = true;
    let trail = [];
    
    function createTrailElement(x, y) {
        const dot = document.createElement('div');
        dot.className = 'rainbow-dot';
        const hue = (Date.now() / 10) % 360;
        dot.style.cssText = `
            position: fixed;
            left: ${x}px;
            top: ${y}px;
            width: 8px;
            height: 8px;
            border-radius: 50%;
            background: hsl(${hue}, 100%, 50%);
            pointer-events: none;
            z-index: 9999;
            animation: fadeOut 0.5s ease-out forwards;
        `;
        return dot;
    }
    
    document.addEventListener('mousemove', function(e) {
        if (!isActive) return;
        
        const dot = createTrailElement(e.clientX, e.clientY);
        document.body.appendChild(dot);
        trail.push(dot);
        
        if (trail.length > 30) {
            const oldDot = trail.shift();
            if (oldDot && oldDot.parentNode) oldDot.remove();
        }
        
        setTimeout(() => {
            if (dot && dot.parentNode) dot.remove();
            const index = trail.indexOf(dot);
            if (index !== -1) trail.splice(index, 1);
        }, 500);
    });
    
    setTimeout(() => {
        isActive = false;
        trail.forEach(dot => {
            if (dot && dot.parentNode) dot.remove();
        });
    }, 10000);
    
    showNotification('🌈 Радужный след активирован на 10 секунд!', 'success');
}

const funStyle = document.createElement('style');
funStyle.textContent = `
    @keyframes hatWobble {
        0%, 100% { transform: translateX(-50%) rotate(0deg); }
        25% { transform: translateX(-50%) rotate(-15deg); }
        75% { transform: translateX(-50%) rotate(15deg); }
    }
    
    @keyframes fadeOut {
        0% { opacity: 1; transform: scale(1); }
        100% { opacity: 0; transform: scale(0); }
    }
    
    @keyframes memePop {
        0% {
            opacity: 0;
            transform: translateX(-50%) translateY(20px);
        }
        20% {
            opacity: 1;
            transform: translateX(-50%) translateY(0);
        }
        80% {
            opacity: 1;
            transform: translateX(-50%) translateY(0);
        }
        100% {
            opacity: 0;
            transform: translateX(-50%) translateY(-20px);
        }
    }
`;
document.head.appendChild(funStyle);

// ============================================================================
// RENDER PURCHASED ITEMS
// ============================================================================

function renderMyItems() {
    const container = document.getElementById('myItemsContainer');
    if (!container) return;
    
    if (purchasedItems.length === 0) {
        container.innerHTML = `
            <div class="empty-state" style="text-align: center; padding: 40px;">
                <i class="fas fa-shopping-bag" style="font-size: 48px; color: #888; margin-bottom: 10px;"></i>
                <p style="color: #888;">У вас пока нет купленных предметов</p>
                <button class="btn btn-primary" onclick="document.getElementById('openShopBtn').click()" style="margin-top: 10px;">
                    <i class="fas fa-store"></i> В магазин
                </button>
            </div>
        `;
        return;
    }
    
    const purchasedItemsList = SHOP_ITEMS.filter(item => purchasedItems.includes(item.id));
    
    const themes = purchasedItemsList.filter(item => item.category === 'themes');
    const icons = purchasedItemsList.filter(item => item.category === 'icons');
    const boosters = purchasedItemsList.filter(item => item.category === 'boosters');
    const utilities = purchasedItemsList.filter(item => item.category === 'utilities');
    const fun = purchasedItemsList.filter(item => item.category === 'fun');
    const specials = purchasedItemsList.filter(item => item.category === 'special');
    
    let html = '';
    
    if (themes.length > 0) {
        html += `
            <div class="items-section">
                <h3 style="color: var(--text-primary); margin-bottom: 15px;">🎨 Темы</h3>
                <div class="items-grid" style="display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 15px;">
                    ${themes.map(theme => `
                        <div class="item-card ${currentActiveTheme === theme.themeClass ? 'active' : ''}" 
                             style="background: #1e2436; border-radius: 12px; padding: 15px; text-align: center; cursor: pointer; border: 2px solid ${currentActiveTheme === theme.themeClass ? 'var(--primary)' : 'transparent'};"
                             onclick="activateShopItem('${theme.id}')">
                            <div class="theme-preview" style="height: 60px; border-radius: 8px; margin-bottom: 10px; ${theme.preview || 'background: linear-gradient(135deg, #667eea, #764ba2)'}"></div>
                            <div style="font-weight: 600; color: #fff;">${theme.name}</div>
                            <div style="font-size: 12px; color: #888; margin-top: 5px;">
                                ${currentActiveTheme === theme.themeClass ? '✓ Активна' : 'Нажмите для применения'}
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    }
    
    if (icons.length > 0) {
        html += `
            <div class="items-section" style="margin-top: 30px;">
                <h3 style="color: var(--text-primary); margin-bottom: 15px;">🖼️ Иконки профиля</h3>
                <div class="items-grid" style="display: grid; grid-template-columns: repeat(auto-fill, minmax(100px, 1fr)); gap: 15px;">
                    ${icons.map(icon => `
                        <div class="item-card ${activeIcon === icon.id ? 'active' : ''}" 
                             style="background: #1e2436; border-radius: 12px; padding: 15px; text-align: center; cursor: pointer; border: 2px solid ${activeIcon === icon.id ? 'var(--primary)' : 'transparent'};"
                             onclick="activateShopItem('${icon.id}')">
                            <i class="${icon.icon}" style="font-size: 32px; color: var(--primary);"></i>
                            <div style="font-size: 12px; color: #fff; margin-top: 8px;">${icon.name}</div>
                            <div style="font-size: 10px; color: #888; margin-top: 4px;">
                                ${activeIcon === icon.id ? '✓ Активна' : 'Нажмите для применения'}
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    }
    
    if (boosters.length > 0) {
        html += `
            <div class="items-section" style="margin-top: 30px;">
                <h3 style="color: var(--text-primary); margin-bottom: 15px;">⚡ Бустеры</h3>
                <div class="items-grid" style="display: grid; grid-template-columns: repeat(auto-fill, minmax(250px, 1fr)); gap: 15px;">
                    ${boosters.map(booster => {
                        const isActive = activeBoosters.some(b => b.id === booster.id && b.expires > Date.now());
                        return `
                            <div class="item-card" style="background: #1e2436; border-radius: 12px; padding: 15px;">
                                <div style="display: flex; align-items: center; gap: 10px; margin-bottom: 10px;">
                                    <i class="${booster.icon}" style="font-size: 24px; color: #f59e0b;"></i>
                                    <div style="font-weight: 600; color: #fff;">${booster.name}</div>
                                </div>
                                <div style="font-size: 12px; color: #888; margin-bottom: 10px;">${booster.description}</div>
                                <div style="font-size: 12px; color: #888; margin-bottom: 15px;">
                                    ${isActive ? '✅ Активен' : '❌ Не активирован'}
                                </div>
                                <button class="btn btn-primary" 
                                        onclick="useBooster('${booster.id}')"
                                        ${isActive ? 'disabled' : ''}
                                        style="width: 100%; padding: 8px; background: ${isActive ? '#2d3748' : 'var(--primary)'}; cursor: ${isActive ? 'default' : 'pointer'};">
                                    ${isActive ? 'Активирован' : 'Активировать'}
                                </button>
                            </div>
                        `;
                    }).join('')}
                </div>
            </div>
        `;
    }
    
    if (utilities.length > 0) {
        html += `
            <div class="items-section" style="margin-top: 30px;">
                <h3 style="color: var(--text-primary); margin-bottom: 15px;">🎯 Полезности</h3>
                <div class="items-grid" style="display: grid; grid-template-columns: repeat(auto-fill, minmax(250px, 1fr)); gap: 15px;">
                    ${utilities.map(utility => `
                        <div class="item-card" style="background: #1e2436; border-radius: 12px; padding: 15px;">
                            <div style="display: flex; align-items: center; gap: 10px; margin-bottom: 10px;">
                                <i class="${utility.icon}" style="font-size: 24px; color: #10b981;"></i>
                                <div style="font-weight: 600; color: #fff;">${utility.name}</div>
                            </div>
                            <div style="font-size: 12px; color: #888; margin-bottom: 15px;">${utility.description}</div>
                            <button class="btn btn-primary" 
                                    onclick="useUtility('${utility.id}')"
                                    style="width: 100%; padding: 8px;">
                                Использовать
                            </button>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    }
    
    if (fun.length > 0) {
        html += `
            <div class="items-section" style="margin-top: 30px;">
                <h3 style="color: var(--text-primary); margin-bottom: 15px;">🎉 Развлечения</h3>
                <div class="items-grid" style="display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 15px;">
                    ${fun.map(funItem => `
                        <div class="item-card" style="background: #1e2436; border-radius: 12px; padding: 15px; text-align: center; cursor: pointer;" onclick="useFunItem('${funItem.id}')">
                            <i class="${funItem.icon}" style="font-size: 36px; color: #ec4899;"></i>
                            <div style="font-weight: 600; color: #fff; margin-top: 8px;">${funItem.name}</div>
                            <div style="font-size: 11px; color: #888; margin-top: 4px;">Нажмите для использования</div>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    }
    
    if (specials.length > 0) {
        html += `
            <div class="items-section" style="margin-top: 30px;">
                <h3 style="color: var(--text-primary); margin-bottom: 15px;">✨ Особые предложения</h3>
                <div class="items-grid" style="display: grid; grid-template-columns: repeat(auto-fill, minmax(250px, 1fr)); gap: 15px;">
                    ${specials.map(special => `
                        <div class="item-card" style="background: linear-gradient(135deg, #fbbf24, #f59e0b); border-radius: 12px; padding: 15px;">
                            <div style="display: flex; align-items: center; gap: 10px; margin-bottom: 10px;">
                                <i class="${special.icon}" style="font-size: 24px; color: #1a1a2e;"></i>
                                <div style="font-weight: 600; color: #1a1a2e;">${special.name}</div>
                            </div>
                            <div style="font-size: 12px; color: #1a1a2e; margin-bottom: 5px;">${special.description}</div>
                            <div style="font-size: 11px; color: #1a1a2e; font-weight: 600;">⭐ Эксклюзивный набор</div>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    }
    
    container.innerHTML = html;
}

// ============================================================================
// TRANSACTIONS FUNCTIONS
// ============================================================================

function formatTransactionItem(tx) {
    const formattedAmount = formatCurrency(tx.amount, tx.currency || '₸');
    const amountWithSign = tx.type === 'income' ? '+' + formattedAmount : '-' + formattedAmount;
    const amountColor = tx.type === 'income' ? '#10b981' : '#ef4444';
    const mainText = tx.description || tx.cleanDescription || 'Операция';
    const categoryColor = getCategoryColor(tx.category);
    
    const tags = transactionTags[tx.id] || [];
    const tagsHtml = tags.length > 0 ? 
        `<div style="display: flex; gap: 4px; margin-top: 4px;">
            ${tags.map(tag => `<span style="background: #2d3748; color: #888; padding: 2px 8px; border-radius: 12px; font-size: 10px;">${tag}</span>`).join('')}
        </div>` : '';
    
    return `
        <div class="operation-item-day" data-tx-id="${tx.id}" style="display: flex; justify-content: space-between; align-items: center; padding: 1rem 1.5rem; border-bottom: 1px solid rgba(255,255,255,0.1); background: #1e2436; margin-bottom: 2px; border-radius: 4px;">
            <div style="flex: 1;">
                <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 4px;">
                    <span class="category-tag editable-category" onclick="editCategory('${tx.id}')" 
                          style="background-color: ${categoryColor}20; color: ${categoryColor}; border: 1px solid ${categoryColor}40; font-size: 11px; padding: 2px 10px; border-radius: 20px; font-weight: 500; cursor: pointer; transition: all 0.2s;"
                          onmouseover="this.style.backgroundColor='${categoryColor}40'; this.style.transform='scale(1.05)';"
                          onmouseout="this.style.backgroundColor='${categoryColor}20'; this.style.transform='scale(1)';">
                        ${tx.category} <i class="fas fa-pencil-alt" style="font-size: 8px; margin-left: 4px;"></i>
                    </span>
                    <span style="font-size: 11px; color: #888;">${tx.bankName}</span>
                    ${tx.accountName ? `<span style="font-size: 11px; color: #888;">• ${tx.accountName}</span>` : ''}
                    <span class="add-tags-btn" onclick="addTagsToTransaction('${tx.id}')" 
                          style="font-size: 11px; color: #3b82f6; cursor: pointer; margin-left: 4px;">
                        <i class="fas fa-tags"></i> ${tags.length > 0 ? tags.length : ''}
                    </span>
                </div>
                <div style="font-weight: 500; color: #fff; font-size: 1rem; margin-bottom: 4px;">${mainText}</div>
                ${tagsHtml}
                <div style="font-size: 11px; color: #666; margin-top: 2px;">${tx.date}</div>
            </div>
            <div style="font-weight: 600; color: ${amountColor}; text-align: right; min-width: 120px; margin-left: 20px; font-size: 1.2rem;">
                ${amountWithSign}
            </div>
        </div>
    `;
}

function updateOperationsList(transactions) {
    const container = document.getElementById('operationsByDate');
    if (!container) return;
    
    const searchQuery = document.getElementById('searchOperations')?.value.toLowerCase() || '';
    
    let filtered = transactions;
    if (searchQuery) {
        filtered = filtered.filter(tx => 
            (tx.description && tx.description.toLowerCase().includes(searchQuery)) ||
            (tx.cleanDescription && tx.cleanDescription.toLowerCase().includes(searchQuery)) ||
            (tx.category && tx.category.toLowerCase().includes(searchQuery)) ||
            (tx.amount && tx.amount.toString().includes(searchQuery)) ||
            (transactionTags[tx.id] && transactionTags[tx.id].some(tag => tag.toLowerCase().includes(searchQuery)))
        );
    }
    
    document.getElementById('totalOperationsCount').textContent = `${filtered.length} операций`;
    
    let totalAmount = 0;
    filtered.forEach(tx => {
        if (tx.type === 'income') {
            totalAmount += Number(tx.amount);
        } else {
            totalAmount -= Number(tx.amount);
        }
    });
    document.getElementById('totalOperationsAmount').textContent = formatCurrency(totalAmount);
    
    if (filtered.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-search"></i>
                <p>Операции не найдены</p>
            </div>
        `;
        return;
    }
    
    const grouped = {};
    filtered.forEach(tx => {
        const date = tx.date || 'Неизвестно';
        if (!grouped[date]) grouped[date] = [];
        grouped[date].push(tx);
    });
    
    const sortedDates = Object.keys(grouped).sort((a, b) => {
        const [d1, m1, y1] = a.split('.');
        const [d2, m2, y2] = b.split('.');
        return new Date(y2, m2-1, d2) - new Date(y1, m1-1, d1);
    });
    
    container.innerHTML = sortedDates.map(date => {
        const dayTxs = grouped[date];
        let dayIncome = 0;
        let dayExpense = 0;
        
        dayTxs.forEach(tx => {
            if (tx.type === 'income') {
                dayIncome += Number(tx.amount) || 0;
            } else {
                dayExpense += Number(tx.amount) || 0;
            }
        });
        
        return `
            <div class="operations-day">
                <div class="operations-day-header" style="padding: 0.75rem 1.5rem; background-color: #1a1f2e; border-bottom: 1px solid rgba(255,255,255,0.1); display: flex; justify-content: space-between; align-items: center;">
                    <div class="operations-day-date" style="font-size: 1rem; font-weight: 600; color: #fff;">${date}</div>
                    <div class="operations-day-total" style="display: flex; gap: 1rem;">
                        ${dayIncome > 0 ? `<span class="income" style="color: #10b981;">+${formatCurrency(dayIncome)}</span>` : ''}
                        ${dayExpense > 0 ? `<span class="expense" style="color: #ef4444;">-${formatCurrency(dayExpense)}</span>` : ''}
                    </div>
                </div>
                <div class="operations-list-day">
                    ${dayTxs.map(tx => formatTransactionItem(tx)).join('')}
                </div>
            </div>
        `;
    }).join('');
}

// ============================================================================
// EDIT CATEGORY FUNCTIONS
// ============================================================================

function editCategory(txId) {
    let transaction = null;
    
    for (const bank of Object.values(financeData)) {
        const tx = bank.transactions?.find(t => t.id === txId);
        if (tx) {
            transaction = tx;
            break;
        }
    }
    
    if (!transaction) return;
    
    const incomeCategories = [
        'Income', 'Salary', 'Bonus', 'Cashback', 
        'Top-up', 'Refund', 'Transfers'
    ];
    
    const expenseCategories = Object.keys(CATEGORY_COLORS).filter(c => !incomeCategories.includes(c) && c !== 'Other');
    
    const modal = document.createElement('div');
    modal.className = 'modal active';
    modal.innerHTML = `
        <div class="modal-content" style="max-width: 700px;">
            <div class="modal-header">
                <h2><i class="fas fa-tag"></i> Изменить категорию</h2>
                <button class="close-modal" onclick="this.closest('.modal').remove()">&times;</button>
            </div>
            <div class="modal-body">
                <div style="margin-bottom: 20px; padding: 15px; background: var(--bg-secondary); border-radius: 8px;">
                    <div style="display: flex; justify-content: space-between; align-items: center;">
                        <div>
                            <div style="font-weight: 600; color: #fff;">${transaction.description}</div>
                            <div style="font-size: 0.9rem; color: #888; margin-top: 5px;">${transaction.date}</div>
                        </div>
                        <div style="font-weight: 700; color: ${transaction.type === 'income' ? '#10b981' : '#ef4444'};">
                            ${transaction.type === 'income' ? '+' : '-'}${formatCurrency(transaction.amount)}
                        </div>
                    </div>
                </div>
                
                <div style="margin-bottom: 20px;">
                    <h4 style="margin-bottom: 10px; color: #10b981;">💰 Доходы</h4>
                    <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; margin-bottom: 20px;">
                        ${incomeCategories.map(cat => {
                            const color = getCategoryColor(cat);
                            const isSelected = transaction.category === cat;
                            return `
                                <div class="category-option" 
                                     onclick="selectCategory('${txId}', '${cat}')"
                                     style="padding: 10px; background: ${isSelected ? color + '30' : 'var(--bg-secondary)'}; 
                                            border: 2px solid ${isSelected ? color : 'transparent'};
                                            border-radius: 8px; 
                                            cursor: pointer;
                                            transition: all 0.2s;
                                            text-align: center;
                                            font-weight: 500;
                                            color: ${isSelected ? color : 'var(--text-primary)'};"
                                     onmouseover="this.style.background='${color}20'"
                                     onmouseout="this.style.background='${isSelected ? color + '30' : 'var(--bg-secondary)'}'">
                                    ${cat}
                                </div>
                            `;
                        }).join('')}
                    </div>
                    
                    <h4 style="margin-bottom: 10px; color: #ef4444;">💸 Расходы</h4>
                    <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px;">
                        ${expenseCategories.map(cat => {
                            const color = getCategoryColor(cat);
                            const isSelected = transaction.category === cat;
                            return `
                                <div class="category-option" 
                                     onclick="selectCategory('${txId}', '${cat}')"
                                     style="padding: 10px; background: ${isSelected ? color + '30' : 'var(--bg-secondary)'}; 
                                            border: 2px solid ${isSelected ? color : 'transparent'};
                                            border-radius: 8px; 
                                            cursor: pointer;
                                            transition: all 0.2s;
                                            text-align: center;
                                            font-weight: 500;
                                            color: ${isSelected ? color : 'var(--text-primary)'};"
                                     onmouseover="this.style.background='${color}20'"
                                     onmouseout="this.style.background='${isSelected ? color + '30' : 'var(--bg-secondary)'}'">
                                    ${cat}
                                </div>
                            `;
                        }).join('')}
                    </div>
                </div>
                
                <div class="form-actions">
                    <button class="btn btn-secondary" onclick="this.closest('.modal').remove()">
                        Отмена
                    </button>
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
}

function selectCategory(txId, category) {
    for (const bank of Object.values(financeData)) {
        const tx = bank.transactions?.find(t => t.id === txId);
        if (tx) {
            tx.category = category;
            
            if (bank.accounts) {
                for (const account of bank.accounts) {
                    const accTx = account.transactions?.find(t => t.id === txId);
                    if (accTx) {
                        accTx.category = category;
                    }
                }
            }
            
            saveToStorage();
            updateAnalytics();
            showNotification(`Категория изменена на "${category}"`, 'success');
            
            const editCount = parseInt(localStorage.getItem('category_edits') || '0') + 1;
            localStorage.setItem('category_edits', editCount.toString());
            
            document.querySelector('.modal.active')?.remove();
            updateAllMissionsProgress();
            break;
        }
    }
}

// ============================================================================
// TAGS FUNCTIONS
// ============================================================================

function addTagsToTransaction(txId) {
    const modal = document.createElement('div');
    modal.className = 'modal active';
    modal.innerHTML = `
        <div class="modal-content" style="max-width: 500px;">
            <div class="modal-header">
                <h2><i class="fas fa-tags"></i> Добавить теги</h2>
                <button class="close-modal" onclick="this.closest('.modal').remove()">&times;</button>
            </div>
            <div class="modal-body">
                <div class="tags-container" style="margin-bottom: 20px;">
                    ${availableTags.map(tag => {
                        const isSelected = transactionTags[txId]?.includes(tag);
                        return `
                            <span class="tag ${isSelected ? 'selected' : ''}" 
                                  onclick="toggleTag('${txId}', '${tag}')"
                                  style="display: inline-block; padding: 5px 12px; margin: 0 5px 5px 0; 
                                         background: ${isSelected ? '#3b82f6' : '#2d3748'}; 
                                         color: #fff; border-radius: 20px; cursor: pointer;
                                         transition: all 0.2s;">
                                ${tag}
                            </span>
                        `;
                    }).join('')}
                </div>
                <div style="display: flex; gap: 10px;">
                    <input type="text" id="newTagInput" placeholder="Новый тег..." 
                           style="flex: 1; padding: 8px; background: #2d3748; border: 1px solid #4a5568; color: #fff; border-radius: 6px;">
                    <button class="btn btn-primary" onclick="createNewTag('${txId}')">
                        <i class="fas fa-plus"></i> Создать
                    </button>
                </div>
            </div>
        </div>
    `;
    document.body.appendChild(modal);
}

function toggleTag(txId, tag) {
    if (!transactionTags[txId]) {
        transactionTags[txId] = [];
    }
    
    const index = transactionTags[txId].indexOf(tag);
    if (index === -1) {
        transactionTags[txId].push(tag);
    } else {
        transactionTags[txId].splice(index, 1);
    }
    
    const tagElements = document.querySelectorAll('.tag');
    tagElements.forEach(el => {
        if (el.textContent === tag) {
            if (transactionTags[txId].includes(tag)) {
                el.style.background = '#3b82f6';
                el.classList.add('selected');
            } else {
                el.style.background = '#2d3748';
                el.classList.remove('selected');
            }
        }
    });
    
    saveToStorage();
}

function createNewTag(txId) {
    const input = document.getElementById('newTagInput');
    const newTag = input.value.trim();
    
    if (newTag && !availableTags.includes(newTag)) {
        availableTags.push(newTag);
        if (!transactionTags[txId]) {
            transactionTags[txId] = [];
        }
        transactionTags[txId].push(newTag);
        
        document.querySelector('.modal.active').remove();
        addTagsToTransaction(txId);
        
        saveToStorage();
    }
}

// ============================================================================
// MISSIONS SYSTEM
// ============================================================================

let missionsState = {
    availableMissions: [],
    completedMissions: [],
    userLevel: 1,
    userXP: 0,
    totalXPEarned: 0,
    totalFinCoinEarned: 0,
    achievements: [],
    lastMissionUpdate: Date.now()
};

let missionTimers = {};

function initMissions() {
    console.log('🎯 Инициализация миссий...');
    loadMissionsState();
    
    if (missionsState.availableMissions.length === 0) {
        missionsState.availableMissions = getRandomMissions(6);
        console.log('✅ Создано новых миссий:', missionsState.availableMissions.length);
    }
    
    updateAllMissionsProgress();
    updateMissionsUI();
    startMissionTimers();
}

function getRandomMissions(count) {
    const shuffled = [...MISSIONS_DATABASE].sort(() => 0.5 - Math.random());
    return shuffled.slice(0, count).map(m => ({
        ...m,
        progress: 0,
        completed: false,
        rewarded: false,
        isActive: true,
        cooldownEnds: null
    }));
}

function startMissionTimers() {
    console.log('⏰ Запуск таймеров миссий...');
    
    if (missionTimers.interval) {
        clearInterval(missionTimers.interval);
    }
    
    missionTimers.interval = setInterval(() => {
        let needUpdate = false;
        const now = Date.now();
        
        missionsState.availableMissions.forEach(mission => {
            if (mission.cooldownEnds && mission.cooldownEnds > now) {
                needUpdate = true;
            } else if (mission.cooldownEnds && mission.cooldownEnds <= now) {
                console.log(`✨ Миссия "${mission.title}" вышла из кулдауна`);
                mission.isActive = true;
                mission.cooldownEnds = null;
                mission.completed = false;
                mission.rewarded = false;
                mission.progress = 0;
                needUpdate = true;
            }
        });
        
        if (needUpdate) {
            updateMissionsUI();
            saveMissionsState();
        }
    }, 1000);
}

function updateAllMissionsProgress() {
    missionsState.availableMissions.forEach(mission => {
        if (mission.completed || (mission.cooldownEnds && mission.cooldownEnds > Date.now())) {
            return;
        }
        
        switch(mission.type) {
            case 'banks':
                const totalFiles = Object.values(financeData).reduce((sum, bank) => sum + (bank.files?.length || 0), 0);
                mission.progress = Math.min(totalFiles, mission.target);
                if (mission.progress >= mission.target && !mission.completed && mission.isActive) {
                    completeMission(mission.id);
                }
                break;
                
            case 'analytics':
                const analyticsViewed = parseInt(localStorage.getItem('analytics_viewed_count') || '0');
                mission.progress = Math.min(analyticsViewed, mission.target);
                if (mission.progress >= mission.target && !mission.completed && mission.isActive) {
                    completeMission(mission.id);
                }
                break;
                
            case 'goals':
                if (mission.id.includes('complete')) {
                    const completedGoals = goals.filter(g => g.completed).length;
                    mission.progress = Math.min(completedGoals, mission.target);
                } else {
                    mission.progress = Math.min(goals.length, mission.target);
                }
                if (mission.progress >= mission.target && !mission.completed && mission.isActive) {
                    completeMission(mission.id);
                }
                break;
                
            case 'transactions':
                const totalTransactions = Object.values(financeData).reduce((sum, bank) => sum + (bank.transactions?.length || 0), 0);
                mission.progress = Math.min(totalTransactions, mission.target);
                if (mission.progress >= mission.target && !mission.completed && mission.isActive) {
                    completeMission(mission.id);
                }
                break;
                
            case 'income':
                const totalIncome = Object.values(financeData).reduce((sum, bank) => {
                    return sum + (bank.transactions?.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0) || 0);
                }, 0);
                mission.progress = Math.min(totalIncome, mission.target);
                if (mission.progress >= mission.target && !mission.completed && mission.isActive) {
                    completeMission(mission.id);
                }
                break;
                
            case 'edit':
                const edits = parseInt(localStorage.getItem('category_edits') || '0');
                mission.progress = Math.min(edits, mission.target);
                if (mission.progress >= mission.target && !mission.completed && mission.isActive) {
                    completeMission(mission.id);
                }
                break;
                
            case 'ai':
                const aiQuestions = parseInt(localStorage.getItem('ai_questions_count') || '0');
                mission.progress = Math.min(aiQuestions, mission.target);
                if (mission.progress >= mission.target && !mission.completed && mission.isActive) {
                    completeMission(mission.id);
                }
                break;
                
            case 'categories':
                const usedCategories = new Set();
                Object.values(financeData).forEach(bank => {
                    bank.transactions?.forEach(tx => {
                        if (tx.category) usedCategories.add(tx.category);
                    });
                });
                mission.progress = Math.min(usedCategories.size, mission.target);
                if (mission.progress >= mission.target && !mission.completed && mission.isActive) {
                    completeMission(mission.id);
                }
                break;
                
            case 'time':
                const lastVisit = localStorage.getItem('last_visit_date');
                const today = new Date().toDateString();
                if (lastVisit !== today) {
                    const streak = parseInt(localStorage.getItem('visit_streak') || '0') + 1;
                    localStorage.setItem('visit_streak', streak.toString());
                    localStorage.setItem('last_visit_date', today);
                }
                const streak = parseInt(localStorage.getItem('visit_streak') || '0');
                mission.progress = Math.min(streak, mission.target);
                if (mission.progress >= mission.target && !mission.completed && mission.isActive) {
                    completeMission(mission.id);
                }
                break;
                
            case 'savings':
                const balance = Object.values(financeData).reduce((sum, bank) => sum + (bank.accounts?.[0]?.balance || 0), 0);
                mission.progress = Math.min(balance, mission.target);
                if (mission.progress >= mission.target && !mission.completed && mission.isActive) {
                    completeMission(mission.id);
                }
                break;
                
            case 'special':
                if (mission.id === 'special_missions') {
                    mission.progress = Math.min(missionsState.completedMissions.length, mission.target);
                } else if (mission.id.includes('shop')) {
                    const shopPurchases = parseInt(localStorage.getItem('shop_purchases') || '0');
                    mission.progress = Math.min(shopPurchases, mission.target);
                }
                if (mission.progress >= mission.target && !mission.completed && mission.isActive) {
                    completeMission(mission.id);
                }
                break;
        }
    });
    
    saveMissionsState();
}

function completeMission(missionId) {
    const mission = missionsState.availableMissions.find(m => m.id === missionId);
    if (!mission || mission.completed) return;
    
    console.log(`✅ Миссия выполнена: ${mission.title}`);
    
    const COOLDOWN_TIME = 6 * 60 * 60 * 1000;
    
    mission.completed = true;
    mission.completedAt = Date.now();
    
    if (!missionsState.completedMissions.includes(missionId)) {
        missionsState.completedMissions.push(missionId);
    }
    
    claimMissionReward(missionId);
    
    mission.cooldownEnds = Date.now() + COOLDOWN_TIME;
    mission.isActive = false;
    
    console.log(`⏰ Миссия в кулдауне до ${new Date(mission.cooldownEnds).toLocaleString()}`);
    
    addNewMission();
    
    saveMissionsState();
    updateMissionsUI();
}

function addNewMission() {
    const availableIds = missionsState.availableMissions.map(m => m.id);
    const completedIds = missionsState.completedMissions;
    const usedIds = [...availableIds, ...completedIds];
    
    const newMissions = MISSIONS_DATABASE.filter(m => !usedIds.includes(m.id));
    
    if (newMissions.length > 0) {
        const randomIndex = Math.floor(Math.random() * newMissions.length);
        const newMission = {
            ...newMissions[randomIndex],
            progress: 0,
            completed: false,
            rewarded: false,
            isActive: true,
            cooldownEnds: null
        };
        
        missionsState.availableMissions.push(newMission);
        console.log('✨ Добавлена новая миссия:', newMission.title);
    } else {
        console.log('🔄 Все миссии выполнены, начинаем заново!');
        missionsState.availableMissions = getRandomMissions(6);
    }
}

function claimMissionReward(missionId) {
    const mission = missionsState.availableMissions.find(m => m.id === missionId);
    if (!mission || !mission.completed || mission.rewarded) return;
    
    const xpBooster = activeBoosters.find(b => (b.id === 'booster_xp2' || b.id === 'booster_xp3') && b.expires > Date.now());
    const coinBooster = activeBoosters.find(b => b.id === 'booster_coin2' && b.expires > Date.now());
    
    let xpReward = mission.rewardXP;
    let coinReward = mission.rewardFinCoin;
    
    if (xpBooster) {
        xpReward *= (xpBooster.id === 'booster_xp3' ? 3 : 2);
    }
    if (coinBooster) {
        coinReward *= 2;
    }
    
    missionsState.userXP += xpReward;
    missionsState.totalXPEarned += xpReward;
    fincoinBalance += coinReward;
    missionsState.totalFinCoinEarned += coinReward;
    
    mission.rewarded = true;
    
    checkLevelUp();
    checkAchievements();
    
    saveMissionsState();
    updateFincoinDisplay();
    
    showMissionComplete(mission, xpReward, coinReward);
}

function checkLevelUp() {
    const levels = [100, 250, 500, 1000, 2000, 3500, 5000, 7500, 10000];
    let newLevel = 1;
    
    for (let i = 0; i < levels.length; i++) {
        if (missionsState.userXP >= levels[i]) newLevel = i + 2;
    }
    
    if (newLevel > missionsState.userLevel) {
        missionsState.userLevel = newLevel;
        const bonusFinCoin = 50 * newLevel;
        fincoinBalance += bonusFinCoin;
        missionsState.totalFinCoinEarned += bonusFinCoin;
        
        showLevelUp(newLevel, bonusFinCoin);
        saveMissionsState();
        updateFincoinDisplay();
    }
}

function checkAchievements() {
    const achievements = [];
    
    if (missionsState.completedMissions.length >= 5 && !missionsState.achievements.includes('5_missions')) {
        missionsState.achievements.push('5_missions');
        achievements.push({
            name: 'Начинающий сталкер',
            desc: 'Выполнено 5 миссий',
            icon: 'fas fa-star'
        });
    }
    
    if (missionsState.completedMissions.length >= 10 && !missionsState.achievements.includes('10_missions')) {
        missionsState.achievements.push('10_missions');
        achievements.push({
            name: 'Опытный игрок',
            desc: 'Выполнено 10 миссий',
            icon: 'fas fa-medal'
        });
    }
    
    if (missionsState.completedMissions.length >= 20 && !missionsState.achievements.includes('20_missions')) {
        missionsState.achievements.push('20_missions');
        achievements.push({
            name: 'Мастер миссий',
            desc: 'Выполнено 20 миссий',
            icon: 'fas fa-trophy'
        });
    }
    
    if (fincoinBalance >= 100 && !missionsState.achievements.includes('100_coin')) {
        missionsState.achievements.push('100_coin');
        achievements.push({
            name: 'Коллекционер',
            desc: 'Накоплено 100 FinCoin',
            icon: 'fas fa-gem'
        });
    }
    
    if (fincoinBalance >= 500 && !missionsState.achievements.includes('500_coin')) {
        missionsState.achievements.push('500_coin');
        achievements.push({
            name: 'Финансист',
            desc: 'Накоплено 500 FinCoin',
            icon: 'fas fa-crown'
        });
    }
    
    if (fincoinBalance >= 1000 && !missionsState.achievements.includes('1000_coin')) {
        missionsState.achievements.push('1000_coin');
        achievements.push({
            name: 'Миллионер',
            desc: 'Накоплено 1000 FinCoin',
            icon: 'fas fa-crown'
        });
    }
    
    if (achievements.length > 0) {
        achievements.forEach(ach => {
            showNotification(`🏆 Достижение разблокировано: ${ach.name}`, 'success');
        });
        renderAchievements();
        saveMissionsState();
    }
}

function showMissionComplete(mission, xpReward, coinReward) {
    const modal = document.getElementById('missionCompleteModal');
    if (!modal) return;
    
    document.getElementById('completedMissionName').textContent = mission.title;
    document.getElementById('completedMissionXP').textContent = `+${xpReward} XP`;
    document.getElementById('completedMissionFinCoin').textContent = `+${coinReward} FinCoin`;
    modal.classList.add('active');
    
    setTimeout(() => modal.classList.remove('active'), 3000);
}

function showLevelUp(level, bonus) {
    const modal = document.getElementById('levelUpModal');
    if (!modal) return;
    
    const levelNames = ['Новичок', 'Контролёр', 'Инвестор', 'Стратег', 'Эксперт', 'Мастер', 'Гуру', 'Легенда', 'Миллионер', 'Банкир'];
    document.getElementById('newLevelName').textContent = levelNames[Math.min(level - 1, 9)];
    document.getElementById('levelUpBonus').textContent = `+${bonus} FinCoin`;
    modal.classList.add('active');
    
    setTimeout(() => modal.classList.remove('active'), 4000);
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

function updateMissionsUI() {
    renderHomeMissions();
    renderMissionsPage();
    updateLevelUI();
}

function renderHomeMissions() {
    const container = document.getElementById('missionsHomeContainer');
    if (!container) return;
    
    const active = missionsState.availableMissions.filter(m => m.isActive && !m.completed).slice(0, 3);
    
    if (active.length === 0) {
        const cooldownMissions = missionsState.availableMissions.filter(m => !m.isActive && !m.completed && m.cooldownEnds && m.cooldownEnds > Date.now());
        
        if (cooldownMissions.length > 0) {
            const cooldownMission = cooldownMissions[0];
            const cooldownTime = formatCooldown(cooldownMission.cooldownEnds);
            
            container.innerHTML = `
                <div class="mission-card-compact cooldown" style="background: #1e2436; border-radius: 8px; padding: 15px; opacity: 0.6;">
                    <div class="compact-header" style="display: flex; justify-content: space-between; margin-bottom: 10px;">
                        <div style="display: flex; align-items: center; gap: 8px;">
                            <i class="${cooldownMission.icon}" style="color: #888;"></i>
                            <h4 style="color: #888; margin: 0;">${cooldownMission.title}</h4>
                        </div>
                    </div>
                    <p style="color: #666; margin: 0 0 10px 0;">Миссия в кулдауне</p>
                    <div class="cooldown-timer compact" style="color: #ff6b6b; display: flex; align-items: center; gap: 8px; justify-content: center;">
                        <i class="fas fa-hourglass-half"></i> ${cooldownTime}
                    </div>
                </div>
            `;
        } else {
            container.innerHTML = `
                <div class="empty-state" style="text-align: center; padding: 20px;">
                    <i class="fas fa-hourglass-half" style="font-size: 36px; color: #888; margin-bottom: 10px;"></i>
                    <p style="color: #888;">Все миссии в кулдауне! Новые появятся через 6 часов</p>
                </div>
            `;
        }
        return;
    }
    
    container.innerHTML = active.map(m => {
        const progress = (m.progress / m.target) * 100;
        return `
            <div class="mission-card-compact" style="background: #1e2436; border-radius: 8px; padding: 15px; margin-bottom: 10px;">
                <div class="compact-header" style="display: flex; justify-content: space-between; margin-bottom: 10px;">
                    <div style="display: flex; align-items: center; gap: 8px;">
                        <i class="${m.icon}" style="color: #3b82f6;"></i>
                        <h4 style="color: #fff; margin: 0;">${m.title}</h4>
                    </div>
                    <div class="compact-reward" style="color: #10b981;">
                        <i class="fas fa-star"></i> ${m.rewardXP}
                        <i class="fas fa-gem"></i> ${m.rewardFinCoin}
                    </div>
                </div>
                <p style="color: #888; margin: 0 0 10px 0;">${m.description}</p>
                <div class="compact-progress" style="display: flex; align-items: center; gap: 10px;">
                    <div class="progress-bar" style="flex: 1; height: 6px; background: #2d3748; border-radius: 3px;">
                        <div class="progress-fill" style="width: ${progress}%; height: 100%; background: #3b82f6; border-radius: 3px;"></div>
                    </div>
                    <span style="color: #888;">${m.progress}/${m.target}</span>
                </div>
            </div>
        `;
    }).join('');
}

function renderMissionsPage() {
    const container = document.getElementById('missionsContainer');
    if (!container) return;
    
    let filteredMissions = missionsState.availableMissions;
    
    if (currentMissionFilter === 'active') {
        filteredMissions = filteredMissions.filter(m => m.isActive && !m.completed);
    } else if (currentMissionFilter === 'completed') {
        filteredMissions = filteredMissions.filter(m => m.completed);
    } else if (currentMissionFilter === 'cooldown') {
        filteredMissions = filteredMissions.filter(m => !m.isActive && !m.completed && m.cooldownEnds && m.cooldownEnds > Date.now());
    }
    
    if (filteredMissions.length === 0) {
        container.innerHTML = `
            <div class="empty-state" style="text-align: center; padding: 60px;">
                <i class="fas fa-hourglass-half" style="font-size: 48px; color: #888; margin-bottom: 20px;"></i>
                <p style="color: #888;">Нет миссий в этом разделе</p>
            </div>
        `;
        return;
    }
    
    container.innerHTML = filteredMissions.map(m => {
        const progress = (m.progress / m.target) * 100;
        const cooldown = m.cooldownEnds ? formatCooldown(m.cooldownEnds) : null;
        
        let statusText = 'В процессе';
        let statusColor = '#888';
        
        if (m.completed) {
            statusText = 'Выполнена ✓';
            statusColor = '#10b981';
        } else if (!m.isActive && cooldown) {
            statusText = 'В кулдауне';
            statusColor = '#ff6b6b';
        } else if (m.progress >= m.target) {
            statusText = 'Готова к получению';
            statusColor = '#3b82f6';
        }
        
        const opacity = !m.isActive && !m.completed ? 0.6 : 1;
        
        return `
            <div class="mission-item ${m.completed ? 'completed' : ''}" style="background: #1e2436; border-radius: 12px; padding: 20px; margin-bottom: 15px; opacity: ${opacity};">
                <div class="mission-header" style="display: flex; justify-content: space-between; margin-bottom: 15px;">
                    <div style="display: flex; align-items: center; gap: 10px;">
                        <i class="${m.icon}" style="color: #3b82f6; font-size: 1.5rem;"></i>
                        <h3 style="color: #fff; margin: 0;">${m.title}</h3>
                    </div>
                    <div class="mission-reward" style="color: #10b981;">
                        <i class="fas fa-star"></i> ${m.rewardXP}
                        <i class="fas fa-gem"></i> ${m.rewardFinCoin}
                    </div>
                </div>
                
                <p style="color: #888; margin: 0 0 15px 0;">${m.description}</p>
                
                <div style="display: flex; gap: 15px; margin-bottom: 15px;">
                    <span style="background: #2d3748; color: #888; padding: 4px 12px; border-radius: 20px; font-size: 12px;">${getTypeName(m.type)}</span>
                    <span style="background: #2d3748; color: #888; padding: 4px 12px; border-radius: 20px; font-size: 12px;">${m.difficulty}</span>
                </div>
                
                <div style="margin-bottom: 15px; color: #666; font-style: italic;">
                    <i class="fas fa-quote-left"></i> ${m.flavor}
                </div>
                
                <div style="margin-bottom: 15px;">
                    <div style="display: flex; align-items: center; gap: 10px;">
                        <div class="progress-bar" style="flex: 1; height: 8px; background: #2d3748; border-radius: 4px;">
                            <div class="progress-fill" style="width: ${progress}%; height: 100%; background: #3b82f6; border-radius: 4px;"></div>
                        </div>
                        <span style="color: #888;">${m.progress}/${m.target}</span>
                    </div>
                </div>
                
                <div style="display: flex; align-items: center; gap: 15px;">
                    <span style="color: ${statusColor};">${statusText}</span>
                    ${!m.isActive && !m.completed && cooldown ? `
                        <div class="cooldown-timer" style="color: #ff6b6b; display: flex; align-items: center; gap: 8px; background: rgba(255,107,107,0.1); padding: 8px 12px; border-radius: 20px;">
                            <i class="fas fa-hourglass-half"></i> ${cooldown}
                        </div>
                    ` : ''}
                </div>
            </div>
        `;
    }).join('');
    
    const completedCount = document.getElementById('completedMissionsCount');
    const totalXPEarned = document.getElementById('totalXPEarned');
    const totalFinCoinEarned = document.getElementById('totalFinCoinEarned');
    
    if (completedCount) completedCount.textContent = missionsState.completedMissions.length;
    if (totalXPEarned) totalXPEarned.textContent = missionsState.totalXPEarned;
    if (totalFinCoinEarned) totalFinCoinEarned.textContent = missionsState.totalFinCoinEarned;
}

function getTypeName(type) {
    const types = { 
        banks: '🏦 Банки', 
        analytics: '📊 Аналитика', 
        goals: '🎯 Цели', 
        ai: '🤖 ИИ',
        categories: '🏷️ Категории',
        income: '💰 Доходы',
        expense: '💸 Расходы',
        savings: '🐷 Накопления',
        transactions: '📝 Транзакции',
        time: '⏰ Время',
        edit: '✏️ Редактирование',
        special: '✨ Особые'
    };
    return types[type] || type;
}

function updateLevelUI() {
    const levelNames = ['Новичок', 'Контролёр', 'Инвестор', 'Стратег', 'Эксперт', 'Мастер', 'Гуру', 'Легенда', 'Миллионер', 'Банкир'];
    const levelName = levelNames[Math.min(missionsState.userLevel - 1, 9)];
    
    const nextLevelXP = missionsState.userLevel < 5 ? [100, 250, 500, 1000][missionsState.userLevel - 1] : missionsState.userXP + 500;
    const progress = (missionsState.userXP / nextLevelXP) * 100;
    
    const userLevelDisplay = document.getElementById('userLevelDisplay');
    const homeLevelName = document.getElementById('homeLevelName');
    const homeLevelXP = document.getElementById('homeLevelXP');
    const homeLevelProgress = document.getElementById('homeLevelProgress');
    const missionsLevelName = document.getElementById('missionsLevelName');
    const missionsLevelXP = document.getElementById('missionsLevelXP');
    const missionsLevelProgress = document.getElementById('missionsLevelProgress');
    const profileLevelDisplay = document.getElementById('profileLevelDisplay');
    const profileLevel = document.getElementById('profileLevel');
    const profileXPDisplay = document.getElementById('profileXPDisplay');
    const profileFincoin = document.getElementById('profileFincoin');
    const missionsCompleted = document.getElementById('missionsCompleted');
    
    if (userLevelDisplay) userLevelDisplay.textContent = levelName;
    if (homeLevelName) homeLevelName.textContent = levelName;
    if (homeLevelXP) homeLevelXP.textContent = `${missionsState.userXP}/${nextLevelXP} XP`;
    if (homeLevelProgress) homeLevelProgress.style.width = Math.min(progress, 100) + '%';
    if (missionsLevelName) missionsLevelName.textContent = levelName;
    if (missionsLevelXP) missionsLevelXP.textContent = `${missionsState.userXP}/${nextLevelXP} XP`;
    if (missionsLevelProgress) missionsLevelProgress.style.width = Math.min(progress, 100) + '%';
    if (profileLevelDisplay) profileLevelDisplay.textContent = `Уровень: ${levelName}`;
    if (profileLevel) profileLevel.textContent = missionsState.userLevel;
    if (profileXPDisplay) profileXPDisplay.textContent = `Опыт: ${missionsState.userXP} XP`;
    if (profileFincoin) profileFincoin.textContent = fincoinBalance;
    if (missionsCompleted) missionsCompleted.textContent = missionsState.completedMissions.length;
}

function renderAchievements() {
    const container = document.getElementById('achievementsContainer');
    if (!container) return;
    
    if (!missionsState.achievements || missionsState.achievements.length === 0) {
        container.innerHTML = `
            <div class="empty-state" style="text-align: center; padding: 40px;">
                <i class="fas fa-trophy" style="font-size: 48px; color: #888; margin-bottom: 10px;"></i>
                <p style="color: #888;">Выполняйте миссии, чтобы получить достижения</p>
            </div>
        `;
        return;
    }
    
    const achievements = missionsState.achievements.map(id => {
        if (id === '5_missions') return { name: 'Начинающий сталкер', desc: 'Выполнено 5 миссий', icon: 'fas fa-star' };
        if (id === '10_missions') return { name: 'Опытный игрок', desc: 'Выполнено 10 миссий', icon: 'fas fa-medal' };
        if (id === '20_missions') return { name: 'Мастер миссий', desc: 'Выполнено 20 миссий', icon: 'fas fa-trophy' };
        if (id === '100_coin') return { name: 'Коллекционер', desc: 'Накоплено 100 FinCoin', icon: 'fas fa-gem' };
        if (id === '500_coin') return { name: 'Финансист', desc: 'Накоплено 500 FinCoin', icon: 'fas fa-crown' };
        if (id === '1000_coin') return { name: 'Миллионер', desc: 'Накоплено 1000 FinCoin', icon: 'fas fa-crown' };
        return null;
    }).filter(a => a);
    
    container.innerHTML = achievements.map(ach => `
        <div class="achievement-badge" style="background: #1e2436; border-radius: 8px; padding: 15px; text-align: center;">
            <i class="${ach.icon}" style="font-size: 24px; color: #f59e0b; margin-bottom: 5px;"></i>
            <div style="color: #fff; font-weight: 600; margin-bottom: 5px;">${ach.name}</div>
            <div style="color: #888; font-size: 12px;">${ach.desc}</div>
        </div>
    `).join('');
}

// ============================================================================
// SHOP FUNCTIONS - ИСПРАВЛЕННЫЕ С ПРИНУДИТЕЛЬНЫМИ СТИЛЯМИ
// ============================================================================

function initShop() {
    loadPurchasedItems();
    renderShopItems();
    loadAppliedTheme();
    loadAppliedIcon();
    loadAppliedPet();
    loadAppliedEmote();
    renderPurchasedThemes();
    renderMyItems();
}

function loadPurchasedItems() {
    const saved = localStorage.getItem('finapp_purchased_items');
    if (saved) {
        try {
            purchasedItems = JSON.parse(saved);
        } catch (e) {
            console.warn('Ошибка загрузки покупок:', e);
        }
    }
    
    const savedBoosters = localStorage.getItem('finapp_boosters');
    if (savedBoosters) {
        try {
            activeBoosters = JSON.parse(savedBoosters).filter(b => b.expires > Date.now());
        } catch (e) {
            console.warn('Ошибка загрузки бустеров:', e);
        }
    }
}

function savePurchasedItems() {
    localStorage.setItem('finapp_purchased_items', JSON.stringify(purchasedItems));
    localStorage.setItem('finapp_boosters', JSON.stringify(activeBoosters));
}

function renderShopItems(category = 'all') {
    const container = document.getElementById('shopItemsGrid');
    if (!container) {
        console.error('❌ Контейнер shopItemsGrid не найден!');
        return;
    }
    
    let filtered = category === 'all' ? SHOP_ITEMS : SHOP_ITEMS.filter(i => i.category === category);
    
    const searchQuery = document.getElementById('shopSearchInput')?.value.toLowerCase() || '';
    if (searchQuery) {
        filtered = filtered.filter(item => 
            item.name.toLowerCase().includes(searchQuery) || 
            item.description.toLowerCase().includes(searchQuery)
        );
    }
    
    const sortValue = document.getElementById('shopSortSelect')?.value || 'default';
    if (sortValue === 'price-asc') {
        filtered.sort((a, b) => a.price - b.price);
    } else if (sortValue === 'price-desc') {
        filtered.sort((a, b) => b.price - a.price);
    } else if (sortValue === 'rarity') {
        const rarityOrder = { legendary: 4, epic: 3, rare: 2, common: 1 };
        filtered.sort((a, b) => (rarityOrder[b.rarity] || 0) - (rarityOrder[a.rarity] || 0));
    }
    
    const shopBalance = document.getElementById('shopBalance');
    if (shopBalance) shopBalance.textContent = fincoinBalance;
    
    const totalItemsSpan = document.getElementById('shopTotalItems');
    if (totalItemsSpan) totalItemsSpan.textContent = filtered.length;
    
    if (filtered.length === 0) {
        container.innerHTML = `
            <div class="empty-state" style="text-align: center; padding: 60px;">
                <i class="fas fa-search" style="font-size: 48px; color: #888; margin-bottom: 20px;"></i>
                <p style="color: #888;">Товары не найдены</p>
            </div>
        `;
        return;
    }
    
    container.innerHTML = filtered.map(item => {
        const isPurchased = purchasedItems.includes(item.id);
        const isActiveTheme = item.themeClass && currentActiveTheme === item.themeClass;
        const rarityClass = `rarity-${item.rarity}`;
        const isSpecial = item.category === 'special';
        const hasDiscount = item.originalPrice;
        const discountPercent = item.discount;
        
        return `
            <div class="shop-item-card ${isPurchased ? 'purchased' : ''} ${isActiveTheme ? 'active-theme' : ''} ${isSpecial ? 'special-offer' : ''}" 
                 data-item-id="${item.id}">
                ${item.preview ? 
                    `<div class="shop-item-theme" style="height: 100px; border-radius: 16px; margin-bottom: 1rem; background: ${item.preview}; background-size: cover;"></div>` : 
                    `<div class="shop-item-icon" style="font-size: 48px; text-align: center; margin-bottom: 15px;">
                        <i class="${item.icon}" style="color: ${item.category === 'themes' ? '#8b5cf6' : item.category === 'icons' ? '#3b82f6' : item.category === 'boosters' ? '#f59e0b' : '#10b981'}"></i>
                    </div>`
                }
                <div class="shop-item-name" style="font-weight: 700; font-size: 1.1rem; text-align: center; color: #fff; margin-bottom: 8px;">${item.name}</div>
                <div class="shop-item-description" style="font-size: 0.8rem; text-align: center; color: #888; margin-bottom: 12px;">${item.description}${item.bgEffect ? `<br><span style="font-size: 0.7rem; color: #8b5cf6;">✨ ${item.bgEffect}</span>` : ''}</div>
                <div class="shop-item-price" style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; flex-wrap: wrap; gap: 8px;">
                    <div class="price-amount" style="display: flex; align-items: center; gap: 8px;">
                        ${hasDiscount ? `<span class="price-old" style="text-decoration: line-through; color: #ef4444; font-size: 0.8rem;">${item.originalPrice} 💎</span>` : ''}
                        <span style="font-size: 1.2rem; font-weight: 700; color: #fbbf24;"><i class="fas fa-gem"></i> ${item.price}</span>
                        ${hasDiscount ? `<span class="price-discount" style="background: #ef4444; color: #fff; padding: 2px 6px; border-radius: 12px; font-size: 0.7rem;">-${discountPercent}%</span>` : ''}
                    </div>
                    <span class="shop-item-rarity ${rarityClass}" style="font-size: 0.7rem; padding: 2px 8px; border-radius: 20px; background: ${item.rarity === 'legendary' ? '#fbbf24' : item.rarity === 'epic' ? '#a855f7' : item.rarity === 'rare' ? '#3b82f6' : '#6b7280'}; color: #fff;">
                        ${item.rarity === 'legendary' ? '⚜️ Легендарный' : item.rarity === 'epic' ? '✨ Эпический' : item.rarity === 'rare' ? '⭐ Редкий' : '📦 Обычный'}
                    </span>
                </div>
                <button class="buy-btn" data-item-id="${item.id}" data-item-name="${item.name}" data-item-price="${item.price}" ${isPurchased ? 'disabled' : ''} style="width: 100%; margin-top: 15px; margin-bottom: 10px; padding: 12px 16px; border: none; border-radius: 12px; font-weight: 700; cursor: pointer; background: linear-gradient(135deg, #4da3ff, #7b61ff); color: white; font-size: 14px; display: flex; align-items: center; justify-content: center; gap: 8px;">
                    <i class="fas ${isPurchased ? 'fa-check' : 'fa-shopping-cart'}"></i> 
                    ${isPurchased ? 'Куплено' : `Купить за ${item.price} 💎`}
                </button>
                ${isPurchased && !isActiveTheme && item.category === 'themes' ? `
                    <button class="activate-btn" data-item-id="${item.id}" style="width: 100%; margin-top: 8px; padding: 10px 16px; border: none; border-radius: 12px; font-weight: 600; cursor: pointer; background: linear-gradient(135deg, #10b981, #059669); color: white;">
                        🎯 Активировать
                    </button>
                ` : ''}
            </div>
        `;
    }).join('');
    
    attachBuyButtonHandlers();
    attachActivateButtonHandlers();
    
    const cards = container.querySelectorAll('.shop-item-card');
    cards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        setTimeout(() => {
            card.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, index * 50);
    });
    
    console.log('✅ Магазин отрисован, кнопок:', document.querySelectorAll('.buy-btn').length);
}

function attachBuyButtonHandlers() {
    const buyButtons = document.querySelectorAll('.buy-btn');
    buyButtons.forEach(button => {
        button.removeEventListener('click', handleBuyClick);
        button.addEventListener('click', handleBuyClick);
    });
}

function handleBuyClick(event) {
    event.stopPropagation();
    const button = event.currentTarget;
    const itemId = button.getAttribute('data-item-id');
    const itemName = button.getAttribute('data-item-name');
    const itemPrice = parseInt(button.getAttribute('data-item-price'));
    
    buyShopItem(itemId, itemName, itemPrice);
}

function buyShopItem(itemId, itemName, itemPrice) {
    if (purchasedItems.includes(itemId)) {
        showNotification('Этот предмет уже куплен!', 'warning');
        return false;
    }
    
    if (fincoinBalance < itemPrice) {
        showNotification(`❌ Недостаточно FinCoin! Нужно ${itemPrice} 💎`, 'error');
        return false;
    }
    
    fincoinBalance -= itemPrice;
    updateFincoinDisplay();
    
    purchasedItems.push(itemId);
    savePurchasedItems();
    
    const purchaseHistory = JSON.parse(localStorage.getItem('finapp_purchase_history') || '[]');
    purchaseHistory.push({
        id: itemId,
        name: itemName,
        price: itemPrice,
        date: new Date().toISOString()
    });
    localStorage.setItem('finapp_purchase_history', JSON.stringify(purchaseHistory));
    
    const shopPurchases = parseInt(localStorage.getItem('shop_purchases') || '0') + 1;
    localStorage.setItem('shop_purchases', shopPurchases);
    
    showNotification(`✅ Вы купили: ${itemName} за ${itemPrice} FinCoin!`, 'success');
    
    updateShopButtonState(itemId);
    
    renderShopItems(document.querySelector('.shop-cat-btn.active')?.dataset.cat || 'all');
    renderMyItems();
    renderPurchasedThemes();
    updateAllMissionsProgress();
    
    if (itemId === 'fun_pet_dragon') {
        setTimeout(() => {
            if (confirm('🐉 Вы купили питомца-дракона! Активировать его сейчас?')) {
                activateShopItem(itemId);
            }
        }, 500);
    }
    
    return true;
}

function updateShopButtonState(itemId) {
    const button = document.querySelector(`.buy-btn[data-item-id="${itemId}"]`);
    if (button) {
        button.textContent = '✅ Куплено';
        button.disabled = true;
        button.style.background = '#2d3748';
        button.style.cursor = 'default';
        button.style.opacity = '0.6';
        
        const card = button.closest('.shop-item-card');
        if (card && !card.querySelector('.activate-btn')) {
            const item = SHOP_ITEMS.find(i => i.id === itemId);
            if (item && item.category === 'themes') {
                const activateBtn = document.createElement('button');
                activateBtn.textContent = '🎯 Активировать';
                activateBtn.className = 'activate-btn';
                activateBtn.setAttribute('data-item-id', itemId);
                activateBtn.style.cssText = `
                    width: 100%;
                    margin-top: 8px;
                    padding: 10px;
                    border: none;
                    border-radius: 8px;
                    font-weight: 600;
                    cursor: pointer;
                    background: linear-gradient(135deg, #10b981, #059669);
                    color: #fff;
                `;
                activateBtn.onclick = (e) => {
                    e.stopPropagation();
                    activateShopItem(itemId);
                };
                card.appendChild(activateBtn);
            }
        }
    }
}

function attachActivateButtonHandlers() {
    const activateButtons = document.querySelectorAll('.activate-btn');
    activateButtons.forEach(button => {
        button.removeEventListener('click', handleActivateClick);
        button.addEventListener('click', handleActivateClick);
    });
}

function handleActivateClick(event) {
    event.stopPropagation();
    const button = event.currentTarget;
    const itemId = button.getAttribute('data-item-id');
    if (itemId) {
        activateShopItem(itemId);
    }
}

function filterShopItems(category) {
    renderShopItems(category);
}

function applyThemeFromShop(themeClass, itemId) {
    if (!purchasedItems.includes(itemId)) {
        showNotification('Сначала купите эту тему!', 'warning');
        return;
    }
    
    applyTheme(themeClass);
    renderShopItems(document.querySelector('.shop-cat-btn.active')?.dataset.cat || 'all');
    renderPurchasedThemes();
    renderMyItems();
}

function renderPurchasedThemes() {
    const container = document.getElementById('purchasedThemesGrid');
    if (!container) return;
    
    const purchasedThemes = SHOP_ITEMS.filter(item => item.category === 'themes' && purchasedItems.includes(item.id));
    
    if (purchasedThemes.length === 0) {
        container.innerHTML = `
            <div class="empty-state small" style="padding: 20px; text-align: center;">
                <i class="fas fa-palette" style="font-size: 24px; color: #888; margin-bottom: 8px;"></i>
                <p style="color: #888; font-size: 0.9rem;">Купите тему в магазине</p>
            </div>
        `;
        return;
    }
    
    container.innerHTML = purchasedThemes.map(theme => {
        const isActive = currentActiveTheme === theme.themeClass;
        return `
            <div class="theme-badge ${isActive ? 'active-theme' : ''}" 
                 onclick="applyThemeFromShop('${theme.themeClass}', '${theme.id}')" 
                 style="background: var(--bg-card); backdrop-filter: blur(12px); border-radius: 12px; padding: 12px; text-align: center; cursor: pointer; transition: all 0.3s ease; border: 1px solid ${isActive ? 'var(--primary)' : 'rgba(77, 163, 255, 0.2)'}; position: relative;">
                <div class="theme-preview" style="height: 50px; border-radius: 8px; margin-bottom: 8px; ${theme.preview}"></div>
                <div class="theme-name" style="font-weight: 600; color: var(--text-primary); font-size: 0.85rem;">${theme.name}</div>
                <div class="theme-status" style="font-size: 0.7rem; color: var(--text-secondary); margin-top: 4px;">${isActive ? '✓ Активна' : 'Нажмите для применения'}</div>
                ${isActive ? '<div style="position: absolute; top: 5px; right: 8px; color: var(--success); font-size: 12px;">✓</div>' : ''}
            </div>
        `;
    }).join('');
}

// ============================================================================
// GOALS FUNCTIONS
// ============================================================================

function addGoal() {
    const name = document.getElementById('goalName').value;
    const amount = parseInt(document.getElementById('goalAmount').value);
    
    if (!name || !amount) {
        showNotification('Заполните все поля', 'error');
        return;
    }
    
    goals.push({
        id: Date.now(),
        name,
        targetAmount: amount,
        currentAmount: 0,
        createdAt: new Date().toISOString(),
        completed: false
    });
    
    renderGoals();
    updateGoalsOverview();
    closeAllModals();
    document.getElementById('goalForm').reset();
    
    saveToStorage();
    showNotification('Цель добавлена!', 'success');
    updateAllMissionsProgress();
}

function renderGoals() {
    const container = document.getElementById('goalsContainer');
    if (!container) return;
    
    const active = goals.filter(g => !g.completed);
    
    if (active.length === 0) {
        container.innerHTML = '<div class="empty-state" style="text-align: center; padding: 40px;"><i class="fas fa-bullseye" style="font-size: 48px; color: #888; margin-bottom: 10px;"></i><p style="color: #888;">У вас пока нет целей</p></div>';
        return;
    }
    
    container.innerHTML = active.map(goal => {
        const progress = Math.min((goal.currentAmount / goal.targetAmount) * 100, 100);
        return `
            <div class="card goal-card" data-goal-id="${goal.id}" style="background: #1e2436; border-radius: 12px; padding: 20px; margin-bottom: 15px;">
                <div style="display: flex; justify-content: space-between; margin-bottom: 15px;">
                    <h3 style="color: #fff; margin: 0;">${goal.name}</h3>
                    <div style="color: #10b981; font-weight: 600;">${goal.targetAmount.toLocaleString()} ₸</div>
                </div>
                <div style="display: flex; justify-content: space-between; margin-bottom: 10px;">
                    <span style="color: #888;">Накоплено</span>
                    <span style="color: #fff;">${goal.currentAmount.toLocaleString()} ₸</span>
                </div>
                <div style="margin-bottom: 15px;">
                    <div style="display: flex; align-items: center; gap: 10px;">
                        <div style="flex: 1; height: 8px; background: #2d3748; border-radius: 4px;">
                            <div style="width: ${progress}%; height: 100%; background: #3b82f6; border-radius: 4px;"></div>
                        </div>
                        <span style="color: #888;">${Math.round(progress)}%</span>
                    </div>
                </div>
                <div style="display: flex; gap: 10px;">
                    <input type="number" class="goal-input" placeholder="Сумма" min="1" style="flex: 1; padding: 8px; background: #2d3748; border: 1px solid #4a5568; color: #fff; border-radius: 6px;">
                    <button class="btn btn-primary add-to-goal" data-goal-id="${goal.id}" style="padding: 8px 15px; background: #3b82f6; border: none; color: #fff; border-radius: 6px; cursor: pointer;">Добавить</button>
                </div>
            </div>
        `;
    }).join('');
    
    document.querySelectorAll('.add-to-goal').forEach(btn => {
        btn.addEventListener('click', function() {
            const goalId = parseInt(this.dataset.goalId);
            const input = this.closest('.goal-card').querySelector('.goal-input');
            addToGoal(goalId, input.value);
        });
    });
}

function addToGoal(goalId, amountStr) {
    const goal = goals.find(g => g.id === goalId);
    if (!goal) return;
    
    const amount = parseFloat(amountStr);
    if (!amount || amount <= 0) {
        showNotification('Введите корректную сумму', 'error');
        return;
    }
    
    goal.currentAmount += amount;
    
    if (goal.currentAmount >= goal.targetAmount) {
        goal.currentAmount = goal.targetAmount;
        goal.completed = true;
        goal.completedAt = new Date().toISOString();
        showNotification(`Цель "${goal.name}" достигнута!`, 'success');
        updateAllMissionsProgress();
    }
    
    renderGoals();
    updateGoalsOverview();
    saveToStorage();
    showNotification('Сумма добавлена!', 'success');
}

function updateGoalsOverview() {
    const active = goals.filter(g => !g.completed);
    
    const totalTarget = active.reduce((sum, g) => sum + g.targetAmount, 0);
    const totalCurrent = active.reduce((sum, g) => sum + g.currentAmount, 0);
    const progress = totalTarget > 0 ? Math.round((totalCurrent / totalTarget) * 100) : 0;
    
    const totalGoals = document.getElementById('totalGoals');
    const totalSaved = document.getElementById('totalSaved');
    const overallProgress = document.getElementById('overallProgress');
    
    if (totalGoals) totalGoals.textContent = active.length;
    if (totalSaved) totalSaved.textContent = totalCurrent.toLocaleString() + ' ₸';
    if (overallProgress) overallProgress.textContent = progress + '%';
}

// ============================================================================
// ANALYTICS FUNCTIONS
// ============================================================================

function updateAnalytics() {
    console.log('📊 Обновление аналитики...');
    
    updateBankTabs();
    
    let allTransactions = [];
    if (currentBank === 'all') {
        Object.values(financeData).forEach(bank => {
            if (bank.connected && bank.transactions) {
                allTransactions = allTransactions.concat(bank.transactions);
            }
        });
    } else {
        const bank = financeData[currentBank];
        if (bank && bank.connected && bank.transactions) {
            if (currentAccount && currentAccount !== 'all') {
                allTransactions = bank.transactions.filter(tx => tx.accountId === currentAccount);
            } else {
                allTransactions = bank.transactions;
            }
        }
    }
    
    console.log(`📊 Всего транзакций: ${allTransactions.length}`);
    
    let filtered = filterTransactions(allTransactions);
    
    let totalIncome = 0;
    let totalExpense = 0;
    filtered.forEach(tx => {
        const amount = parseFloat(tx.amount) || 0;
        if (tx.type === 'income') totalIncome += amount;
        else totalExpense += amount;
    });
    
    const totalIncomeEl = document.getElementById('totalIncome');
    const totalExpenseEl = document.getElementById('totalExpense');
    
    if (totalIncomeEl) totalIncomeEl.textContent = formatCurrency(totalIncome);
    if (totalExpenseEl) totalExpenseEl.textContent = formatCurrency(totalExpense);
    
    updateCharts(filtered);
    updateOperationsList(filtered);
    generateInsights();
    
    const analyticsCount = parseInt(localStorage.getItem('analytics_viewed_count') || '0') + 1;
    localStorage.setItem('analytics_viewed_count', analyticsCount.toString());
    
    updateAllMissionsProgress();
}

function filterTransactions(transactions) {
    if (!transactions || transactions.length === 0) return [];
    
    let filtered = [...transactions];
    
    if (currentTypeFilter !== 'all') {
        filtered = filtered.filter(tx => tx.type === currentTypeFilter);
    }
    
    const now = new Date();
    
    switch(currentDateFilter) {
        case 'today':
            const today = new Date(now.setHours(0, 0, 0, 0));
            filtered = filtered.filter(tx => {
                const txDate = tx.isoDate ? new Date(tx.isoDate) : (tx.date ? new Date(tx.date.split('.').reverse().join('-')) : null);
                return txDate && txDate >= today;
            });
            break;
        case 'week':
            const weekAgo = new Date(now.setDate(now.getDate() - 7));
            filtered = filtered.filter(tx => {
                const txDate = tx.isoDate ? new Date(tx.isoDate) : (tx.date ? new Date(tx.date.split('.').reverse().join('-')) : null);
                return txDate && txDate >= weekAgo;
            });
            break;
        case 'month':
            const monthAgo = new Date(now.setMonth(now.getMonth() - 1));
            filtered = filtered.filter(tx => {
                const txDate = tx.isoDate ? new Date(tx.isoDate) : (tx.date ? new Date(tx.date.split('.').reverse().join('-')) : null);
                return txDate && txDate >= monthAgo;
            });
            break;
        case 'custom':
            if (currentPeriod.start && currentPeriod.end) {
                const start = new Date(currentPeriod.start);
                const end = new Date(currentPeriod.end);
                end.setHours(23, 59, 59);
                filtered = filtered.filter(tx => {
                    const txDate = tx.isoDate ? new Date(tx.isoDate) : (tx.date ? new Date(tx.date.split('.').reverse().join('-')) : null);
                    return txDate && txDate >= start && txDate <= end;
                });
            }
            break;
    }
    
    return filtered;
}

function initCharts() {
    const pieCtx = document.getElementById('pieChart');
    if (pieCtx) {
        pieChart = new Chart(pieCtx.getContext('2d'), {
            type: 'doughnut',
            data: { labels: [], datasets: [{ data: [], backgroundColor: ['#ef4444', '#f97316', '#3b82f6', '#8b5cf6', '#ec4899', '#14b8a6', '#f59e0b', '#6366f1', '#a855f7', '#06b6d4', '#9ca3af'], borderWidth: 0 }] },
            options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'right', labels: { color: 'rgba(255,255,255,0.8)' } } }, cutout: '65%' }
        });
    }
    
    const incomePieCtx = document.getElementById('incomePieChart');
    if (incomePieCtx) {
        incomePieChart = new Chart(incomePieCtx.getContext('2d'), {
            type: 'doughnut',
            data: { labels: [], datasets: [{ data: [], backgroundColor: ['#10b981', '#34d399', '#6ee7b7', '#a7f3d0', '#d1fae5', '#3b82f6', '#8b5cf6', '#f59e0b', '#ec4899', '#f97316'], borderWidth: 0 }] },
            options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'right', labels: { color: 'rgba(255,255,255,0.8)' } } }, cutout: '65%' }
        });
    }
    
    const lineCtx = document.getElementById('lineChart');
    if (lineCtx) {
        lineChart = new Chart(lineCtx.getContext('2d'), {
            type: 'line',
            data: { labels: [], datasets: [{ label: 'Расходы', data: [], borderColor: '#3b82f6', backgroundColor: 'rgba(59,130,246,0.1)', borderWidth: 3, fill: true, tension: 0.4 }] },
            options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { labels: { color: 'rgba(255,255,255,0.8)' } } }, scales: { x: { ticks: { color: 'rgba(255,255,255,0.6)' } }, y: { ticks: { color: 'rgba(255,255,255,0.6)' } } } }
        });
    }
    
    const barCtx = document.getElementById('barChart');
    if (barCtx) {
        barChart = new Chart(barCtx.getContext('2d'), {
            type: 'bar',
            data: { labels: [], datasets: [
                { label: 'Доходы', data: [], backgroundColor: '#10b981', borderRadius: 6 },
                { label: 'Расходы', data: [], backgroundColor: '#ef4444', borderRadius: 6 }
            ] },
            options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { labels: { color: 'rgba(255,255,255,0.8)' } } }, scales: { x: { ticks: { color: 'rgba(255,255,255,0.6)' } }, y: { ticks: { color: 'rgba(255,255,255,0.6)' } } } }
        });
    }
}

function updateCharts(transactions) {
    if (!transactions || transactions.length === 0) {
        if (pieChart) { pieChart.data.labels = ['Нет данных']; pieChart.data.datasets[0].data = [1]; pieChart.update(); }
        if (incomePieChart) { incomePieChart.data.labels = ['Нет данных']; incomePieChart.data.datasets[0].data = [1]; incomePieChart.update(); }
        if (lineChart) { lineChart.data.labels = []; lineChart.data.datasets[0].data = []; lineChart.update(); }
        if (barChart) { barChart.data.labels = []; barChart.data.datasets[0].data = []; barChart.data.datasets[1].data = []; barChart.update(); }
        return;
    }
    
    const expenses = transactions.filter(tx => tx.type === 'expense');
    const expenseCategories = {};
    expenses.forEach(tx => {
        const cat = tx.category || 'Other';
        expenseCategories[cat] = (expenseCategories[cat] || 0) + (tx.amount || 0);
    });
    
    const sortedExpenseCategories = Object.entries(expenseCategories).sort((a, b) => b[1] - a[1]).slice(0, 8);
    
    if (pieChart) {
        pieChart.data.labels = sortedExpenseCategories.map(([cat]) => cat);
        pieChart.data.datasets[0].data = sortedExpenseCategories.map(([, amount]) => amount);
        pieChart.update();
    }
    
    const incomes = transactions.filter(tx => tx.type === 'income');
    const incomeCategories = {};
    incomes.forEach(tx => {
        const cat = tx.category || 'Income';
        incomeCategories[cat] = (incomeCategories[cat] || 0) + (tx.amount || 0);
    });
    
    const sortedIncomeCategories = Object.entries(incomeCategories).sort((a, b) => b[1] - a[1]).slice(0, 8);
    
    if (incomePieChart) {
        if (sortedIncomeCategories.length > 0) {
            incomePieChart.data.labels = sortedIncomeCategories.map(([cat]) => cat);
            incomePieChart.data.datasets[0].data = sortedIncomeCategories.map(([, amount]) => amount);
        } else {
            incomePieChart.data.labels = ['Нет доходов'];
            incomePieChart.data.datasets[0].data = [1];
        }
        incomePieChart.update();
    }
    
    const last30Days = [];
    const dailyExpenses = {};
    
    for (let i = 29; i >= 0; i--) {
        const date = new Date();
        date.setDate(date.getDate() - i);
        const dateStr = date.toISOString().split('T')[0];
        last30Days.push(dateStr);
        dailyExpenses[dateStr] = 0;
    }
    
    expenses.forEach(tx => {
        const txDate = tx.isoDate || (tx.date ? tx.date.split('.').reverse().join('-') : null);
        if (txDate && dailyExpenses[txDate] !== undefined) {
            dailyExpenses[txDate] += tx.amount || 0;
        }
    });
    
    if (lineChart) {
        lineChart.data.labels = last30Days.map(d => {
            const [y, m, day] = d.split('-');
            return `${day}.${m}`;
        });
        lineChart.data.datasets[0].data = last30Days.map(d => dailyExpenses[d] || 0);
        lineChart.update();
    }
    
    if (barChart) {
        const weeks = [];
        const weeklyIncome = [];
        const weeklyExpense = [];
        
        for (let i = 3; i >= 0; i--) {
            const end = new Date();
            end.setDate(end.getDate() - (i * 7));
            const start = new Date(end);
            start.setDate(start.getDate() - 6);
            
            const weekLabel = `${start.getDate()}.${start.getMonth()+1} - ${end.getDate()}.${end.getMonth()+1}`;
            weeks.push(weekLabel);
            
            let income = 0;
            let expense = 0;
            
            transactions.forEach(tx => {
                const txDate = tx.isoDate ? new Date(tx.isoDate) : (tx.date ? new Date(tx.date.split('.').reverse().join('-')) : null);
                if (txDate && txDate >= start && txDate <= end) {
                    if (tx.type === 'income') income += tx.amount || 0;
                    else expense += tx.amount || 0;
                }
            });
            
            weeklyIncome.push(income);
            weeklyExpense.push(expense);
        }
        
        barChart.data.labels = weeks;
        barChart.data.datasets[0].data = weeklyIncome;
        barChart.data.datasets[1].data = weeklyExpense;
        barChart.update();
    }
}

function generateInsights() {
    const container = document.getElementById('insightsContainer');
    if (!container) return;
    
    const allTransactions = Object.values(financeData).flatMap(b => b.transactions || []);
    const insights = [];
    
    if (allTransactions.length === 0) {
        container.innerHTML = '<div class="empty-state" style="text-align: center; padding: 40px;"><i class="fas fa-lightbulb" style="font-size: 48px; color: #888; margin-bottom: 10px;"></i><p style="color: #888;">Загрузите данные для получения инсайтов</p></div>';
        return;
    }
    
    const totalIncome = allTransactions.filter(tx => tx.type === 'income').reduce((sum, tx) => sum + tx.amount, 0);
    const totalExpense = allTransactions.filter(tx => tx.type === 'expense').reduce((sum, tx) => sum + tx.amount, 0);
    const balance = totalIncome - totalExpense;
    
    if (balance < 0) {
        insights.push({ type: 'warning', icon: '⚠️', text: 'Расходы превышают доходы! Пересмотрите бюджет.' });
    } else if (balance > 0 && balance / totalIncome > 0.2) {
        insights.push({ type: 'success', icon: '💰', text: 'Отличная работа! Вы экономите более 20% своего дохода.' });
    }
    
    if (insights.length === 0) {
        insights.push({ type: 'info', icon: '✅', text: 'Регулярно анализируйте свои расходы для лучшего финансового контроля.' });
    }
    
    container.innerHTML = insights.map(i => `
        <div style="background: #1e2436; border-radius: 8px; padding: 15px; margin-bottom: 10px; display: flex; align-items: center; gap: 15px;">
            <div style="font-size: 24px;">${i.icon}</div>
            <div style="color: #fff;">${i.text}</div>
        </div>
    `).join('');
}

// ============================================================================
// BANKS FUNCTIONS
// ============================================================================

function renderBankList() {
    const container = document.getElementById('bankList');
    if (!container) return;
    
    const connectedCount = Object.values(financeData).filter(b => b.connected).length;
    const totalTransactions = Object.values(financeData).reduce((sum, b) => sum + (b.transactions?.length || 0), 0);
    
    const connectedBanksCount = document.getElementById('connectedBanksCount');
    const totalTransactionsCount = document.getElementById('totalTransactionsCount');
    
    if (connectedBanksCount) connectedBanksCount.textContent = connectedCount;
    if (totalTransactionsCount) totalTransactionsCount.textContent = totalTransactions;
    
    container.innerHTML = Object.entries(financeData).map(([id, bank]) => {
        const lastUpload = bank.files && bank.files.length > 0 ? 
            new Date(bank.files[bank.files.length - 1].uploadedAt).toLocaleDateString() : 
            'Нет данных';
        
        return `
            <div class="card bank-card ${bank.connected ? 'connected' : ''}" data-bank-id="${id}" style="background: #1e2436; border-radius: 12px; padding: 20px; margin-bottom: 15px;">
                <div style="display: flex; align-items: center; gap: 15px; margin-bottom: 15px;">
                    <div style="width: 50px; height: 50px; border-radius: 12px; background-color: ${bank.color}; display: flex; align-items: center; justify-content: center;">
                        <i class="${bank.icon}" style="color: #fff; font-size: 24px;"></i>
                    </div>
                    <div>
                        <h3 style="color: #fff; margin: 0 0 5px 0;">${bank.name}</h3>
                        <p style="color: #888; margin: 0;">${bank.country}</p>
                    </div>
                </div>
                
                ${bank.connected ? `
                    <div style="display: flex; gap: 20px; margin-bottom: 15px;">
                        <div>
                            <div style="color: #888; font-size: 12px;">Транзакции</div>
                            <div style="color: #fff; font-weight: 600;">${bank.transactions?.length || 0}</div>
                        </div>
                        <div>
                            <div style="color: #888; font-size: 12px;">Файлы</div>
                            <div style="color: #fff; font-weight: 600;">${bank.files?.length || 0}</div>
                        </div>
                        <div>
                            <div style="color: #888; font-size: 12px;">Последняя</div>
                            <div style="color: #fff; font-weight: 600;">${lastUpload}</div>
                        </div>
                    </div>
                ` : ''}
                
                <div style="display: flex; gap: 10px;">
                    ${bank.connected ? `
                        <button class="btn btn-secondary view-bank" data-bank="${id}" style="flex: 1; padding: 8px; background: #2d3748; border: none; color: #fff; border-radius: 6px; cursor: pointer;">
                            <i class="fas fa-eye"></i> Аналитика
                        </button>
                        <button class="btn btn-primary add-file" data-bank="${id}" style="flex: 1; padding: 8px; background: #3b82f6; border: none; color: #fff; border-radius: 6px; cursor: pointer;">
                            <i class="fas fa-plus"></i> Добавить
                        </button>
                    ` : `
                        <button class="btn btn-primary connect-bank" data-bank="${id}" style="width: 100%; padding: 8px; background: #3b82f6; border: none; color: #fff; border-radius: 6px; cursor: pointer;">
                            <i class="fas fa-plug"></i> Подключить
                        </button>
                    `}
                </div>
            </div>
        `;
    }).join('');
    
    document.querySelectorAll('.connect-bank, .add-file').forEach(btn => {
        btn.addEventListener('click', () => {
            document.getElementById('kaspiFileInput').click();
        });
    });
    
    document.querySelectorAll('.view-bank').forEach(btn => {
        btn.addEventListener('click', () => {
            currentBank = btn.dataset.bank;
            currentAccount = 'all';
            document.querySelector('[data-page="analytics"]').click();
        });
    });
}

function updateBankTabs() {
    const container = document.getElementById('bankFilterTabs');
    if (!container) return;
    
    const connected = Object.entries(financeData).filter(([_, b]) => b.connected);
    
    let html = `<div class="bank-tab ${currentBank === 'all' ? 'active' : ''}" data-bank="all" style="padding: 8px 15px; cursor: pointer; border-radius: 20px; ${currentBank === 'all' ? 'background: #3b82f6; color: #fff;' : 'background: #1e2436; color: #888;'}">Все банки</div>`;
    
    connected.forEach(([id, bank]) => {
        html += `<div class="bank-tab ${currentBank === id ? 'active' : ''}" data-bank="${id}" style="padding: 8px 15px; cursor: pointer; border-radius: 20px; ${currentBank === id ? 'background: #3b82f6; color: #fff;' : 'background: #1e2436; color: #888;'}">${bank.name}</div>`;
    });
    
    container.innerHTML = html;
    
    container.querySelectorAll('.bank-tab').forEach(tab => {
        tab.addEventListener('click', function() {
            currentBank = this.dataset.bank;
            currentAccount = 'all';
            container.querySelectorAll('.bank-tab').forEach(t => t.classList.remove('active'));
            this.classList.add('active');
            updateAnalytics();
        });
    });
    
    const lastUpload = document.getElementById('lastUploadInfo');
    if (lastUpload) {
        const allFiles = Object.values(financeData).flatMap(b => b.files || []);
        if (allFiles.length > 0) {
            const last = allFiles.sort((a, b) => new Date(b.uploadedAt) - new Date(a.uploadedAt))[0];
            lastUpload.innerHTML = `
                <i class="fas fa-history"></i>
                Последняя загрузка: ${new Date(last.uploadedAt).toLocaleString()} (${last.name})
            `;
        } else {
            lastUpload.innerHTML = '';
        }
    }
}

function showManualBankSelection() {
    const modal = document.getElementById('bankSelectionModal');
    if (!modal) return;
    
    const banks = [
        { id: 'kaspi', name: 'Kaspi Bank', icon: 'fas fa-mobile-alt', color: '#e53e3e' },
        { id: 'halyk', name: 'Halyk Bank', icon: 'fas fa-university', color: '#3182ce' },
        { id: 'sber', name: 'Sberbank', icon: 'fas fa-ruble-sign', color: '#38a169' },
        { id: 'jusan', name: 'Jusan Bank', icon: 'fas fa-credit-card', color: '#805ad5' },
        { id: 'other', name: 'Другой банк', icon: 'fas fa-university', color: '#6b7280' }
    ];
    
    const container = modal.querySelector('.bank-selection-list');
    container.innerHTML = banks.map(bank => `
        <div class="bank-selection-item" data-bank="${bank.id}" style="display: flex; align-items: center; gap: 15px; padding: 15px; background: #1e2436; border-radius: 8px; margin-bottom: 10px; cursor: pointer;">
            <div style="width: 40px; height: 40px; border-radius: 8px; background-color: ${bank.color}; display: flex; align-items: center; justify-content: center;">
                <i class="${bank.icon}" style="color: #fff;"></i>
            </div>
            <div style="color: #fff;">${bank.name}</div>
        </div>
    `).join('');
    
    container.querySelectorAll('.bank-selection-item').forEach(item => {
        item.addEventListener('click', function() {
            const bankId = this.dataset.bank;
            selectManualBank(bankId);
            modal.classList.remove('active');
        });
    });
    
    modal.classList.add('active');
}

function selectManualBank(bankId) {
    localStorage.setItem('last_manual_bank', bankId);
    showNotification(`Выбран банк: ${financeData[bankId]?.name || 'Другой'}`, 'info');
}

function renderAccounts() {
    const container = document.getElementById('accountCards');
    if (!container) return;
    
    let allAccounts = [];
    Object.values(financeData).forEach(bank => {
        if (bank.connected && bank.accounts) {
            allAccounts.push(...bank.accounts.map(acc => ({ ...acc, bankName: bank.name, bankId: bank.id })));
        }
    });
    
    if (allAccounts.length === 0) {
        container.innerHTML = '<div class="empty-state" style="text-align: center; padding: 40px;"><i class="fas fa-credit-card" style="font-size: 48px; color: #888; margin-bottom: 10px;"></i><p style="color: #888;">Нет подключенных счетов</p></div>';
        return;
    }
    
    container.innerHTML = allAccounts.map(acc => `
        <div class="account-card" style="background: #1e2436; border-radius: 12px; padding: 15px; margin-bottom: 10px;">
            <div style="display: flex; justify-content: space-between; align-items: center;">
                <div>
                    <h4 style="color: #fff; margin: 0 0 5px 0;">${acc.name}</h4>
                    <div style="color: #888; font-size: 12px;">${acc.bankName}</div>
                    <div style="color: #888; font-size: 11px;">${acc.number}</div>
                </div>
                <div style="text-align: right;">
                    <div style="color: #10b981; font-weight: 600;">${formatCurrency(acc.balance, acc.currency)}</div>
                    <div style="color: #888; font-size: 11px;">Доходы: ${formatCurrency(acc.income, acc.currency)}</div>
                    <div style="color: #888; font-size: 11px;">Расходы: ${formatCurrency(acc.expense, acc.currency)}</div>
                </div>
            </div>
        </div>
    `).join('');
}

// ============================================================================
// CAROUSEL FUNCTIONS
// ============================================================================

function initCarousel() {
    const container = document.getElementById('chartsContainer');
    const leftBtn = document.getElementById('scrollLeft');
    const rightBtn = document.getElementById('scrollRight');
    const dots = document.querySelectorAll('.scroll-dot');
    
    if (!container) return;
    
    let currentIndex = 0;
    const totalSlides = document.querySelectorAll('.chart-slide').length;
    
    function updateIndicators(index) {
        dots.forEach((dot, i) => {
            if (i === index) dot.classList.add('active');
            else dot.classList.remove('active');
        });
        if (leftBtn) leftBtn.disabled = index === 0;
        if (rightBtn) rightBtn.disabled = index === totalSlides - 1;
    }
    
    function scrollToSlide(index) {
        if (index < 0 || index >= totalSlides) return;
        
        const slideWidth = container.querySelector('.chart-slide').offsetWidth;
        const gap = 24;
        
        container.scrollTo({ left: index * (slideWidth + gap), behavior: 'smooth' });
        currentIndex = index;
        updateIndicators(index);
    }
    
    if (leftBtn) leftBtn.addEventListener('click', () => scrollToSlide(currentIndex - 1));
    if (rightBtn) rightBtn.addEventListener('click', () => scrollToSlide(currentIndex + 1));
    
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => scrollToSlide(index));
    });
    
    let scrollTimeout;
    container.addEventListener('scroll', () => {
        clearTimeout(scrollTimeout);
        scrollTimeout = setTimeout(() => {
            const slideWidth = container.querySelector('.chart-slide').offsetWidth;
            const gap = 24;
            const scrollPosition = container.scrollLeft;
            const newIndex = Math.round(scrollPosition / (slideWidth + gap));
            
            if (newIndex !== currentIndex && newIndex >= 0 && newIndex < totalSlides) {
                currentIndex = newIndex;
                updateIndicators(newIndex);
            }
        }, 100);
    });
    
    updateIndicators(0);
}

// ============================================================================
// CALENDAR FUNCTIONS
// ============================================================================

let currentCalendarDate = new Date();
let calendarView = 'month';

function renderCalendar() {
    const container = document.getElementById('paymentCalendar');
    if (!container) return;
    
    const year = currentCalendarDate.getFullYear();
    const month = currentCalendarDate.getMonth();
    
    if (calendarView === 'month') {
        renderMonthView(container, year, month);
    } else {
        renderYearView(container, year);
    }
}

function renderMonthView(container, year, month) {
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const startingDay = firstDay.getDay();
    const monthLength = lastDay.getDate();
    
    const startOffset = startingDay === 0 ? 6 : startingDay - 1;
    
    const monthNames = ['Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь',
                       'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь'];
    
    let html = `
        <div class="calendar-header" style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px;">
            <div class="calendar-title" style="display: flex; align-items: center; gap: 15px;">
                <h2 style="color: #fff; margin: 0;">${monthNames[month]} ${year}</h2>
                <button class="calendar-view-toggle" onclick="toggleCalendarView()" 
                        style="background: #2d3748; border: none; color: #fff; padding: 8px 16px; border-radius: 20px; cursor: pointer;">
                    <i class="fas fa-calendar-alt"></i> Год
                </button>
            </div>
            <div class="calendar-nav" style="display: flex; gap: 10px;">
                <button class="calendar-nav-btn" onclick="changeMonth(-1)" 
                        style="background: #2d3748; border: none; color: #fff; width: 40px; height: 40px; border-radius: 50%; cursor: pointer;">
                    <i class="fas fa-chevron-left"></i>
                </button>
                <button class="calendar-nav-btn" onclick="changeMonth(1)" 
                        style="background: #2d3748; border: none; color: #fff; width: 40px; height: 40px; border-radius: 50%; cursor: pointer;">
                    <i class="fas fa-chevron-right"></i>
                </button>
            </div>
        </div>
        <div class="calendar-weekdays" style="display: grid; grid-template-columns: repeat(7, 1fr); gap: 5px; margin-bottom: 10px;">
            <div style="text-align: center; color: #888;">Пн</div>
            <div style="text-align: center; color: #888;">Вт</div>
            <div style="text-align: center; color: #888;">Ср</div>
            <div style="text-align: center; color: #888;">Чт</div>
            <div style="text-align: center; color: #888;">Пт</div>
            <div style="text-align: center; color: #888;">Сб</div>
            <div style="text-align: center; color: #888;">Вс</div>
        </div>
        <div class="calendar-days" style="display: grid; grid-template-columns: repeat(7, 1fr); gap: 5px;">
    `;
    
    for (let i = 0; i < startOffset; i++) {
        html += `<div class="calendar-day other-month" style="background: #1e2436; border-radius: 8px; padding: 8px; min-height: 80px; opacity: 0.5;"></div>`;
    }
    
    const today = new Date();
    const todayDate = today.getDate();
    const todayMonth = today.getMonth();
    const todayYear = today.getFullYear();
    
    for (let i = 1; i <= monthLength; i++) {
        const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(i).padStart(2, '0')}`;
        const isToday = i === todayDate && month === todayMonth && year === todayYear;
        
        const dayPayments = paymentCalendar.filter(p => p.date === dateStr);
        const dayReminders = reminders.filter(r => r.date === dateStr && !r.completed);
        
        html += `
            <div class="calendar-day ${isToday ? 'today' : ''}" 
                 onclick="showDayDetails('${dateStr}')"
                 style="background: ${isToday ? '#3b82f6' : '#1e2436'}; border: 1px solid #2d3748; border-radius: 8px; padding: 8px; min-height: 80px; cursor: pointer;">
                <div style="font-weight: 600; color: ${isToday ? '#fff' : '#888'}; margin-bottom: 5px;">${i}</div>
                <div style="display: flex; flex-direction: column; gap: 2px;">
                    ${dayPayments.slice(0, 2).map(p => `
                        <div style="font-size: 10px; padding: 2px 4px; background: ${p.paid ? '#2d3748' : '#4a5568'}; border-radius: 4px; color: ${p.paid ? '#888' : '#10b981'};">
                            <i class="fas fa-credit-card"></i> ${p.paid ? '✓' : formatCurrency(p.amount)}
                        </div>
                    `).join('')}
                    ${dayReminders.slice(0, 1).map(r => `
                        <div style="font-size: 10px; padding: 2px 4px; background: #2d3748; border-radius: 4px; color: #f59e0b;">
                            <i class="fas fa-bell"></i>
                        </div>
                    `).join('')}
                    ${dayPayments.length + dayReminders.length > 3 ? 
                        `<div style="font-size: 10px; color: #888;">+${dayPayments.length + dayReminders.length - 3}</div>` : ''}
                </div>
            </div>
        `;
    }
    
    html += '</div>';
    container.innerHTML = html;
}

function renderYearView(container, year) {
    const monthNames = ['Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь',
                       'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь'];
    
    let html = `
        <div class="calendar-header" style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px;">
            <div class="calendar-title" style="display: flex; align-items: center; gap: 15px;">
                <h2 style="color: #fff; margin: 0;">${year}</h2>
                <button class="calendar-view-toggle" onclick="toggleCalendarView()" 
                        style="background: #2d3748; border: none; color: #fff; padding: 8px 16px; border-radius: 20px; cursor: pointer;">
                    <i class="fas fa-calendar-day"></i> Месяц
                </button>
            </div>
            <div class="calendar-nav" style="display: flex; gap: 10px;">
                <button class="calendar-nav-btn" onclick="changeYear(-1)" 
                        style="background: #2d3748; border: none; color: #fff; width: 40px; height: 40px; border-radius: 50%; cursor: pointer;">
                    <i class="fas fa-chevron-left"></i>
                </button>
                <button class="calendar-nav-btn" onclick="changeYear(1)" 
                        style="background: #2d3748; border: none; color: #fff; width: 40px; height: 40px; border-radius: 50%; cursor: pointer;">
                    <i class="fas fa-chevron-right"></i>
                </button>
            </div>
        </div>
        <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px;">
    `;
    
    for (let month = 0; month < 12; month++) {
        const monthEvents = paymentCalendar.filter(p => {
            const pDate = new Date(p.date);
            return pDate.getFullYear() === year && pDate.getMonth() === month;
        }).length;
        
        const monthReminders = reminders.filter(r => {
            const rDate = new Date(r.date);
            return rDate.getFullYear() === year && rDate.getMonth() === month && !r.completed;
        }).length;
        
        html += `
            <div onclick="goToMonth(${month})" style="background: #1e2436; border-radius: 12px; padding: 15px; cursor: pointer;">
                <h3 style="color: #fff; margin: 0 0 10px 0;">${monthNames[month]}</h3>
                <div style="color: #888; font-size: 12px;">
                    ${monthEvents > 0 ? `<div>📅 ${monthEvents} платежей</div>` : ''}
                    ${monthReminders > 0 ? `<div>🔔 ${monthReminders} напоминаний</div>` : ''}
                </div>
            </div>
        `;
    }
    
    html += '</div>';
    container.innerHTML = html;
}

function changeMonth(delta) {
    currentCalendarDate.setMonth(currentCalendarDate.getMonth() + delta);
    renderCalendar();
}

function changeYear(delta) {
    currentCalendarDate.setFullYear(currentCalendarDate.getFullYear() + delta);
    renderCalendar();
}

function toggleCalendarView() {
    calendarView = calendarView === 'month' ? 'year' : 'month';
    renderCalendar();
}

function goToMonth(month) {
    currentCalendarDate.setMonth(month);
    calendarView = 'month';
    renderCalendar();
}

function showDayDetails(dateStr) {
    const dayPayments = paymentCalendar.filter(p => p.date === dateStr);
    const dayReminders = reminders.filter(r => r.date === dateStr && !r.completed);
    
    if (dayPayments.length === 0 && dayReminders.length === 0) {
        addPaymentForDate(dateStr);
        return;
    }
    
    const modal = document.createElement('div');
    modal.className = 'modal active';
    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h2>${new Date(dateStr).toLocaleDateString('ru-RU')}</h2>
                <button class="close-modal" onclick="this.closest('.modal').remove()">&times;</button>
            </div>
            <div class="modal-body">
                <h3>Платежи</h3>
                ${dayPayments.length > 0 ? dayPayments.map(p => `
                    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px; padding: 10px; background: #1e2436; border-radius: 8px;">
                        <div>
                            <strong style="color: #fff;">${p.name}</strong>
                            <div style="color: #888;">${p.category}</div>
                        </div>
                        <div style="display: flex; align-items: center; gap: 15px;">
                            <span style="color: #10b981; font-weight: 600;">${formatCurrency(p.amount)}</span>
                            <button onclick="togglePaymentPaid('${p.id}')" style="background: none; border: none; color: ${p.paid ? '#10b981' : '#888'}; cursor: pointer;">
                                <i class="fas ${p.paid ? 'fa-check-circle' : 'fa-circle'}"></i>
                            </button>
                        </div>
                    </div>
                `).join('') : '<p style="color: #888; margin-bottom: 20px;">Нет платежей</p>'}
                
                <h3>Напоминания</h3>
                ${dayReminders.length > 0 ? dayReminders.map(r => `
                    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px; padding: 10px; background: #1e2436; border-radius: 8px;">
                        <div>
                            <strong style="color: #fff;">${r.title}</strong>
                        </div>
                        <div>
                            <button onclick="toggleReminder('${r.id}')" style="background: none; border: none; color: ${r.completed ? '#10b981' : '#888'}; cursor: pointer;">
                                <i class="fas ${r.completed ? 'fa-check-circle' : 'fa-circle'}"></i>
                            </button>
                        </div>
                    </div>
                `).join('') : '<p style="color: #888;">Нет напоминаний</p>'}
                
                <div style="display: flex; gap: 10px; margin-top: 20px;">
                    <button class="btn btn-primary" onclick="addPaymentForDate('${dateStr}'); this.closest('.modal').remove();">
                        <i class="fas fa-plus"></i> Добавить платеж
                    </button>
                    <button class="btn btn-primary" onclick="addReminderForDate('${dateStr}'); this.closest('.modal').remove();">
                        <i class="fas fa-bell"></i> Добавить напоминание
                    </button>
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
}

function addPayment() {
    const modal = document.createElement('div');
    modal.className = 'modal active';
    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h2>Добавить регулярный платеж</h2>
                <button class="close-modal" onclick="this.closest('.modal').remove()">&times;</button>
            </div>
            <div class="modal-body">
                <form id="addPaymentForm" onsubmit="saveNewPayment(event)">
                    <div class="form-group">
                        <label>Название платежа:</label>
                        <input type="text" id="paymentName" required placeholder="Например: Аренда" style="width: 100%; padding: 8px; background: #2d3748; border: 1px solid #4a5568; color: #fff; border-radius: 6px;">
                    </div>
                    <div class="form-group">
                        <label>Сумма:</label>
                        <input type="number" id="paymentAmount" required min="1" step="0.01" style="width: 100%; padding: 8px; background: #2d3748; border: 1px solid #4a5568; color: #fff; border-radius: 6px;">
                    </div>
                    <div class="form-group">
                        <label>Дата платежа:</label>
                        <input type="date" id="paymentDate" required style="width: 100%; padding: 8px; background: #2d3748; border: 1px solid #4a5568; color: #fff; border-radius: 6px;">
                    </div>
                    <div class="form-group">
                        <label>Категория:</label>
                        <select id="paymentCategory" style="width: 100%; padding: 8px; background: #2d3748; border: 1px solid #4a5568; color: #fff; border-radius: 6px;">
                            ${Object.keys(CATEGORY_COLORS).map(cat => `<option value="${cat}">${cat}</option>`).join('')}
                        </select>
                    </div>
                    <div class="form-group">
                        <label style="display: flex; align-items: center; gap: 10px;">
                            <input type="checkbox" id="paymentRecurring" checked>
                            Повторять ежемесячно
                        </label>
                    </div>
                    <div class="form-actions" style="display: flex; gap: 10px; justify-content: flex-end;">
                        <button type="button" class="btn btn-secondary" onclick="this.closest('.modal').remove()">Отмена</button>
                        <button type="submit" class="btn btn-primary">Сохранить</button>
                    </div>
                </form>
            </div>
        </div>
    `;
    
    setTimeout(() => {
        document.getElementById('paymentDate').value = new Date().toISOString().split('T')[0];
    }, 100);
    
    document.body.appendChild(modal);
}

function addPaymentForDate(dateStr) {
    const modal = document.createElement('div');
    modal.className = 'modal active';
    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h2>Добавить платеж на ${new Date(dateStr).toLocaleDateString('ru-RU')}</h2>
                <button class="close-modal" onclick="this.closest('.modal').remove()">&times;</button>
            </div>
            <div class="modal-body">
                <form id="addPaymentForm" onsubmit="saveNewPayment(event)">
                    <input type="hidden" id="paymentDate" value="${dateStr}">
                    <div class="form-group">
                        <label>Название:</label>
                        <input type="text" id="paymentName" required placeholder="Например: Аренда" style="width: 100%; padding: 8px; background: #2d3748; border: 1px solid #4a5568; color: #fff; border-radius: 6px;">
                    </div>
                    <div class="form-group">
                        <label>Сумма:</label>
                        <input type="number" id="paymentAmount" required min="1" step="0.01" style="width: 100%; padding: 8px; background: #2d3748; border: 1px solid #4a5568; color: #fff; border-radius: 6px;">
                    </div>
                    <div class="form-group">
                        <label>Категория:</label>
                        <select id="paymentCategory" style="width: 100%; padding: 8px; background: #2d3748; border: 1px solid #4a5568; color: #fff; border-radius: 6px;">
                            ${Object.keys(CATEGORY_COLORS).map(cat => `<option value="${cat}">${cat}</option>`).join('')}
                        </select>
                    </div>
                    <div class="form-group">
                        <label style="display: flex; align-items: center; gap: 10px;">
                            <input type="checkbox" id="paymentRecurring" checked>
                            Повторять ежемесячно
                        </label>
                    </div>
                    <div class="form-actions" style="display: flex; gap: 10px; justify-content: flex-end;">
                        <button type="button" class="btn btn-secondary" onclick="this.closest('.modal').remove()">Отмена</button>
                        <button type="submit" class="btn btn-primary">Сохранить</button>
                    </div>
                </form>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
}

function saveNewPayment(event) {
    event.preventDefault();
    
    const dateInput = document.getElementById('paymentDate');
    const date = dateInput ? dateInput.value : new Date().toISOString().split('T')[0];
    
    const newPayment = {
        id: `payment_${Date.now()}`,
        name: document.getElementById('paymentName').value,
        amount: parseFloat(document.getElementById('paymentAmount').value),
        date: date,
        category: document.getElementById('paymentCategory').value,
        paid: false,
        recurring: document.getElementById('paymentRecurring').checked,
        reminder: true
    };
    
    paymentCalendar.push(newPayment);
    renderCalendar();
    event.target.closest('.modal').remove();
    saveToStorage();
    showNotification('Платеж добавлен в календарь', 'success');
}

function togglePaymentPaid(paymentId) {
    const payment = paymentCalendar.find(p => p.id === paymentId);
    if (payment) {
        payment.paid = !payment.paid;
        renderCalendar();
        saveToStorage();
        showNotification(payment.paid ? 'Платеж отмечен как оплаченный' : 'Платеж отмечен как неоплаченный', 'info');
    }
}

// ============================================================================
// REMINDERS FUNCTIONS
// ============================================================================

function renderReminders() {
    const container = document.getElementById('remindersList');
    if (!container) return;
    
    const today = new Date().toISOString().split('T')[0];
    const upcoming = reminders.filter(r => !r.completed && r.date >= today).sort((a, b) => a.date.localeCompare(b.date));
    
    if (upcoming.length === 0) {
        container.innerHTML = '<div class="empty-state" style="text-align: center; padding: 40px;"><i class="fas fa-bell" style="font-size: 48px; color: #888; margin-bottom: 10px;"></i><p style="color: #888;">Нет активных напоминаний</p></div>';
        return;
    }
    
    container.innerHTML = upcoming.map(rem => {
        const date = new Date(rem.date);
        const daysLeft = Math.ceil((new Date(rem.date) - new Date()) / (1000 * 60 * 60 * 24));
        
        return `
            <div class="reminder-item" style="background: #1e2436; border-radius: 8px; padding: 15px; margin-bottom: 10px; display: flex; justify-content: space-between; align-items: center;">
                <div style="display: flex; align-items: center; gap: 15px;">
                    <input type="checkbox" ${rem.completed ? 'checked' : ''} onchange="toggleReminder('${rem.id}')">
                    <div>
                        <div style="color: #fff; font-weight: 500; ${rem.completed ? 'text-decoration: line-through; color: #888;' : ''}">${rem.title}</div>
                        <div style="color: #888; font-size: 12px;">
                            ${date.toLocaleDateString()} 
                            ${daysLeft === 0 ? '(Сегодня)' : daysLeft === 1 ? '(Завтра)' : `(через ${daysLeft} дней)`}
                        </div>
                    </div>
                </div>
                <button class="btn btn-sm btn-danger" onclick="deleteReminder('${rem.id}')" style="background: #ef4444; border: none; color: #fff; padding: 5px 10px; border-radius: 4px; cursor: pointer;">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        `;
    }).join('');
}

function toggleReminder(remId) {
    const reminder = reminders.find(r => r.id === remId);
    if (reminder) {
        reminder.completed = !reminder.completed;
        renderReminders();
        renderCalendar();
        saveToStorage();
        showNotification(reminder.completed ? 'Напоминание выполнено' : 'Напоминание восстановлено', 'info');
    }
}

function deleteReminder(remId) {
    if (!confirm('Удалить напоминание?')) return;
    
    const index = reminders.findIndex(r => r.id === remId);
    if (index !== -1) {
        reminders.splice(index, 1);
        renderReminders();
        renderCalendar();
        saveToStorage();
        showNotification('Напоминание удалено', 'info');
    }
}

function addReminder() {
    const modal = document.createElement('div');
    modal.className = 'modal active';
    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h2>Добавить напоминание</h2>
                <button class="close-modal" onclick="this.closest('.modal').remove()">&times;</button>
            </div>
            <div class="modal-body">
                <form id="addReminderForm" onsubmit="saveNewReminder(event)">
                    <div class="form-group">
                        <label>Дата:</label>
                        <input type="date" id="reminderDate" required style="width: 100%; padding: 8px; background: #2d3748; border: 1px solid #4a5568; color: #fff; border-radius: 6px;">
                    </div>
                    <div class="form-group">
                        <label>Название:</label>
                        <input type="text" id="reminderTitle" required placeholder="Оплатить счета, пополнить карту..." style="width: 100%; padding: 8px; background: #2d3748; border: 1px solid #4a5568; color: #fff; border-radius: 6px;">
                    </div>
                    <div class="form-group">
                        <label style="display: flex; align-items: center; gap: 10px;">
                            <input type="checkbox" id="reminderRecurring">
                            Повторять ежемесячно
                        </label>
                    </div>
                    <div class="form-actions" style="display: flex; gap: 10px; justify-content: flex-end;">
                        <button type="button" class="btn btn-secondary" onclick="this.closest('.modal').remove()">Отмена</button>
                        <button type="submit" class="btn btn-primary">Добавить</button>
                    </div>
                </form>
            </div>
        </div>
    `;
    
    setTimeout(() => {
        document.getElementById('reminderDate').value = new Date().toISOString().split('T')[0];
    }, 100);
    
    document.body.appendChild(modal);
}

function addReminderForDate(dateStr) {
    const modal = document.createElement('div');
    modal.className = 'modal active';
    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h2>Добавить напоминание на ${new Date(dateStr).toLocaleDateString('ru-RU')}</h2>
                <button class="close-modal" onclick="this.closest('.modal').remove()">&times;</button>
            </div>
            <div class="modal-body">
                <form id="addReminderForm" onsubmit="saveNewReminder(event)">
                    <input type="hidden" id="reminderDate" value="${dateStr}">
                    <div class="form-group">
                        <label>Название:</label>
                        <input type="text" id="reminderTitle" required placeholder="Оплатить счета, пополнить карту..." style="width: 100%; padding: 8px; background: #2d3748; border: 1px solid #4a5568; color: #fff; border-radius: 6px;">
                    </div>
                    <div class="form-group">
                        <label style="display: flex; align-items: center; gap: 10px;">
                            <input type="checkbox" id="reminderRecurring">
                            Повторять ежемесячно
                        </label>
                    </div>
                    <div class="form-actions" style="display: flex; gap: 10px; justify-content: flex-end;">
                        <button type="button" class="btn btn-secondary" onclick="this.closest('.modal').remove()">Отмена</button>
                        <button type="submit" class="btn btn-primary">Сохранить</button>
                    </div>
                </form>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
}

function saveNewReminder(event) {
    event.preventDefault();
    
    const dateInput = document.getElementById('reminderDate');
    const titleInput = document.getElementById('reminderTitle');
    
    if (!dateInput || !titleInput) return;
    
    const newReminder = {
        id: `rem_${Date.now()}`,
        title: titleInput.value,
        date: dateInput.value,
        completed: false,
        recurring: document.getElementById('reminderRecurring').checked
    };
    
    reminders.push(newReminder);
    renderReminders();
    renderCalendar();
    event.target.closest('.modal').remove();
    saveToStorage();
    showNotification('Напоминание добавлено', 'success');
}

// ============================================================================
// EXCHANGE RATES FUNCTIONS
// ============================================================================

function renderExchangeRates() {
    const container = document.getElementById('exchangeRates');
    if (!container) return;
    
    container.innerHTML = Object.entries(exchangeRates).map(([currency, data]) => {
        const changeClass = data.change.startsWith('+') ? 'positive' : 'negative';
        return `
            <div class="rate-item" style="display: flex; justify-content: space-between; align-items: center; padding: 8px 12px; background: #1e2436; border-radius: 8px;">
                <span style="font-weight: 600; color: #fff;">${currency}</span>
                <span style="color: #3b82f6;">${data.rate} ₸</span>
                <span style="color: ${changeClass === 'positive' ? '#10b981' : '#ef4444'}; font-size: 0.8rem;">${data.change}%</span>
            </div>
        `;
    }).join('');
}

// ============================================================================
// AI CHAT FUNCTIONS
// ============================================================================

let chatMessages = [
    {
        id: 'welcome',
        type: 'ai',
        text: 'Здравствуйте! Я ваш финансовый помощник. Помогу с анализом расходов, целями и оптимизацией бюджета.',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
];

function renderChatModern() {
    const container = document.getElementById('chatMessagesModern');
    if (!container) return;
    
    container.innerHTML = chatMessages.map(msg => `
        <div class="message-group ${msg.type === 'user' ? 'user-group' : 'ai-group'}" style="display: flex; ${msg.type === 'user' ? 'flex-direction: row-reverse;' : ''} gap: 12px; margin-bottom: 15px;">
            <div class="message-avatar">
                <div class="avatar-small" style="width: 36px; height: 36px; border-radius: 50%; display: flex; align-items: center; justify-content: center; background: ${msg.type === 'ai' ? 'linear-gradient(135deg, #3b82f6, #8b5cf6)' : '#2d3748'};">
                    <i class="fas ${msg.type === 'ai' ? 'fa-robot' : 'fa-user'}" style="color: #fff;"></i>
                </div>
            </div>
            <div class="message-bubble ${msg.type === 'user' ? 'user-bubble' : 'ai-bubble'}" style="max-width: 70%; padding: 12px 16px; border-radius: 18px; background: ${msg.type === 'user' ? '#3b82f6' : '#2d3748'};">
                <div style="font-size: 14px; color: #fff;">${msg.text}</div>
                <div style="font-size: 10px; color: rgba(255,255,255,0.6); margin-top: 5px;">${msg.timestamp}</div>
            </div>
        </div>
    `).join('');
    
    container.scrollTop = container.scrollHeight;
}

function setupChatSuggestions() {
    const suggestionMap = {
        'how_to_upload': 'Как загрузить расходы?',
        'what_are_charts': 'Что значат диаграммы?',
        'what_is_fincoin': 'Что такое FinCoin?',
        'missions_help': 'Как работают миссии?'
    };
    
    document.querySelectorAll('.suggestion-chip').forEach(chip => {
        chip.addEventListener('click', function() {
            const questionKey = this.dataset.question;
            if (questionKey && suggestionMap[questionKey]) {
                document.getElementById('chatInputModern').value = suggestionMap[questionKey];
                sendMessageModern();
            }
        });
    });
}

function sendMessageModern() {
    const input = document.getElementById('chatInputModern');
    const message = input.value.trim();
    
    if (!message) return;
    
    chatMessages.push({
        id: `user_${Date.now()}`,
        type: 'user',
        text: message,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    });
    
    renderChatModern();
    input.value = '';
    
    const aiCount = parseInt(localStorage.getItem('ai_questions_count') || '0') + 1;
    localStorage.setItem('ai_questions_count', aiCount.toString());
    
    setTimeout(() => {
        const answer = generateAIResponse(message);
        chatMessages.push({
            id: `ai_${Date.now()}`,
            type: 'ai',
            text: answer,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        });
        renderChatModern();
        updateAllMissionsProgress();
    }, 1000);
}

function clearChat() {
    chatMessages = [{
        id: 'welcome',
        type: 'ai',
        text: 'Здравствуйте! Я ваш финансовый помощник. Помогу с анализом расходов, целями и оптимизацией бюджета.',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }];
    renderChatModern();
}

function generateAIResponse(question) {
    const q = question.toLowerCase();
    
    const totalIncome = Object.values(financeData).reduce((sum, bank) => {
        return sum + (bank.transactions?.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0) || 0);
    }, 0);
    
    const totalExpense = Object.values(financeData).reduce((sum, bank) => {
        return sum + (bank.transactions?.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0) || 0);
    }, 0);
    
    const balance = totalIncome - totalExpense;
    
    const transactions = Object.values(financeData).flatMap(b => b.transactions || []);
    
    const expensesByCategory = {};
    transactions.filter(t => t.type === 'expense').forEach(t => {
        const cat = t.category || 'Other';
        expensesByCategory[cat] = (expensesByCategory[cat] || 0) + t.amount;
    });
    
    const topCategory = Object.entries(expensesByCategory).sort((a, b) => b[1] - a[1])[0];
    
    if (q.includes('загруз') || q.includes('расход') || q.includes('upload')) {
        return 'Чтобы загрузить расходы, перейдите на страницу "Банки", нажмите "Выбрать файл" и выберите файл выписки (CSV, Excel, PDF). Система автоматически распознает транзакции и покажет аналитику.';
    }
    
    if (q.includes('диаграмм') || q.includes('график') || q.includes('chart')) {
        return 'Диаграммы показывают структуру ваших расходов и доходов. Круговая диаграмма показывает распределение по категориям. Линейный график показывает динамику расходов по дням. Столбчатая диаграмма сравнивает доходы и расходы по неделям.';
    }
    
    if (q.includes('fincoin')) {
        return 'FinCoin — это внутренняя валюта приложения. Вы зарабатываете её, выполняя миссии. FinCoin можно тратить в магазине на темы, иконки профиля, питомцев, эмоуты и полезные бустеры (удвоение XP, мгновенное завершение миссий и т.д.).';
    }
    
    if (q.includes('мисси') || q.includes('task')) {
        return 'Миссии — это задания, которые помогают лучше контролировать финансы. За их выполнение вы получаете XP и FinCoin. После выполнения миссия уходит в кулдаун на 6 часов, вы увидите таймер обратного отсчёта.';
    }
    
    if (q.includes('бюджет') || q.includes('трат')) {
        if (topCategory) {
            return `Ваш общий доход: ${formatCurrency(totalIncome)}. Расходы: ${formatCurrency(totalExpense)}. Баланс: ${formatCurrency(balance)}. Больше всего вы тратите на "${topCategory[0]}" - ${formatCurrency(topCategory[1])}. Рекомендую обратить внимание на эту категорию для оптимизации.`;
        } else {
            return `Ваш общий доход: ${formatCurrency(totalIncome)}. Расходы: ${formatCurrency(totalExpense)}. Баланс: ${formatCurrency(balance)}. Загрузите больше данных для детального анализа.`;
        }
    }
    
    if (q.includes('цель') || q.includes('save')) {
        if (goals.length > 0) {
            const activeGoals = goals.filter(g => !g.completed);
            if (activeGoals.length > 0) {
                return `У вас ${activeGoals.length} активных целей. Общая сумма: ${formatCurrency(activeGoals.reduce((sum, g) => sum + g.targetAmount, 0))}. Уже накоплено: ${formatCurrency(activeGoals.reduce((sum, g) => sum + g.currentAmount, 0))}.`;
            } else {
                return 'У вас нет активных целей. Все цели достигнуты! Поздравляю!';
            }
        } else {
            return 'У вас пока нет финансовых целей. Создайте свою первую цель на главной странице, чтобы начать копить на мечту!';
        }
    }
    
    if (q.includes('календар') || q.includes('платеж')) {
        const upcoming = paymentCalendar.filter(p => !p.paid);
        return `В календаре ${upcoming.length} предстоящих платежей на общую сумму ${formatCurrency(upcoming.reduce((sum, p) => sum + p.amount, 0))}. Не забудьте оплатить их вовремя!`;
    }
    
    if (q.includes('совет') || q.includes('рекоменд')) {
        if (balance < 0) {
            return 'Совет: Ваши расходы превышают доходы. Попробуйте сократить траты в категориях "Рестораны" и "Развлечения" или найдите дополнительный источник дохода.';
        } else if (balance > 0 && balance / totalIncome > 0.2) {
            return 'Отличная работа! Вы экономите более 20% своего дохода. Рекомендую инвестировать сбережения или создать резервный фонд.';
        } else {
            return 'Старайтесь откладывать хотя бы 10-20% от каждого дохода. Используйте правило 50/30/20: 50% на必需品, 30% на желания, 20% на сбережения.';
        }
    }
    
    if (q.includes('привет')) {
        return 'Здравствуйте! Чем я могу вам помочь сегодня? Спрашивайте о финансах, бюджете, целях или миссиях.';
    }
    
    return 'Я могу помочь с анализом расходов, управлением бюджетом, целями, подписками и миссиями. Задайте конкретный вопрос, например: "Как загрузить расходы?", "Что такое FinCoin?" или "Как работают миссии?".';
}

// ============================================================================
// MAIN FILE UPLOAD FUNCTION - FIXED (NO MOCK DATA)
// ============================================================================

function setupFileUpload() {
    console.log('📁 Настройка загрузки файлов с серверным парсингом...');
    
    const fileInput = document.getElementById('kaspiFileInput');
    const selectBtn = document.getElementById('selectKaspiFileBtn');
    const uploadArea = document.getElementById('kaspiUploadArea');
    
    if (!fileInput) {
        console.error('❌ fileInput не найден!');
        return false;
    }
    
    if (!selectBtn) {
        console.error('❌ selectBtn не найден!');
        return false;
    }
    
    selectBtn.onclick = null;
    fileInput.onchange = null;
    
    selectBtn.onclick = function(e) {
        e.preventDefault();
        e.stopPropagation();
        console.log('👆 Нажата кнопка выбора файла');
        fileInput.click();
        return false;
    };
    
    fileInput.onchange = async function(e) {
        console.log('📁 Файл выбран');
        const files = this.files;
        
        if (files.length === 0) {
            console.log('❌ Файл не выбран');
            return;
        }
        
        const file = files[0];
        console.log('   Имя файла:', file.name);
        console.log('   Размер:', file.size, 'байт');
        console.log('   Тип:', file.type);
        
        const resultsDiv = document.getElementById('kaspiResults');
        const fileInfoEl = document.getElementById('kaspiFileInfo');
        const expenseEl = document.getElementById('kaspiExpense');
        const incomeEl = document.getElementById('kaspiIncome');
        
        if (fileInfoEl) {
            fileInfoEl.innerHTML = `
                <div style="margin-bottom: 15px; color: #3b82f6;">
                    <i class="fas fa-spinner fa-pulse"></i> Обработка файла...
                </div>
            `;
        }
        
        if (resultsDiv) resultsDiv.style.display = 'block';
        
        try {
            const formData = new FormData();
            formData.append('file', file);
            formData.append('userId', currentUserId);
            
            console.log('📤 Отправка файла на сервер:', SERVER_URL + '/upload');
            
            const response = await fetch(SERVER_URL + '/upload', {
                method: 'POST',
                body: formData
            });
            
            const result = await response.json();
            console.log('📥 Ответ сервера:', result);
            
            if (!response.ok) {
                throw new Error(result.error || 'Ошибка обработки файла');
            }
            
            if (result.needMapping) {
                console.log('⚠️ Требуется сопоставление колонок');
                showColumnMappingModal(result.headers, result.sampleRows, result.fileId);
                return;
            }
            
            if (!result.success) {
                throw new Error(result.error || 'Не удалось обработать файл');
            }
            
            console.log('✅ Файл успешно обработан, найдено транзакций:', result.transactions.length);
            
            financeData.kaspi.transactions = [];
            financeData.kaspi.connected = true;
            
            const newTransactions = result.transactions.map(tx => ({
                ...tx,
                id: tx.id || `tx_${Date.now()}_${Math.random()}`,
                bank: 'kaspi',
                bankName: 'Kaspi Bank',
                accountId: financeData.kaspi.accounts[0].id,
                accountName: financeData.kaspi.accounts[0].name,
                currency: financeData.kaspi.accounts[0].currency,
                amount: parseFloat(tx.amount) || 0,
                isoDate: tx.isoDate || (tx.date ? new Date(tx.date.split('.').reverse().join('-')).toISOString().split('T')[0] : new Date().toISOString().split('T')[0])
            }));
            
            financeData.kaspi.transactions.push(...newTransactions);
            
            if (!financeData.kaspi.files) {
                financeData.kaspi.files = [];
            }
            financeData.kaspi.files.push(result.fileInfo);
            
            const targetAccount = financeData.kaspi.accounts[0];
            targetAccount.transactions = financeData.kaspi.transactions;
            targetAccount.income = result.summary.totalIncome;
            targetAccount.expense = result.summary.totalExpense;
            targetAccount.balance = result.summary.totalIncome - result.summary.totalExpense;
            
            if (expenseEl) expenseEl.textContent = formatCurrency(result.summary.totalExpense);
            if (incomeEl) incomeEl.textContent = formatCurrency(result.summary.totalIncome);
            
            if (fileInfoEl) {
                fileInfoEl.innerHTML = `
                    <div style="margin-bottom: 15px; color: #10b981;">
                        <i class="fas fa-check-circle"></i> Файл успешно загружен!
                    </div>
                    <div style="background: #1a1f2e; padding: 10px; border-radius: 8px;">
                        <p><strong>📊 Статистика файла:</strong></p>
                        <ul style="margin-top: 5px; padding-left: 20px;">
                            <li>Транзакций: ${result.transactions.length}</li>
                            <li>Доходы: ${formatCurrency(result.summary.totalIncome)}</li>
                            <li>Расходы: ${formatCurrency(result.summary.totalExpense)}</li>
                        </ul>
                    </div>
                `;
            }
            
            saveToStorage();
            
            console.log('🔄 Обновление аналитики с', financeData.kaspi.transactions.length, 'транзакциями');
            updateAnalytics();
            renderBankList();
            renderAccounts();
            
            showNotification(`✅ Загружено ${result.transactions.length} транзакций`, 'success');
            updateAllMissionsProgress();
            
            setTimeout(() => {
                showPage('analytics');
            }, 1500);
            
        } catch (error) {
            console.error('❌ Ошибка загрузки файла:', error);
            
            if (fileInfoEl) {
                fileInfoEl.innerHTML = `
                    <div style="margin-bottom: 15px; color: #ef4444;">
                        <i class="fas fa-exclamation-circle"></i> Ошибка: ${error.message}
                    </div>
                    <div style="background: #1a1f2e; padding: 10px; border-radius: 8px;">
                        <p>Возможные причины:</p>
                        <ul style="margin-top: 5px; padding-left: 20px;">
                            <li>Формат файла не поддерживается</li>
                            <li>Сервер не запущен (запустите: node server.js)</li>
                            <li>Файл не содержит транзакций</li>
                        </ul>
                    </div>
                `;
            }
            
            showNotification(`❌ Ошибка: ${error.message}`, 'error');
        }
        
        fileInput.value = '';
    };
    
    if (uploadArea) {
        uploadArea.ondragover = function(e) {
            e.preventDefault();
            this.style.borderColor = '#10b981';
            this.style.backgroundColor = 'rgba(16,185,129,0.1)';
        };
        
        uploadArea.ondragleave = function(e) {
            e.preventDefault();
            this.style.borderColor = '';
            this.style.backgroundColor = '';
        };
        
        uploadArea.ondrop = function(e) {
            e.preventDefault();
            this.style.borderColor = '';
            this.style.backgroundColor = '';
            
            const files = e.dataTransfer.files;
            if (files.length > 0) {
                const file = files[0];
                console.log('📁 Перетащен файл:', file.name);
                
                const dataTransfer = new DataTransfer();
                dataTransfer.items.add(file);
                fileInput.files = dataTransfer.files;
                
                const changeEvent = new Event('change', { bubbles: true });
                fileInput.dispatchEvent(changeEvent);
            }
        };
        
        uploadArea.onclick = function(e) {
            if (!e.target.closest('button')) {
                console.log('👆 Клик по области загрузки');
                fileInput.click();
            }
        };
    }
    
    console.log('✅ Обработчики загрузки файлов настроены');
    return true;
}

function showColumnMappingModal(headers, sampleRows, fileId) {
    console.log('📊 Показ модального окна сопоставления колонок');
    
    const modal = document.createElement('div');
    modal.className = 'modal active';
    modal.innerHTML = `
        <div class="modal-content" style="max-width: 700px;">
            <div class="modal-header">
                <h2><i class="fas fa-columns"></i> Сопоставление колонок</h2>
                <button class="close-modal" onclick="this.closest('.modal').remove()">&times;</button>
            </div>
            <div class="modal-body">
                <p>Выберите, какие колонки соответствуют дате, описанию и сумме:</p>
                
                <div style="margin: 20px 0;">
                    <h4>Пример данных:</h4>
                    <table style="width: 100%; background: #1e2436; border-radius: 8px; overflow: hidden;">
                        <thead>
                            <tr style="background: #2d3748;">
                                ${headers.map(h => `<th style="padding: 8px; text-align: left;">${h}</th>`).join('')}
                            <tr>
                        </thead>
                        <tbody>
                            ${sampleRows.map(row => `
                                <tr>
                                    ${row.map(cell => `<td style="padding: 8px; border-top: 1px solid #2d3748;">${cell || ''}</td>`).join('')}
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                </div>
                
                <div style="display: grid; gap: 15px;">
                    <div>
                        <label>Колонка с датой:</label>
                        <select id="mappingDate" class="form-control" style="width: 100%; padding: 8px; background: #2d3748; border: 1px solid #4a5568; color: #fff; border-radius: 6px;">
                            <option value="">-- Выберите колонку --</option>
                            ${headers.map((h, idx) => `<option value="${idx}">${h}</option>`).join('')}
                        </select>
                    </div>
                    <div>
                        <label>Колонка с описанием:</label>
                        <select id="mappingDescription" class="form-control" style="width: 100%; padding: 8px; background: #2d3748; border: 1px solid #4a5568; color: #fff; border-radius: 6px;">
                            <option value="">-- Выберите колонку --</option>
                            ${headers.map((h, idx) => `<option value="${idx}">${h}</option>`).join('')}
                        </select>
                    </div>
                    <div>
                        <label>Колонка с суммой:</label>
                        <select id="mappingAmount" class="form-control" style="width: 100%; padding: 8px; background: #2d3748; border: 1px solid #4a5568; color: #fff; border-radius: 6px;">
                            <option value="">-- Выберите колонку --</option>
                            ${headers.map((h, idx) => `<option value="${idx}">${h}</option>`).join('')}
                        </select>
                    </div>
                </div>
                
                <div class="form-actions" style="display: flex; gap: 10px; justify-content: flex-end; margin-top: 20px;">
                    <button class="btn btn-secondary" onclick="this.closest('.modal').remove()">Отмена</button>
                    <button class="btn btn-primary" onclick="submitColumnMapping('${fileId}', this.closest('.modal'))">
                        <i class="fas fa-check"></i> Обработать
                    </button>
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
}

async function submitColumnMapping(fileId, modalElement) {
    const mapping = {
        date: document.getElementById('mappingDate').value,
        description: document.getElementById('mappingDescription').value,
        amount: document.getElementById('mappingAmount').value
    };
    
    if (mapping.date === '' || mapping.description === '' || mapping.amount === '') {
        showNotification('Пожалуйста, выберите все колонки', 'warning');
        return;
    }
    
    console.log('📤 Отправка сопоставления:', mapping);
    
    try {
        const response = await fetch(SERVER_URL + '/upload-with-mapping', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                filename: fileId,
                mapping: mapping,
                userId: currentUserId
            })
        });
        
        const result = await response.json();
        
        if (!response.ok) {
            throw new Error(result.error || 'Ошибка обработки');
        }
        
        if (result.success) {
            financeData.kaspi.transactions = [];
            financeData.kaspi.connected = true;
            
            const newTransactions = result.transactions.map(tx => ({
                ...tx,
                id: tx.id || `tx_${Date.now()}_${Math.random()}`,
                bank: 'kaspi',
                bankName: 'Kaspi Bank',
                accountId: financeData.kaspi.accounts[0].id,
                accountName: financeData.kaspi.accounts[0].name,
                currency: financeData.kaspi.accounts[0].currency,
                amount: parseFloat(tx.amount) || 0,
                isoDate: tx.isoDate || (tx.date ? new Date(tx.date.split('.').reverse().join('-')).toISOString().split('T')[0] : new Date().toISOString().split('T')[0])
            }));
            
            financeData.kaspi.transactions.push(...newTransactions);
            
            if (!financeData.kaspi.files) {
                financeData.kaspi.files = [];
            }
            financeData.kaspi.files.push(result.fileInfo);
            
            const targetAccount = financeData.kaspi.accounts[0];
            targetAccount.transactions = financeData.kaspi.transactions;
            targetAccount.income = result.summary.totalIncome;
            targetAccount.expense = result.summary.totalExpense;
            targetAccount.balance = result.summary.totalIncome - result.summary.totalExpense;
            
            saveToStorage();
            updateAnalytics();
            renderBankList();
            renderAccounts();
            
            showNotification(`✅ Загружено ${result.transactions.length} транзакций`, 'success');
            updateAllMissionsProgress();
            
            if (modalElement) modalElement.remove();
            
            setTimeout(() => {
                showPage('analytics');
            }, 1000);
        } else {
            throw new Error(result.error || 'Ошибка обработки');
        }
        
    } catch (error) {
        console.error('❌ Ошибка:', error);
        showNotification(`Ошибка: ${error.message}`, 'error');
    }
}

// ============================================================================
// STORAGE FUNCTIONS
// ============================================================================

function loadFromStorage() {
    try {
        const savedGoals = localStorage.getItem('finapp_goals');
        if (savedGoals) goals = JSON.parse(savedGoals);
        
        const savedBalance = localStorage.getItem('finapp_balance');
        if (savedBalance) fincoinBalance = parseInt(savedBalance);
        
        const savedLang = localStorage.getItem('finapp_language');
        if (savedLang) currentLanguage = savedLang;
        
        const savedFinance = localStorage.getItem('finapp_finance');
        if (savedFinance) {
            const data = JSON.parse(savedFinance);
            Object.keys(data).forEach(bankId => {
                if (financeData[bankId]) {
                    financeData[bankId] = { ...financeData[bankId], ...data[bankId] };
                }
            });
        }
        
        const savedPayments = localStorage.getItem('finapp_payments');
        if (savedPayments) paymentCalendar = JSON.parse(savedPayments);
        
        const savedReminders = localStorage.getItem('finapp_reminders');
        if (savedReminders) reminders = JSON.parse(savedReminders);
        
        const savedTags = localStorage.getItem('finapp_tags');
        if (savedTags) transactionTags = JSON.parse(savedTags);
        
        const savedAvailableTags = localStorage.getItem('finapp_available_tags');
        if (savedAvailableTags) availableTags = JSON.parse(savedAvailableTags);
        
        loadMissionsState();
        loadPurchasedItems();
        
    } catch (e) {
        console.warn('Ошибка загрузки:', e);
    }
}

function saveToStorage() {
    try {
        localStorage.setItem('finapp_goals', JSON.stringify(goals));
        localStorage.setItem('finapp_balance', fincoinBalance.toString());
        localStorage.setItem('finapp_language', currentLanguage);
        
        const saveData = {};
        Object.keys(financeData).forEach(bankId => {
            saveData[bankId] = {
                connected: financeData[bankId].connected,
                files: financeData[bankId].files || [],
                transactions: (financeData[bankId].transactions || []).slice(-500),
                accounts: financeData[bankId].accounts
            };
        });
        localStorage.setItem('finapp_finance', JSON.stringify(saveData));
        
        saveMissionsState();
        savePurchasedItems();
        
        localStorage.setItem('finapp_payments', JSON.stringify(paymentCalendar));
        localStorage.setItem('finapp_reminders', JSON.stringify(reminders));
        localStorage.setItem('finapp_tags', JSON.stringify(transactionTags));
        localStorage.setItem('finapp_available_tags', JSON.stringify(availableTags));
        
    } catch (e) {
        console.warn('Ошибка сохранения:', e);
    }
}

function loadMissionsState() {
    const saved = localStorage.getItem('finapp_missions_state');
    if (saved) {
        try {
            const savedState = JSON.parse(saved);
            missionsState = {
                ...missionsState,
                ...savedState
            };
        } catch (e) {
            console.warn('Ошибка загрузки миссий:', e);
        }
    }
}

function saveMissionsState() {
    localStorage.setItem('finapp_missions_state', JSON.stringify({
        availableMissions: missionsState.availableMissions,
        completedMissions: missionsState.completedMissions,
        userLevel: missionsState.userLevel,
        userXP: missionsState.userXP,
        totalXPEarned: missionsState.totalXPEarned,
        totalFinCoinEarned: missionsState.totalFinCoinEarned,
        achievements: missionsState.achievements
    }));
}

// ============================================================================
// UI FUNCTIONS
// ============================================================================

function updateUI() {
    document.querySelectorAll('[data-translate]').forEach(el => {
        const key = el.dataset.translate;
        if (translations[currentLanguage] && translations[currentLanguage][key]) {
            el.textContent = translations[currentLanguage][key];
        }
    });
    
    document.querySelectorAll('[data-translate-placeholder]').forEach(el => {
        const key = el.dataset.translatePlaceholder;
        if (translations[currentLanguage] && translations[currentLanguage][key]) {
            el.placeholder = translations[currentLanguage][key];
        }
    });
    
    document.querySelectorAll('#languageSelect, #profileLanguage').forEach(select => {
        if (select) select.value = currentLanguage;
    });
    
    updateFincoinDisplay();
    renderGoals();
}

function updateFincoinDisplay() {
    document.querySelectorAll('#fincoinCount, .fincoin-amount, #profileFincoin, .shop-amount, #shopBalance, #missionsFincoinAmount, #fincoinBalanceDisplay').forEach(el => {
        if (el) el.textContent = fincoinBalance;
    });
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

function showPage(pageName) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    document.getElementById(`${pageName}-page`)?.classList.add('active');
    
    document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
    document.querySelector(`.nav-item[data-page="${pageName}"]`)?.classList.add('active');
    
    if (pageName === 'analytics') {
        updateAnalytics();
        localStorage.setItem('analytics_viewed', 'true');
    } else if (pageName === 'banks') {
        renderBankList();
        renderAccounts();
    } else if (pageName === 'missions') {
        updateMissionsUI();
    } else if (pageName === 'calendar') {
        renderCalendar();
    } else if (pageName === 'reminders') {
        renderReminders();
    } else if (pageName === 'ai-chat') {
        renderChatModern();
    } else if (pageName === 'profile') {
        renderExchangeRates();
        renderMyItems();
    }
}

function closeAllModals() {
    document.querySelectorAll('.modal').forEach(m => m.classList.remove('active'));
}

function initUserSession() {
    const savedId = localStorage.getItem('finapp_user_id');
    if (savedId) {
        currentUserId = savedId;
    } else {
        currentUserId = `user_${Date.now()}`;
        localStorage.setItem('finapp_user_id', currentUserId);
    }
}

function resetData() {
    if (!confirm('Все данные будут удалены. Продолжить?')) return;
    
    fincoinBalance = 0;
    goals = [];
    purchasedItems = [];
    activeBoosters = [];
    activeIcon = null;
    activePet = null;
    activeEmote = null;
    
    missionsState = {
        availableMissions: [],
        completedMissions: [],
        userLevel: 1,
        userXP: 0,
        totalXPEarned: 0,
        totalFinCoinEarned: 0,
        achievements: []
    };
    
    localStorage.removeItem('finapp_goals');
    localStorage.removeItem('finapp_balance');
    localStorage.removeItem('finapp_missions_state');
    localStorage.removeItem('finapp_purchased_items');
    localStorage.removeItem('finapp_boosters');
    localStorage.removeItem('finapp_finance');
    localStorage.removeItem('finapp_active_theme');
    localStorage.removeItem('finapp_active_icon');
    localStorage.removeItem('finapp_active_pet');
    localStorage.removeItem('finapp_active_emote');
    
    applyTheme(null);
    
    initMissions();
    updateUI();
    renderBankList();
    renderAccounts();
    updateAnalytics();
    renderAchievements();
    renderMyItems();
    
    showNotification('Данные сброшены', 'info');
}

// ============================================================================
// ONBOARDING
// ============================================================================

function initOnboarding() {
    if (!localStorage.getItem('onboarding_completed')) {
        setTimeout(showOnboarding, 1000);
    }
    setupOnboardingListeners();
}

function showOnboarding() {
    const modal = document.getElementById('onboardingModal');
    if (!modal) return;
    currentOnboardingSlide = 1;
    updateOnboardingSlide();
    modal.classList.add('active');
}

let currentOnboardingSlide = 1;
const totalOnboardingSlides = 5;

function setupOnboardingListeners() {
    const prevBtn = document.getElementById('onboardingPrevBtn');
    const nextBtn = document.getElementById('onboardingNextBtn');
    const skipBtn = document.getElementById('onboardingSkipBtn');
    const startBtn = document.getElementById('onboardingStartBtn');
    const closeBtn = document.querySelector('.onboarding-close');
    
    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            if (currentOnboardingSlide > 1) {
                currentOnboardingSlide--;
                updateOnboardingSlide();
            }
        });
    }
    
    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            if (currentOnboardingSlide < totalOnboardingSlides) {
                currentOnboardingSlide++;
                updateOnboardingSlide();
            } else {
                completeOnboarding();
            }
        });
    }
    
    if (skipBtn) skipBtn.addEventListener('click', completeOnboarding);
    if (startBtn) startBtn.addEventListener('click', completeOnboarding);
    if (closeBtn) closeBtn.addEventListener('click', completeOnboarding);
    
    document.querySelectorAll('.dot').forEach(dot => {
        dot.addEventListener('click', function() {
            currentOnboardingSlide = parseInt(this.dataset.slide);
            updateOnboardingSlide();
        });
    });
}

function updateOnboardingSlide() {
    document.querySelectorAll('.onboarding-slide').forEach(s => s.classList.remove('active'));
    document.querySelector(`.onboarding-slide[data-slide="${currentOnboardingSlide}"]`)?.classList.add('active');
    
    document.querySelectorAll('.dot').forEach(d => d.classList.remove('active'));
    document.querySelector(`.dot[data-slide="${currentOnboardingSlide}"]`)?.classList.add('active');
    
    const prevBtn = document.getElementById('onboardingPrevBtn');
    const nextBtn = document.getElementById('onboardingNextBtn');
    const startBtn = document.getElementById('onboardingStartBtn');
    const skipBtn = document.getElementById('onboardingSkipBtn');
    
    if (prevBtn) prevBtn.disabled = currentOnboardingSlide === 1;
    
    if (currentOnboardingSlide === totalOnboardingSlides) {
        if (nextBtn) nextBtn.style.display = 'none';
        if (startBtn) startBtn.style.display = 'inline-flex';
        if (skipBtn) skipBtn.style.display = 'none';
    } else {
        if (nextBtn) nextBtn.style.display = 'inline-flex';
        if (startBtn) startBtn.style.display = 'none';
        if (skipBtn) skipBtn.style.display = 'inline-flex';
    }
}

function completeOnboarding() {
    const modal = document.getElementById('onboardingModal');
    if (modal) modal.classList.remove('active');
    localStorage.setItem('onboarding_completed', 'true');
    showNotification('Добро пожаловать в FinanceMind!', 'success');
}

// ============================================================================
// EVENT LISTENERS AND APP INITIALIZATION
// ============================================================================

function setupEventListeners() {
    console.log('🔧 Настройка обработчиков событий...');
    
    document.querySelectorAll('.nav-item').forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            showPage(this.dataset.page);
        });
    });
    
    document.querySelectorAll('[data-page="missions"]').forEach(el => {
        el.addEventListener('click', function(e) {
            e.preventDefault();
            showPage('missions');
        });
    });
    
    const addGoalBtn = document.getElementById('addGoalBtn');
    if (addGoalBtn) {
        addGoalBtn.addEventListener('click', () => {
            document.getElementById('addGoalModal').classList.add('active');
        });
    }
    
    const goalForm = document.getElementById('goalForm');
    if (goalForm) {
        goalForm.addEventListener('submit', (e) => {
            e.preventDefault();
            addGoal();
        });
    }
    
    document.querySelectorAll('.close-modal').forEach(btn => {
        btn.addEventListener('click', closeAllModals);
    });
    
    document.querySelectorAll('.modal').forEach(modal => {
        modal.addEventListener('click', function(e) {
            if (e.target === this) closeAllModals();
        });
    });
    
    const languageSelect = document.getElementById('languageSelect');
    if (languageSelect) {
        languageSelect.addEventListener('change', function() {
            currentLanguage = this.value;
            updateUI();
            saveToStorage();
        });
    }
    
    const profileLanguage = document.getElementById('profileLanguage');
    if (profileLanguage) {
        profileLanguage.addEventListener('change', function() {
            currentLanguage = this.value;
            updateUI();
            saveToStorage();
        });
    }
    
    const dateFilter = document.getElementById('dateFilter');
    if (dateFilter) {
        dateFilter.addEventListener('change', function() {
            currentDateFilter = this.value;
            const customRange = document.getElementById('customDateRange');
            if (customRange) {
                customRange.style.display = this.value === 'custom' ? 'block' : 'none';
            }
            updateAnalytics();
        });
    }
    
    const typeFilter = document.getElementById('typeFilter');
    if (typeFilter) {
        typeFilter.addEventListener('change', function() {
            currentTypeFilter = this.value;
            updateAnalytics();
        });
    }
    
    const applyDateRange = document.getElementById('applyDateRange');
    if (applyDateRange) {
        applyDateRange.addEventListener('click', function() {
            const start = document.getElementById('startDate').value;
            const end = document.getElementById('endDate').value;
            if (start && end) {
                currentPeriod = { start, end, type: 'custom' };
                updateAnalytics();
            }
        });
    }
    
    const searchOperations = document.getElementById('searchOperations');
    if (searchOperations) {
        searchOperations.addEventListener('input', function() {
            updateAnalytics();
        });
    }
    
    const openShopBtn = document.getElementById('openShopBtn');
    if (openShopBtn) {
        openShopBtn.addEventListener('click', () => {
            const modal = document.getElementById('shopModal');
            if (modal) {
                renderShopItems();
                modal.classList.add('active');
            }
        });
    }
    
    const shopClose = document.querySelector('.shop-close');
    if (shopClose) {
        shopClose.addEventListener('click', () => {
            document.getElementById('shopModal').classList.remove('active');
        });
    }
    
    document.querySelectorAll('.shop-cat-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            document.querySelectorAll('.shop-cat-btn').forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            filterShopItems(this.dataset.cat);
        });
    });
    
    const shopSearchInput = document.getElementById('shopSearchInput');
    if (shopSearchInput) {
        shopSearchInput.addEventListener('input', () => {
            renderShopItems(document.querySelector('.shop-cat-btn.active')?.dataset.cat || 'all');
        });
    }
    
    const shopSortSelect = document.getElementById('shopSortSelect');
    if (shopSortSelect) {
        shopSortSelect.addEventListener('change', () => {
            renderShopItems(document.querySelector('.shop-cat-btn.active')?.dataset.cat || 'all');
        });
    }
    
    const resetDataBtn = document.getElementById('resetDataBtn');
    if (resetDataBtn) {
        resetDataBtn.addEventListener('click', resetData);
    }
    
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', () => {
            document.querySelector('.nav-menu').classList.toggle('active');
        });
    }
    
    const showHistoryBtn = document.getElementById('showHistoryBtn');
    if (showHistoryBtn) {
        showHistoryBtn.addEventListener('click', showUploadHistory);
    }
    
    const showOnboardingAgain = document.getElementById('showOnboardingAgain');
    if (showOnboardingAgain) {
        showOnboardingAgain.addEventListener('click', showOnboarding);
    }
    
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            currentMissionFilter = this.dataset.filter;
            renderMissionsPage();
        });
    });
    
    const sendMessageBtn = document.getElementById('sendMessageBtnModern');
    if (sendMessageBtn) {
        sendMessageBtn.addEventListener('click', sendMessageModern);
    }
    
    const chatInput = document.getElementById('chatInputModern');
    if (chatInput) {
        chatInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                sendMessageModern();
            }
        });
    }
    
    const clearChatBtn = document.getElementById('clearChatBtn');
    if (clearChatBtn) {
        clearChatBtn.addEventListener('click', clearChat);
    }
    
    const attachFileBtn = document.getElementById('attachFileBtn');
    if (attachFileBtn) {
        attachFileBtn.addEventListener('click', function() {
            showNotification('Функция загрузки файлов будет доступна в следующем обновлении', 'info');
        });
    }
    
    setupChatSuggestions();
    
    console.log('✅ Обработчики событий настроены');
}

function showUploadHistory() {
    const allFiles = Object.values(financeData).flatMap(b => b.files || []);
    
    if (allFiles.length === 0) {
        showNotification('Нет загруженных файлов', 'info');
        return;
    }
    
    const modal = document.createElement('div');
    modal.className = 'modal active';
    modal.innerHTML = `
        <div class="modal-content" style="max-width: 600px;">
            <div class="modal-header">
                <h2><i class="fas fa-history"></i> История загрузок</h2>
                <button class="close-modal" onclick="this.closest('.modal').remove()">&times;</button>
            </div>
            <div class="modal-body">
                ${allFiles.map(file => `
                    <div style="padding: 10px; background: #1e2436; border-radius: 8px; margin-bottom: 10px;">
                        <div><strong>${file.name}</strong></div>
                        <div style="color: #888; font-size: 12px;">Дата: ${new Date(file.uploadedAt).toLocaleString()}</div>
                        <div style="color: #888; font-size: 12px;">Транзакций: ${file.transactionCount}</div>
                        <div style="color: #10b981; font-size: 12px;">Доходы: ${formatCurrency(file.income)}</div>
                        <div style="color: #ef4444; font-size: 12px;">Расходы: ${formatCurrency(file.expense)}</div>
                    </div>
                `).join('')}
            </div>
        </div>
    `;
    document.body.appendChild(modal);
}

// ============================================================================
// APP INITIALIZATION
// ============================================================================

async function initApp() {
    console.log('🚀 Запуск FinanceMind с исправленным серверным парсингом (без мок-данных)...');
    
    loadFromStorage();
    initUserSession();
    
    initMissions();
    initCharts();
    initCarousel();
    initOnboarding();
    initShop();
    
    renderCalendar();
    renderReminders();
    renderExchangeRates();
    renderChatModern();
    
    setupEventListeners();
    setupFileUpload();
    
    updateUI();
    updateFincoinDisplay();
    renderBankList();
    renderAccounts();
    renderAchievements();
    renderPurchasedThemes();
    renderMyItems();
    
    showPage('home');
    
    console.log('✅ Приложение инициализировано с корректным парсингом файлов');
    console.log('📁 Используйте кнопку "Выбрать файл" на странице Банки для загрузки файлов');
    console.log('📄 Поддерживаемые форматы: CSV, XLSX, PDF');
    console.log('⚠️ НЕТ МОК-ДАННЫХ - отображаются только реальные транзакции из загруженных файлов');
    
    setTimeout(() => {
        if (purchasedItems.includes('fun_pet_dragon') && localStorage.getItem('finapp_dragon_active') === 'true') {
            activatePetDragon();
        }
    }, 2000);
}

// ============================================================================
// ДОПОЛНИТЕЛЬНЫЙ ФУНКЦИОНАЛ МАГАЗИНА И ДРАКОНА
// ============================================================================

function activateShopItem(itemId) {
    if (!purchasedItems.includes(itemId)) {
        showNotification('Сначала купите этот предмет!', 'warning');
        return false;
    }
    
    const item = SHOP_ITEMS.find(i => i.id === itemId);
    if (!item) return false;
    
    switch(item.category) {
        case 'themes':
            if (item.themeClass) {
                applyTheme(item.themeClass);
                showNotification(`✨ Тема "${item.name}" активирована!`, 'success');
            }
            break;
        case 'icons':
            applyIcon(itemId);
            break;
        case 'fun':
            if (item.id === 'fun_pet_dragon') {
                activatePetDragon();
                showNotification(`🐉 Питомец "${item.name}" активирован!`, 'success');
            } else if (item.id === 'fun_dance_emote') {
                applyEmote(itemId);
            } else {
                showNotification(`🎉 "${item.name}" готов к использованию!`, 'success');
            }
            break;
        default:
            showNotification(`"${item.name}" можно использовать в соответствующем разделе`, 'info');
    }
    
    renderMyItems();
    renderShopItems(document.querySelector('.shop-cat-btn.active')?.dataset.cat || 'all');
    return true;
}

let dragonActive = false;
let dragonAnimationId = null;
let mouseX = window.innerWidth / 2;
let mouseY = window.innerHeight / 2;
let dragonX = window.innerWidth / 2;
let dragonY = window.innerHeight / 2;

function activatePetDragon() {
    if (dragonActive) return;
    
    dragonActive = true;
    localStorage.setItem('finapp_dragon_active', 'true');
    
    const dragon = document.createElement('div');
    dragon.id = 'petDragon';
    dragon.innerHTML = `
        <div class="dragon-container">
            <i class="fas fa-dragon" style="font-size: 48px; color: #f59e0b; filter: drop-shadow(0 0 10px rgba(245,158,11,0.5));"></i>
            <div class="dragon-wing left">🪽</div>
            <div class="dragon-wing right">🪽</div>
        </div>
    `;
    dragon.style.cssText = `
        position: fixed;
        left: 0;
        top: 0;
        z-index: 9999;
        pointer-events: none;
        transition: transform 0.05s linear;
        filter: drop-shadow(0 0 5px rgba(0,0,0,0.3));
    `;
    document.body.appendChild(dragon);
    
    const style = document.createElement('style');
    style.textContent = `
        .dragon-container {
            position: relative;
            animation: dragonFloat 1s ease-in-out infinite;
        }
        .dragon-wing {
            position: absolute;
            top: -5px;
            font-size: 20px;
            opacity: 0.8;
            animation: wingFlap 0.3s ease-in-out infinite;
        }
        .dragon-wing.left {
            left: -15px;
            transform: rotate(-30deg);
        }
        .dragon-wing.right {
            right: -15px;
            transform: rotate(30deg);
        }
        @keyframes dragonFloat {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(-5px); }
        }
        @keyframes wingFlap {
            0%, 100% { transform: rotate(-30deg) scale(1); }
            50% { transform: rotate(-45deg) scale(0.9); }
        }
        .dragon-wing.right {
            animation: wingFlapRight 0.3s ease-in-out infinite;
        }
        @keyframes wingFlapRight {
            0%, 100% { transform: rotate(30deg) scale(1); }
            50% { transform: rotate(45deg) scale(0.9); }
        }
    `;
    document.head.appendChild(style);
    
    document.addEventListener('mousemove', function(e) {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });
    
    function animateDragon() {
        if (!dragonActive) return;
        
        dragonX = dragonX + (mouseX - dragonX) * 0.08;
        dragonY = dragonY + (mouseY - dragonY) * 0.08;
        
        const dragonEl = document.getElementById('petDragon');
        if (dragonEl) {
            dragonEl.style.transform = `translate(${dragonX - 24}px, ${dragonY - 24}px)`;
            
            const angle = Math.atan2(mouseY - dragonY, mouseX - dragonX) * 180 / Math.PI;
            const container = dragonEl.querySelector('.dragon-container');
            if (container) {
                container.style.transform = `rotate(${angle + 90}deg)`;
            }
        }
        
        dragonAnimationId = requestAnimationFrame(animateDragon);
    }
    
    animateDragon();
}

function deactivatePetDragon() {
    dragonActive = false;
    if (dragonAnimationId) {
        cancelAnimationFrame(dragonAnimationId);
        dragonAnimationId = null;
    }
    const dragon = document.getElementById('petDragon');
    if (dragon) dragon.remove();
    localStorage.removeItem('finapp_dragon_active');
}

document.addEventListener('DOMContentLoaded', function() {
    console.log('📄 DOM загружен, инициализация...');
    initApp();
});

window.addEventListener('load', function() {
    console.log('📄 Страница полностью загружена');
    setTimeout(function() {
        console.log('🔄 Повторная инициализация обработчиков...');
        setupFileUpload();
    }, 1000);
});
// ============================================================================
// ФИКС СКРОЛЛА В МАГАЗИНЕ
// ============================================================================

// Функция для принудительного включения скролла в магазине при открытии
function fixShopScroll() {
    const shopModal = document.getElementById('shopModal');
    if (!shopModal) return;
    
    // Наблюдатель за появлением модального окна
    const observer = new MutationObserver(function(mutations) {
        mutations.forEach(function(mutation) {
            if (mutation.attributeName === 'class') {
                if (shopModal.classList.contains('active')) {
                    // Когда магазин открыт, убеждаемся что скролл работает
                    setTimeout(function() {
                        const grid = document.querySelector('#shopModal .shop-items-grid');
                        if (grid) {
                            // Принудительно устанавливаем стили для скролла
                            grid.style.overflowY = 'auto';
                            grid.style.maxHeight = 'calc(90vh - 200px)';
                            console.log('✅ Скролл в магазине активирован');
                        }
                    }, 100);
                }
            }
        });
    });
    
    observer.observe(shopModal, { attributes: true });
}

// Вызываем фикс после загрузки страницы
document.addEventListener('DOMContentLoaded', function() {
    fixShopScroll();
});

// Перехватываем клик по кнопке "Магазин"
document.addEventListener('click', function(e) {
    const shopBtn = e.target.closest('#openShopBtn');
    if (shopBtn) {
        setTimeout(function() {
            const grid = document.querySelector('#shopModal .shop-items-grid');
            if (grid) {
                grid.style.overflowY = 'auto';
                grid.style.maxHeight = 'calc(90vh - 200px)';
            }
        }, 100);
    }
});
window.claimMissionReward = claimMissionReward;
window.showManualBankSelection = showManualBankSelection;
window.editCategory = editCategory;
window.selectCategory = selectCategory;
window.getCategoryColor = getCategoryColor;
window.filterShopItems = filterShopItems;
window.applyThemeFromShop = applyThemeFromShop;
window.updateAllMissionsProgress = updateAllMissionsProgress;
window.setupFileUpload = setupFileUpload;
window.togglePaymentPaid = togglePaymentPaid;
window.addPayment = addPayment;
window.saveNewPayment = saveNewPayment;
window.addReminder = addReminder;
window.saveNewReminder = saveNewReminder;
window.toggleReminder = toggleReminder;
window.deleteReminder = deleteReminder;
window.addTagsToTransaction = addTagsToTransaction;
window.toggleTag = toggleTag;
window.createNewTag = createNewTag;
window.sendMessageModern = sendMessageModern;
window.clearChat = clearChat;
window.changeMonth = changeMonth;
window.changeYear = changeYear;
window.toggleCalendarView = toggleCalendarView;
window.goToMonth = goToMonth;
window.showDayDetails = showDayDetails;
window.addPaymentForDate = addPaymentForDate;
window.addReminderForDate = addReminderForDate;
window.applyIcon = applyIcon;
window.applyPet = applyPet;
window.applyEmote = applyEmote;
window.useBooster = useBooster;
window.useUtility = useUtility;
window.useFunItem = useFunItem;
window.showConfetti = showConfetti;
window.showEmote = showEmote;
window.skipMission = skipMission;
window.boostGoal = boostGoal;
window.activateShopItem = activateShopItem;
window.activatePetDragon = activatePetDragon;
window.deactivatePetDragon = deactivatePetDragon;
window.buyShopItem = buyShopItem;

console.log('✅ Скрипт полностью загружен с корректным серверным парсингом (БЕЗ МОК-ДАННЫХ)');
console.log('⚠️ Отображаются только РЕАЛЬНЫЕ транзакции из загруженных файлов');
console.log('🐉 Дракон готов следовать за курсором после покупки и активации!');
console.log('🛒 КНОПКИ "КУПИТЬ" ТЕПЕРЬ ИМЕЮТ ПРИНУДИТЕЛЬНЫЕ СТИЛИ ДЛЯ ОТОБРАЖЕНИЯ!');