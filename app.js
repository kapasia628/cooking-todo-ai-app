/* ==========================================
   RECIPE DATABASE (DYNAMIC RULES ENGINE)
   ========================================== */
const RECIPES_DB = {
  // Breakfasts
  breakfasts: [
    {
      id: 'b1',
      title: 'Avocado Toast & Poached Egg',
      diet: ['standard', 'vegetarian', 'gluten-free'],
      type: ['workday', 'workout'],
      baseCost: 3.50,
      calories: 320,
      prepTime: '10 mins',
      difficulty: 'Easy',
      bgImg: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?w=500&auto=format&fit=crop&q=60',
      ingredients: [
        { name: 'Avocado', amount: 0.5, unit: 'pc', category: 'Produce' },
        { name: 'Eggs', amount: 1, unit: 'pc', category: 'Proteins' },
        { name: 'Gluten-Free Bread', amount: 2, unit: 'slices', category: 'Grains' },
        { name: 'Cherry Tomatoes', amount: 5, unit: 'pcs', category: 'Produce' }
      ],
      steps: [
        'Toast the bread slices until golden brown.',
        'Mash avocado with a pinch of salt and lemon juice, then spread on toast.',
        'Poach or fry the egg to your liking and place on top.',
        'Garnish with halved cherry tomatoes and black pepper.'
      ]
    },
    {
      id: 'b2',
      title: 'Banana Berry Oatmeal Bowl',
      diet: ['standard', 'vegetarian', 'vegan', 'gluten-free'],
      type: ['workday', 'lazy'],
      baseCost: 2.00,
      calories: 280,
      prepTime: '8 mins',
      difficulty: 'Easy',
      bgImg: 'https://images.unsplash.com/photo-1517881917430-e70dfb3610aa?w=500&auto=format&fit=crop&q=60',
      ingredients: [
        { name: 'Rolled Oats', amount: 50, unit: 'g', category: 'Grains' },
        { name: 'Almond Milk', amount: 200, unit: 'ml', category: 'Pantry' },
        { name: 'Banana', amount: 1, unit: 'pc', category: 'Produce' },
        { name: 'Mixed Berries', amount: 40, unit: 'g', category: 'Produce' }
      ],
      steps: [
        'Combine oats and almond milk in a pot.',
        'Simmer over medium heat for 5 minutes, stirring occasionally.',
        'Pour into a bowl and top with sliced bananas and berries.'
      ]
    },
    {
      id: 'b3',
      title: 'Keto Bacon & Spinach Omelette',
      diet: ['standard', 'keto'],
      type: ['workout', 'weekend'],
      baseCost: 4.50,
      calories: 420,
      prepTime: '12 mins',
      difficulty: 'Medium',
      bgImg: 'https://images.unsplash.com/photo-1494597564530-871f2b93ac55?w=500&auto=format&fit=crop&q=60',
      ingredients: [
        { name: 'Eggs', amount: 3, unit: 'pcs', category: 'Proteins' },
        { name: 'Bacon Strips', amount: 2, unit: 'pcs', category: 'Proteins' },
        { name: 'Baby Spinach', amount: 30, unit: 'g', category: 'Produce' },
        { name: 'Cheddar Cheese', amount: 30, unit: 'g', category: 'Dairy' }
      ],
      steps: [
        'Cook bacon in a pan until crispy, then chop into bits.',
        'Whisk eggs in a bowl with a pinch of salt.',
        'Pour eggs into the pan, add spinach and bacon bits.',
        'Fold in half once the bottom sets and sprinkle cheddar cheese inside.'
      ]
    },
    {
      id: 'b4',
      title: 'Stuffed Blueberry French Toast',
      diet: ['standard', 'vegetarian'],
      type: ['weekend', 'festive'],
      baseCost: 5.50,
      calories: 510,
      prepTime: '20 mins',
      difficulty: 'Medium',
      bgImg: 'https://images.unsplash.com/photo-1484723091739-30a097e8f929?w=500&auto=format&fit=crop&q=60',
      ingredients: [
        { name: 'Brioche Bread', amount: 2, unit: 'thick slices', category: 'Grains' },
        { name: 'Cream Cheese', amount: 40, unit: 'g', category: 'Dairy' },
        { name: 'Blueberries', amount: 50, unit: 'g', category: 'Produce' },
        { name: 'Maple Syrup', amount: 20, unit: 'ml', category: 'Pantry' }
      ],
      steps: [
        'Slice a pocket into bread slices and stuff with cream cheese and half the blueberries.',
        'Whisk an egg with a splash of milk and dip the stuffed bread.',
        'Pan-fry in butter for 3-4 minutes on each side.',
        'Serve hot topped with remaining berries and maple syrup.'
      ]
    }
  ],

  // Lunches
  lunches: [
    {
      id: 'l1',
      title: 'Quinoa Veggie Harvest Bowl',
      diet: ['standard', 'vegetarian', 'vegan', 'gluten-free'],
      type: ['workday', 'workout'],
      baseCost: 4.80,
      calories: 450,
      prepTime: '15 mins',
      difficulty: 'Easy',
      bgImg: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=500&auto=format&fit=crop&q=60',
      ingredients: [
        { name: 'Quinoa', amount: 60, unit: 'g', category: 'Grains' },
        { name: 'Chickpeas', amount: 100, unit: 'g', category: 'Proteins' },
        { name: 'Cucumber', amount: 0.5, unit: 'pc', category: 'Produce' },
        { name: 'Tahini Paste', amount: 15, unit: 'g', category: 'Pantry' }
      ],
      steps: [
        'Rinse and boil quinoa in salted water for 12 minutes.',
        'Drain chickpeas and chop cucumbers.',
        'Arrange quinoa, chickpeas, and cucumbers in a bowl.',
        'Drizzle with tahini paste mixed with a squeeze of lemon juice.'
      ]
    },
    {
      id: 'l2',
      title: 'Premium Smoked Salmon Salad',
      diet: ['standard', 'keto', 'gluten-free'],
      type: ['weekend', 'festive'],
      baseCost: 9.50,
      calories: 380,
      prepTime: '10 mins',
      difficulty: 'Easy',
      bgImg: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500&auto=format&fit=crop&q=60',
      ingredients: [
        { name: 'Smoked Salmon', amount: 100, unit: 'g', category: 'Proteins' },
        { name: 'Mixed Greens', amount: 80, unit: 'g', category: 'Produce' },
        { name: 'Olive Oil', amount: 15, unit: 'ml', category: 'Pantry' },
        { name: 'Feta Cheese', amount: 30, unit: 'g', category: 'Dairy' }
      ],
      steps: [
        'Wash and dry the mixed greens.',
        'Toss greens with olive oil, lemon juice, and salt.',
        'Top with ribbons of smoked salmon and crumbled feta cheese.'
      ]
    },
    {
      id: 'l3',
      title: 'Simple Tomato Basil Pasta',
      diet: ['standard', 'vegetarian', 'vegan'],
      type: ['lazy', 'workday'],
      baseCost: 2.50,
      calories: 410,
      prepTime: '15 mins',
      difficulty: 'Easy',
      bgImg: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=500&auto=format&fit=crop&q=60',
      ingredients: [
        { name: 'Spaghetti Pasta', amount: 100, unit: 'g', category: 'Grains' },
        { name: 'Tomato Sauce', amount: 150, unit: 'ml', category: 'Pantry' },
        { name: 'Garlic Cloves', amount: 2, unit: 'pcs', category: 'Produce' },
        { name: 'Fresh Basil', amount: 10, unit: 'g', category: 'Produce' }
      ],
      steps: [
        'Cook spaghetti in boiling salted water for 9 minutes.',
        'Sauté minced garlic in olive oil, then add tomato sauce and simmer.',
        'Toss drained pasta in the sauce.',
        'Serve with torn fresh basil leaves on top.'
      ]
    }
  ],

  // Dinners
  dinners: [
    {
      id: 'd1',
      title: 'Garlic Butter Steak & Asparagus',
      diet: ['standard', 'keto', 'gluten-free'],
      type: ['weekend', 'workout', 'festive'],
      baseCost: 12.00,
      calories: 650,
      prepTime: '20 mins',
      difficulty: 'Medium',
      bgImg: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=500&auto=format&fit=crop&q=60',
      ingredients: [
        { name: 'Ribeye Steak', amount: 200, unit: 'g', category: 'Proteins' },
        { name: 'Butter', amount: 30, unit: 'g', category: 'Dairy' },
        { name: 'Asparagus Spears', amount: 100, unit: 'g', category: 'Produce' },
        { name: 'Garlic Cloves', amount: 3, unit: 'pcs', category: 'Produce' }
      ],
      steps: [
        'Season steak generously with salt and black pepper.',
        'Sear in a hot skillet for 3-4 minutes per side.',
        'Add butter and crushed garlic to pan, basting steak repeatedly.',
        'Remove steak to rest, then sauté asparagus in the remaining butter.'
      ]
    },
    {
      id: 'd2',
      title: 'Sweet Potato & Chickpea Curry',
      diet: ['standard', 'vegetarian', 'vegan', 'gluten-free'],
      type: ['workday', 'lazy'],
      baseCost: 3.20,
      calories: 480,
      prepTime: '25 mins',
      difficulty: 'Medium',
      bgImg: 'https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?w=500&auto=format&fit=crop&q=60',
      ingredients: [
        { name: 'Sweet Potato', amount: 150, unit: 'g', category: 'Produce' },
        { name: 'Coconut Milk', amount: 200, unit: 'ml', category: 'Pantry' },
        { name: 'Chickpeas', amount: 100, unit: 'g', category: 'Proteins' },
        { name: 'Curry Powder', amount: 10, unit: 'g', category: 'Pantry' }
      ],
      steps: [
        'Peel and cube the sweet potatoes.',
        'Sauté sweet potatoes and curry powder in a pot.',
        'Pour in coconut milk and rinsed chickpeas, simmer for 15 minutes.',
        'Ensure sweet potatoes are tender before serving.'
      ]
    },
    {
      id: 'd3',
      title: 'Pan-Seared Tofu & Broccoli Rice',
      diet: ['standard', 'vegetarian', 'vegan', 'keto', 'gluten-free'],
      type: ['workout', 'workday'],
      baseCost: 3.90,
      calories: 390,
      prepTime: '15 mins',
      difficulty: 'Easy',
      bgImg: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500&auto=format&fit=crop&q=60',
      ingredients: [
        { name: 'Firm Tofu', amount: 150, unit: 'g', category: 'Proteins' },
        { name: 'Broccoli Florets', amount: 120, unit: 'g', category: 'Produce' },
        { name: 'Soy Sauce', amount: 20, unit: 'ml', category: 'Pantry' },
        { name: 'Sesame Seeds', amount: 5, unit: 'g', category: 'Pantry' }
      ],
      steps: [
        'Press tofu to remove excess water, then slice into cubes.',
        'Pan-fry tofu cubes until crispy on all sides.',
        'Steam broccoli florets until bright green.',
        'Toss tofu and broccoli in soy sauce and sprinkle with sesame seeds.'
      ]
    }
  ]
};

/* ==========================================
   SUBSTITUTIONS INDEX
   ========================================== */
const SUBSTITUTIONS = [
  { item: 'Eggs', alt: 'Chia gel (1 tbsp seeds + 3 tbsp water) OR Applesauce' },
  { item: 'Milk', alt: 'Almond Milk OR Coconut Milk' },
  { item: 'Butter', alt: 'Coconut Oil OR Olive Oil' },
  { item: 'Gluten-Free Bread', alt: 'Sourdough Bread OR Lettuce wraps' },
  { item: 'Ribeye Steak', alt: 'Portobello Mushroom (Vegan) OR Chicken Breast' },
  { item: 'Soy Sauce', alt: 'Tamari (Gluten-Free) OR Coconut Aminos' },
  { item: 'Bacon Strips', alt: 'Tempeh Bacon (Vegan) OR Turkey Bacon' },
  { item: 'Cream Cheese', alt: 'Cashew cream cheese OR Greek Yogurt' },
  { item: 'Spaghetti Pasta', alt: 'Zucchini noodles (Keto) OR Chickpea pasta' }
];

/* ==========================================
   CURRENCY CONFIGURATION & CONVERSION RATES
   ========================================== */
const CURRENCY_MAP = {
  USD: { symbol: '$', rate: 1.0, step: 5, min: 10, max: 150, def: 45 },
  INR: { symbol: '₹', rate: 83.0, step: 200, min: 800, max: 12000, def: 3500 },
  EUR: { symbol: '€', rate: 0.92, step: 5, min: 10, max: 150, def: 40 },
  GBP: { symbol: '£', rate: 0.79, step: 5, min: 10, max: 150, def: 35 }
};

// Security XSS Sanitizer Helper
function sanitizeHTML(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

/* ==========================================
   STATE MANAGEMENT
   ========================================== */
let appState = {
  theme: 'light',
  dayType: 'weekend',
  dietPref: 'standard',
  currency: 'USD',
  currencySymbol: '$',
  currencyRate: 1.0,
  dailyBudget: 45,
  servings: 2,
  currentMeals: { breakfast: null, lunch: null, dinner: null },
  customCustomizerRules: [],
  activeCookingMeal: null,
  activeStepIndex: 0,
  cookingTimer: null,
  timerSecondsRemaining: 300,
  timerIsRunning: false,
  user: null,
  pantry: ['salt', 'pepper', 'water']
};

/* ==========================================
   PWA INSTALLATION SETUP
   ========================================== */
let deferredPrompt;
const installBtn = document.getElementById('pwa-install-btn');

window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  deferredPrompt = e;
  installBtn.classList.remove('hidden');
});

installBtn.addEventListener('click', async () => {
  if (deferredPrompt) {
    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === 'accepted') {
      console.log('User accepted the PWA install prompt');
    }
    deferredPrompt = null;
    installBtn.classList.add('hidden');
  }
});

// Register Service Worker
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./service-worker.js')
      .then((reg) => console.log('Service Worker Registered successfully', reg.scope))
      .catch((err) => console.log('Service Worker Registration Failed', err));
  });
}

// Load browser DB from localStorage
function loadStateDatabase() {
  const saved = localStorage.getItem('smartchef-app-state');
  if (saved) {
    try {
      const data = JSON.parse(saved);
      appState.dayType = data.dayType || 'weekend';
      appState.dietPref = data.dietPref || 'standard';
      appState.currency = data.currency || 'USD';
      appState.currencySymbol = data.currencySymbol || '$';
      appState.currencyRate = data.currencyRate || 1.0;
      appState.dailyBudget = data.dailyBudget || 45;
      appState.servings = data.servings || 2;
      
      // Update form values
      document.getElementById('day-type').value = appState.dayType;
      document.getElementById('diet-pref').value = appState.dietPref;
      document.getElementById('currency-pref').value = appState.currency;
      
      const config = CURRENCY_MAP[appState.currency];
      const budgetRange = document.getElementById('budget-range');
      budgetRange.min = config.min;
      budgetRange.max = config.max;
      budgetRange.step = config.step;
      budgetRange.value = appState.dailyBudget;
      document.getElementById('budget-val').textContent = `${appState.currencySymbol}${appState.dailyBudget}`;
      
      const portionInput = document.getElementById('portion-count');
      portionInput.value = appState.servings;
      document.getElementById('portion-val').textContent = `${appState.servings} Portion${appState.servings > 1 ? 's' : ''}`;
    } catch(e) {
      console.log('Error parsing local state DB', e);
    }
  }

  const savedUser = localStorage.getItem('smartchef-user');
  if (savedUser) {
    try {
      appState.user = JSON.parse(savedUser);
    } catch (e) {
      console.log('Error parsing user profile from database', e);
    }
  }

  const savedPantry = localStorage.getItem('smartchef-pantry');
  if (savedPantry) {
    try {
      appState.pantry = JSON.parse(savedPantry);
    } catch (e) {
      console.log('Error parsing pantry from database', e);
    }
  }
}

// Save state to browser local database
function saveStateDatabase() {
  const data = {
    dayType: appState.dayType,
    dietPref: appState.dietPref,
    currency: appState.currency,
    currencySymbol: appState.currencySymbol,
    currencyRate: appState.currencyRate,
    dailyBudget: appState.dailyBudget,
    servings: appState.servings
  };
  localStorage.setItem('smartchef-app-state', JSON.stringify(data));
  
  if (appState.user) {
    localStorage.setItem('smartchef-user', JSON.stringify(appState.user));
  } else {
    localStorage.removeItem('smartchef-user');
  }
  
  localStorage.setItem('smartchef-pantry', JSON.stringify(appState.pantry));
}

// Mobile tab routing controller
function initMobileTabs() {
  document.body.classList.add('tab-setup');
  
  const navBtns = document.querySelectorAll('.mobile-nav-btn');
  navBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      const targetBtn = e.currentTarget;
      const tab = targetBtn.getAttribute('data-tab');
      
      navBtns.forEach(b => b.classList.remove('active'));
      targetBtn.classList.add('active');
      
      document.body.classList.remove('tab-setup', 'tab-meals', 'tab-groceries');
      document.body.classList.add(`tab-${tab}`);
    });
  });
}

/* ==========================================
   APPLICATION LOGIC & INITIALIZATION
   ========================================== */
document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  loadStateDatabase();
  initMobileTabs();
  setupEventListeners();
  updateUserUI();
  renderPantryList();
  generateMealPlan();
  renderSubstitutions();
  
  // Show onboarding auth modal if not signed in and not skipped this session
  if (!appState.user && !sessionStorage.getItem('smartchef-auth-skipped')) {
    setTimeout(() => {
      showLoginModal();
    }, 1500);
  }
});

// Theme Logic
function initTheme() {
  const savedTheme = localStorage.getItem('smartchef-theme') || 'light';
  setTheme(savedTheme);
}

function setTheme(theme) {
  appState.theme = theme;
  const body = document.body;
  const themeToggle = document.getElementById('theme-toggle');
  
  const darkIcon = themeToggle.querySelector('.theme-icon-dark');
  const lightIcon = themeToggle.querySelector('.theme-icon-light');
  
  if (theme === 'dark') {
    body.classList.remove('light-theme');
    body.classList.add('dark-theme');
    darkIcon.classList.add('hidden');
    lightIcon.classList.remove('hidden');
  } else {
    body.classList.remove('dark-theme');
    body.classList.add('light-theme');
    lightIcon.classList.add('hidden');
    darkIcon.classList.remove('hidden');
  }
  localStorage.setItem('smartchef-theme', theme);
}

// Event Listeners
function setupEventListeners() {
  // Theme Toggle
  document.getElementById('theme-toggle').addEventListener('click', () => {
    const nextTheme = appState.theme === 'light' ? 'dark' : 'light';
    setTheme(nextTheme);
  });
  
  // Budget Slider
  const budgetRange = document.getElementById('budget-range');
  const budgetVal = document.getElementById('budget-val');
  budgetRange.addEventListener('input', (e) => {
    const val = parseInt(e.target.value);
    appState.dailyBudget = val;
    budgetVal.textContent = `${appState.currencySymbol}${val}`;
    updateBudgetHUD();
    saveStateDatabase(); // Save to local browser DB
  });

  // Currency Selector Preference
  document.getElementById('currency-pref').addEventListener('change', (e) => {
    const curr = e.target.value;
    const config = CURRENCY_MAP[curr];
    
    appState.currency = curr;
    appState.currencySymbol = config.symbol;
    appState.currencyRate = config.rate;
    appState.dailyBudget = config.def;
    
    // Dynamically adjust budget ranges based on currency selected
    budgetRange.min = config.min;
    budgetRange.max = config.max;
    budgetRange.step = config.step;
    budgetRange.value = config.def;
    budgetVal.textContent = `${config.symbol}${config.def}`;
    
    // Recalculate everything instantly
    renderMealPlan();
    updateBudgetHUD();
    saveStateDatabase(); // Save to local browser DB
  });
  
  // Portions Counts
  const portionInput = document.getElementById('portion-count');
  const portionVal = document.getElementById('portion-val');
  
  document.getElementById('portion-dec').addEventListener('click', () => {
    let val = parseInt(portionInput.value);
    if (val > 1) {
      val--;
      portionInput.value = val;
      appState.servings = val;
      portionVal.textContent = `${val} Portion${val > 1 ? 's' : ''}`;
      updatePortionScaling();
      saveStateDatabase(); // Save to local browser DB
    }
  });
  
  document.getElementById('portion-inc').addEventListener('click', () => {
    let val = parseInt(portionInput.value);
    if (val < 10) {
      val++;
      portionInput.value = val;
      appState.servings = val;
      portionVal.textContent = `${val} Portion${val > 1 ? 's' : ''}`;
      updatePortionScaling();
      saveStateDatabase(); // Save to local browser DB
    }
  });
  
  // Form submission
  document.getElementById('planner-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const dayType = document.getElementById('day-type').value;
    const dietPref = document.getElementById('diet-pref').value;
    
    appState.dayType = dayType;
    appState.dietPref = dietPref;
    
    generateMealPlan();
    saveStateDatabase(); // Save to local browser DB
  });
  
  // Custom Chef Chat input
  document.getElementById('chat-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const inputField = document.getElementById('chat-input');
    const rawMsg = inputField.value.trim();
    if (!rawMsg) return;
    
    // XSS Security Sanitization
    const sanitizedMsg = rawMsg.replace(/</g, "&lt;").replace(/>/g, "&gt;");
    
    appendChatMessage('user', sanitizedMsg);
    processCustomChefInstructions(sanitizedMsg);
    inputField.value = '';
  });
  
  // Substitution Search
  document.getElementById('sub-search').addEventListener('input', (e) => {
    const query = e.target.value.toLowerCase();
    renderSubstitutions(query);
  });
  
  // Modal Actions
  document.getElementById('close-cooking-btn').addEventListener('click', closeCookingMode);
  document.getElementById('modal-prev-btn').addEventListener('click', prevCookingStep);
  document.getElementById('modal-next-btn').addEventListener('click', nextCookingStep);
  document.getElementById('modal-speak-btn').addEventListener('click', speakCurrentStep);
  
  // Timer buttons
  document.getElementById('timer-toggle-btn').addEventListener('click', toggleCookingTimer);
  document.getElementById('timer-reset-btn').addEventListener('click', resetCookingTimer);
  
  // Print Grocery List
  document.getElementById('print-grocery-btn').addEventListener('click', printGroceryList);
  
  // Auth Triggers
  document.getElementById('header-login-btn').addEventListener('click', showLoginModal);
  document.getElementById('header-signout-btn').addEventListener('click', handleSignOut);
  document.getElementById('close-auth-btn').addEventListener('click', closeLoginModal);
  document.getElementById('auth-skip-btn').addEventListener('click', closeLoginModal);
  
  document.getElementById('auth-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('auth-email').value.trim();
    const name = document.getElementById('auth-name').value.trim();
    handleLogin(name, email);
  });
  
  document.getElementById('google-login-btn').addEventListener('click', () => {
    // Simulated Google login
    handleLogin('Chef Alex', 'alex@gmail.com');
  });

  // Pantry & Grocery Tabs Toggle
  const tabGrocery = document.getElementById('tab-btn-grocery');
  const tabPantry = document.getElementById('tab-btn-pantry');
  const groceryContainer = document.getElementById('grocery-list-container');
  const pantryContainer = document.getElementById('pantry-container');
  
  tabGrocery.addEventListener('click', () => {
    tabGrocery.classList.add('active');
    tabPantry.classList.remove('active');
    groceryContainer.classList.remove('hidden');
    pantryContainer.classList.add('hidden');
  });
  
  tabPantry.addEventListener('click', () => {
    tabPantry.classList.add('active');
    tabGrocery.classList.remove('active');
    pantryContainer.classList.remove('hidden');
    groceryContainer.classList.add('hidden');
  });
  
  // Pantry form submit
  document.getElementById('pantry-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const input = document.getElementById('pantry-input');
    const name = input.value.trim();
    if (name) {
      addPantryItem(name);
      input.value = '';
    }
  });
}

/* ==========================================
   AI GENERATOR ENGINE (RULE MATCHING)
   ========================================== */
function generateMealPlan() {
  const { dietPref, dayType } = appState;
  
  // Filter meals based on diet & type category
  const matchRecipe = (list) => {
    // 1st pass: strict diet and type matching
    let matches = list.filter(r => r.diet.includes(dietPref) && r.type.includes(dayType));
    
    // 2nd pass: fallback to just diet matching if empty
    if (matches.length === 0) {
      matches = list.filter(r => r.diet.includes(dietPref));
    }
    
    // 3rd pass: fallback to any recipe in list if still empty
    if (matches.length === 0) {
      matches = list;
    }
    
    // Pick a random recipe from matching list
    const index = Math.floor(Math.random() * matches.length);
    // Deep clone recipe object so modifications don't leak back to database
    return JSON.parse(JSON.stringify(matches[index]));
  };
  
  appState.currentMeals.breakfast = matchRecipe(RECIPES_DB.breakfasts);
  appState.currentMeals.lunch = matchRecipe(RECIPES_DB.lunches);
  appState.currentMeals.dinner = matchRecipe(RECIPES_DB.dinners);
  
  // Apply Custom AI Chef modifications
  applyCustomRules();
  
  // Re-render UI
  renderMealPlan();
  updateBudgetHUD();
  compileGroceryList();
}

// Custom Chef Keyword Processor
function processCustomChefInstructions(msg) {
  const norm = msg.toLowerCase();
  let chefResponse = "I've tailored your plan based on that suggestion!";
  
  if (norm.includes('spicy')) {
    appState.customCustomizerRules.push({ type: 'add_ingredient', text: 'Chilli Flakes', category: 'Pantry', cost: 0.1 });
    chefResponse = "🔥 Added red chilli flakes to all meals for a spicy touch!";
  } else if (norm.includes('desert') || norm.includes('dessert') || norm.includes('sweet')) {
    appState.customCustomizerRules.push({ type: 'add_ingredient', text: 'Dark Chocolate Square', category: 'Pantry', cost: 0.8 });
    chefResponse = "🍫 Sweet! Included dark chocolate squares as a post-meal treats.";
  } else if (norm.includes('low cost') || norm.includes('cheap') || norm.includes('budget')) {
    appState.customCustomizerRules.push({ type: 'cost_reduction', factor: 0.8 });
    chefResponse = "📉 Swapped some ingredients for economy brands! Overall recipe cost reduced by 20%.";
  } else {
    chefResponse = "Got it! I am adjusting ingredients and preparation guides accordingly.";
  }
  
  setTimeout(() => {
    appendChatMessage('chef', chefResponse);
    generateMealPlan(); // Regenerate with applied instructions
  }, 600);
}

function applyCustomRules() {
  appState.customCustomizerRules.forEach(rule => {
    if (rule.type === 'add_ingredient') {
      ['breakfast', 'lunch', 'dinner'].forEach(key => {
        const meal = appState.currentMeals[key];
        if (meal && !meal.ingredients.some(i => i.name === rule.text)) {
          meal.ingredients.push({
            name: rule.text,
            amount: 1,
            unit: 'serving',
            category: rule.category
          });
          meal.baseCost += rule.cost;
        }
      });
    } else if (rule.type === 'cost_reduction') {
      ['breakfast', 'lunch', 'dinner'].forEach(key => {
        const meal = appState.currentMeals[key];
        if (meal) {
          meal.baseCost = parseFloat((meal.baseCost * rule.factor).toFixed(2));
        }
      });
    }
  });
}

function appendChatMessage(sender, text) {
  const history = document.getElementById('chat-history');
  const msgEl = document.createElement('div');
  msgEl.className = `chat-message ${sender}-message`;
  msgEl.textContent = text;
  history.appendChild(msgEl);
  history.scrollTop = history.scrollHeight;
}

/* ==========================================
   UI RENDERING METHODS
   ========================================== */
function renderMealPlan() {
  const grid = document.getElementById('meals-grid');
  grid.innerHTML = '';
  
  const daysLabelMap = {
    workday: '💼 Workday Plan',
    weekend: '🎉 Weekend Feast',
    lazy: '🛌 Lazy Day Comforts',
    workout: '💪 High-Protein Active Plan',
    festive: '✨ Festive Premium Plan'
  };
  document.getElementById('current-day-label').textContent = daysLabelMap[appState.dayType] || 'Meal Plan';
  
  const mealKeys = ['breakfast', 'lunch', 'dinner'];
  
  mealKeys.forEach(key => {
    const meal = appState.currentMeals[key];
    if (!meal) return;
    
    const scaleFactor = appState.servings;
    const currentCost = (meal.baseCost * scaleFactor * appState.currencyRate).toFixed(2);
    
    // Ingredients markup preview with escaping
    const ingredientList = meal.ingredients.slice(0, 3).map(ing => {
      const scaledAmount = (ing.amount * scaleFactor).toFixed(1).replace(/\.0$/, '');
      return `<li>${scaledAmount} ${sanitizeHTML(ing.unit)} ${sanitizeHTML(ing.name)}</li>`;
    }).join('');
    
    const card = document.createElement('div');
    card.className = 'card glass-card meal-card';
    card.innerHTML = `
      <div class="meal-card-header" style="background-image: url('${meal.bgImg}')">
        <div class="meal-card-title">
          <div class="meal-type-tag">${sanitizeHTML(key)}</div>
          <h3>${sanitizeHTML(meal.title)}</h3>
        </div>
      </div>
      <div class="meal-card-content">
        <div class="meal-stats-row">
          <div class="meal-stat">
            <span>Time</span>
            <span>${sanitizeHTML(meal.prepTime)}</span>
          </div>
          <div class="meal-stat">
            <span>Est. Cost</span>
            <span>${appState.currencySymbol}${currentCost}</span>
          </div>
          <div class="meal-stat">
            <span>Difficulty</span>
            <span>${sanitizeHTML(meal.difficulty)}</span>
          </div>
        </div>
        
        <div class="meal-ingredients-preview">
          <h4>Ingredients Preview</h4>
          <ul>
            ${ingredientList}
            ${meal.ingredients.length > 3 ? `<li>+ ${meal.ingredients.length - 3} more ingredients</li>` : ''}
          </ul>
        </div>
        
        <div class="meal-card-actions">
          <button class="btn btn-primary btn-block" onclick="startCookingMode('${sanitizeHTML(key)}')">
            👨‍🍳 Cook Meal
          </button>
        </div>
      </div>
    `;
    grid.appendChild(card);
  });
}

function updateBudgetHUD() {
  const scale = appState.servings;
  let totalCostUSD = 0;
  
  ['breakfast', 'lunch', 'dinner'].forEach(key => {
    if (appState.currentMeals[key]) {
      totalCostUSD += appState.currentMeals[key].baseCost * scale;
    }
  });
  
  const convertedTotalCost = totalCostUSD * appState.currencyRate;
  const limit = appState.dailyBudget;
  
  document.getElementById('hud-total-cost').textContent = `${appState.currencySymbol}${convertedTotalCost.toFixed(2)}`;
  document.getElementById('hud-allowed-budget').textContent = `${appState.currencySymbol}${limit.toFixed(2)}`;
  
  // Calculate percentage of budget used
  const percent = Math.min(Math.round((convertedTotalCost / limit) * 100), 150);
  document.getElementById('feasibility-percent').textContent = `${percent}%`;
  
  // Arc stroke dashoffset calculations
  const dashoffset = 126 - (126 * Math.min(percent, 100)) / 100;
  const gaugeFill = document.getElementById('gauge-fill-arc');
  gaugeFill.style.strokeDashoffset = dashoffset;
  
  const feasibilityBadge = document.getElementById('feasibility-badge');
  const efficiencyLabel = document.getElementById('hud-efficiency');
  
  if (convertedTotalCost <= limit) {
    feasibilityBadge.textContent = 'Within Budget';
    feasibilityBadge.className = 'feasibility-badge green-badge';
    document.documentElement.style.setProperty('--gauge-color', 'var(--color-accent)');
    
    if (convertedTotalCost / limit < 0.6) {
      efficiencyLabel.textContent = 'Frugal Saver';
    } else {
      efficiencyLabel.textContent = 'Highly Efficient';
    }
  } else {
    feasibilityBadge.textContent = 'Over Budget';
    feasibilityBadge.className = 'feasibility-badge red-badge';
    document.documentElement.style.setProperty('--gauge-color', 'var(--color-danger)');
    efficiencyLabel.textContent = 'Budget Exceeded';
  }
}

function updatePortionScaling() {
  renderMealPlan();
  updateBudgetHUD();
  compileGroceryList();
}

function compileGroceryList() {
  const container = document.getElementById('grocery-list-container');
  container.innerHTML = '';
  
  const scale = appState.servings;
  const combinedIngredients = {};
  
  // Combine matching ingredients from all meals
  ['breakfast', 'lunch', 'dinner'].forEach(key => {
    const meal = appState.currentMeals[key];
    if (meal) {
      meal.ingredients.forEach(ing => {
        const uniqueKey = `${ing.name.toLowerCase()}_${ing.unit}`;
        if (!combinedIngredients[uniqueKey]) {
          combinedIngredients[uniqueKey] = {
            name: ing.name,
            amount: 0,
            unit: ing.unit,
            category: ing.category || 'Pantry'
          };
        }
        combinedIngredients[uniqueKey].amount += ing.amount * scale;
      });
    }
  });
  
  // Group ingredients by Category
  const categories = {};
  Object.values(combinedIngredients).forEach(ing => {
    if (!categories[ing.category]) {
      categories[ing.category] = [];
    }
    categories[ing.category].push(ing);
  });
  
  // Render HTML structures
  Object.keys(categories).forEach(cat => {
    const section = document.createElement('div');
    section.className = 'grocery-section';
    
    const listItems = categories[cat].map(ing => {
      const formattedAmt = ing.amount.toFixed(1).replace(/\.0$/, '');
      const uniqueId = `groc_${ing.name.replace(/\s+/g, '_')}`;
      
      // Check if owned in pantry
      const isOwned = appState.pantry.some(p => {
        const pNorm = p.toLowerCase().trim();
        const ingNorm = ing.name.toLowerCase().trim();
        return ingNorm.includes(pNorm) || pNorm.includes(ingNorm);
      });
      const checkedAttr = isOwned ? 'checked' : '';
      const pantryBadge = isOwned ? '<span class="badge-pantry">Pantry</span>' : '';
      
      return `
        <label class="grocery-item" for="${uniqueId}">
          <input type="checkbox" id="${uniqueId}" ${checkedAttr}>
          <span>${formattedAmt} ${ing.unit} ${ing.name}</span>
          ${pantryBadge}
        </label>
      `;
    }).join('');
    
    section.innerHTML = `
      <div class="grocery-section-title">${cat}</div>
      ${listItems}
    `;
    container.appendChild(section);
  });
  
  if (Object.keys(combinedIngredients).length === 0) {
    container.innerHTML = `<p class="meal-card-loading">No ingredients available.</p>`;
  }
}

function renderSubstitutions(query = '') {
  const container = document.getElementById('sub-results-list');
  container.innerHTML = '';
  
  const filtered = SUBSTITUTIONS.filter(sub => 
    sub.item.toLowerCase().includes(query) || 
    sub.alt.toLowerCase().includes(query)
  );
  
  filtered.forEach(sub => {
    const row = document.createElement('div');
    row.className = 'sub-row';
    row.innerHTML = `
      <span class="sub-orig">${sub.item}</span>
      <span class="sub-arrow">➔</span>
      <span class="sub-repl">${sub.alt}</span>
    `;
    container.appendChild(row);
  });
  
  if (filtered.length === 0) {
    container.innerHTML = `<div class="sub-row" style="justify-content:center;color:var(--text-muted);">No match found</div>`;
  }
}

/* ==========================================
   ACTIVE COOKING STEP COMPANION
   ========================================== */
window.startCookingMode = function(mealKey) {
  const meal = appState.currentMeals[mealKey];
  if (!meal) return;
  
  appState.activeCookingMeal = meal;
  appState.activeStepIndex = 0;
  
  // Populate UI
  document.getElementById('modal-meal-tag').textContent = mealKey.toUpperCase();
  document.getElementById('modal-recipe-title').textContent = meal.title;
  document.getElementById('modal-recipe-desc').textContent = `${meal.prepTime} Preparation | ${meal.difficulty} Level`;
  
  // Open Modal
  document.getElementById('cooking-modal').classList.remove('hidden');
  
  // Setup timer
  resetCookingTimer();
  updateStepDisplay();
};

function closeCookingMode() {
  document.getElementById('cooking-modal').classList.add('hidden');
  stopCookingTimer();
  window.speechSynthesis.cancel();
}

function updateStepDisplay() {
  const meal = appState.activeCookingMeal;
  const index = appState.activeStepIndex;
  
  document.getElementById('modal-step-counter').textContent = `Step ${index + 1} of ${meal.steps.length}`;
  document.getElementById('modal-step-instruction').textContent = meal.steps[index];
  
  // Button state controls
  document.getElementById('modal-prev-btn').disabled = (index === 0);
  
  const nextBtn = document.getElementById('modal-next-btn');
  if (index === meal.steps.length - 1) {
    nextBtn.textContent = '🎉 Complete Meal!';
  } else {
    nextBtn.textContent = 'Next Step';
  }
  
  // Update progress tracking
  const progressPercent = Math.round(((index) / meal.steps.length) * 100);
  document.getElementById('modal-progress-bar').style.width = `${progressPercent}%`;
  document.getElementById('modal-progress-label').textContent = `${progressPercent}% Completed`;
  
  // Auto read steps if active synthesis is playing
  if (window.speechSynthesis.speaking) {
    speakCurrentStep();
  }
}

function nextCookingStep() {
  const meal = appState.activeCookingMeal;
  if (appState.activeStepIndex < meal.steps.length - 1) {
    appState.activeStepIndex++;
    updateStepDisplay();
  } else {
    // Recipe complete action!
    closeCookingMode();
    triggerGamificationAchievement(meal.title);
  }
}

function prevCookingStep() {
  if (appState.activeStepIndex > 0) {
    appState.activeStepIndex--;
    updateStepDisplay();
  }
}

/* Speech Synthesis implementation */
function speakCurrentStep() {
  window.speechSynthesis.cancel(); // Cancel any existing speech
  
  const stepText = document.getElementById('modal-step-instruction').textContent;
  const utterance = new SpeechSynthesisUtterance(stepText);
  utterance.rate = 1.0;
  utterance.pitch = 1.0;
  
  window.speechSynthesis.speak(utterance);
}

/* AudioContext sound beep generator (No external MP3 files needed!) */
function playBeepSound() {
  try {
    const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioCtx.createOscillator();
    const gainNode = audioCtx.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioCtx.destination);
    
    oscillator.type = 'sine';
    oscillator.frequency.setValueAtTime(587.33, audioCtx.currentTime); // D5 note
    gainNode.gain.setValueAtTime(0.5, audioCtx.currentTime);
    
    oscillator.start();
    // Play for 0.6 seconds
    oscillator.stop(audioCtx.currentTime + 0.6);
  } catch (e) {
    console.error('AudioContext fail', e);
  }
}

/* Interactive Timers */
function toggleCookingTimer() {
  if (appState.timerIsRunning) {
    stopCookingTimer();
  } else {
    startTimerCountdown();
  }
}

function startTimerCountdown() {
  appState.timerIsRunning = true;
  document.getElementById('timer-play-icon').classList.add('hidden');
  document.getElementById('timer-pause-icon').classList.remove('hidden');
  
  appState.cookingTimer = setInterval(() => {
    if (appState.timerSecondsRemaining > 0) {
      appState.timerSecondsRemaining--;
      updateTimerDisplay();
    } else {
      stopCookingTimer();
      playBeepSound();
      alert('⏰ Timer finished! Check your cooking progress.');
    }
  }, 1000);
}

function stopCookingTimer() {
  appState.timerIsRunning = false;
  clearInterval(appState.cookingTimer);
  document.getElementById('timer-pause-icon').classList.add('hidden');
  document.getElementById('timer-play-icon').classList.remove('hidden');
}

function resetCookingTimer() {
  stopCookingTimer();
  appState.timerSecondsRemaining = 300; // default 5 minutes
  updateTimerDisplay();
}

function updateTimerDisplay() {
  const mins = Math.floor(appState.timerSecondsRemaining / 60);
  const secs = appState.timerSecondsRemaining % 60;
  document.getElementById('modal-timer-time').textContent = 
    `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}

/* Gamification Trigger toast */
function triggerGamificationAchievement(mealTitle) {
  const toast = document.getElementById('gamification-toast');
  document.getElementById('toast-achievement-name').textContent = 'Gold Chef Badge!';
  toast.querySelector('.toast-body').textContent = `Mastered: ${mealTitle}. Portions prepared successfully!`;
  
  toast.classList.remove('hidden');
  
  // Play dynamic achievement chime
  try {
    const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    const notes = [261.63, 329.63, 392.00, 523.25]; // C E G C chord
    notes.forEach((freq, idx) => {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.frequency.setValueAtTime(freq, audioCtx.currentTime + idx * 0.12);
      gain.gain.setValueAtTime(0.2, audioCtx.currentTime + idx * 0.12);
      osc.start(audioCtx.currentTime + idx * 0.12);
      osc.stop(audioCtx.currentTime + idx * 0.12 + 0.3);
    });
  } catch (e) {
    console.log(e);
  }
  
  setTimeout(() => {
    toast.classList.add('hidden');
  }, 5000);
}

/* Print or Export Grocery List */
function printGroceryList() {
  const printWindow = window.open('', '_blank');
  const listHtml = document.getElementById('grocery-list-container').innerHTML;
  
  printWindow.document.write(`
    <html>
      <head>
        <title>SmartChef - Grocery Shopping List</title>
        <style>
          body { font-family: 'Plus Jakarta Sans', sans-serif; padding: 40px; color: #333; }
          h1 { border-bottom: 2px solid #FF7A00; padding-bottom: 10px; margin-bottom: 20px; font-size: 1.8rem; }
          .grocery-section-title { font-weight: 800; font-size: 1.1rem; text-transform: uppercase; margin-top: 24px; margin-bottom: 8px; color: #FF7A00; }
          .grocery-item { display: block; margin: 6px 0; font-size: 1.05rem; }
          .grocery-item input { margin-right: 10px; transform: scale(1.2); }
        </style>
      </head>
      <body>
        <h1>🛒 SmartChef Grocery List</h1>
        <p>Servings Configured: ${appState.servings}</p>
        <div>${listHtml}</div>
        <script>window.print();</script>
      </body>
    </html>
  `);
  printWindow.document.close();
}

/* ==========================================
   AUTHENTICATION FLOW
   ========================================== */
function showLoginModal() {
  document.getElementById('auth-modal').classList.remove('hidden');
}

function closeLoginModal() {
  document.getElementById('auth-modal').classList.add('hidden');
  sessionStorage.setItem('smartchef-auth-skipped', 'true');
}

function handleLogin(name, email) {
  // Security Sanitization & Validation
  const cleanName = sanitizeHTML(name.trim());
  const cleanEmail = sanitizeHTML(email.trim());
  
  if (!cleanName || cleanName.length < 2) {
    alert('Please enter a valid chef name (at least 2 characters).');
    return;
  }
  
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(cleanEmail)) {
    alert('Please enter a valid email address.');
    return;
  }
  
  appState.user = {
    name: cleanName,
    email: cleanEmail
  };
  
  saveStateDatabase();
  updateUserUI();
  closeLoginModal();
  
  // Show successful login achievement chime and toast
  triggerGamificationAchievement(`Welcome back, Chef ${cleanName}!`);
}

function handleSignOut() {
  if (confirm('Are you sure you want to sign out? Your preferences are saved locally.')) {
    appState.user = null;
    saveStateDatabase();
    updateUserUI();
    
    // Quick custom toast notification alert
    alert('Signed out successfully.');
  }
}

function updateUserUI() {
  const loginBtn = document.getElementById('header-login-btn');
  const userBadge = document.getElementById('user-badge');
  const avatarChar = document.getElementById('user-avatar-char');
  const nameHeader = document.getElementById('user-name-header');
  const heroHeading = document.querySelector('.hero-content h2');
  
  if (appState.user) {
    if (loginBtn) loginBtn.classList.add('hidden');
    if (userBadge) userBadge.classList.remove('hidden');
    if (avatarChar) avatarChar.textContent = appState.user.name.charAt(0).toUpperCase();
    if (nameHeader) nameHeader.textContent = appState.user.name;
    if (heroHeading) {
      heroHeading.innerHTML = `Welcome back, Chef ${appState.user.name}! <br><span style="font-size:0.75em; font-weight: 500; opacity: 0.9;">Savor the Simplicity of Intelligent Cooking</span>`;
    }
  } else {
    if (loginBtn) loginBtn.classList.remove('hidden');
    if (userBadge) userBadge.classList.add('hidden');
    if (heroHeading) {
      heroHeading.innerHTML = `Savor the Simplicity of Intelligent Cooking`;
    }
  }
}

/* ==========================================
   PANTRY INVENTORY MANAGEMENT
   ========================================== */
function renderPantryList() {
  const listEl = document.getElementById('pantry-list-element');
  if (!listEl) return;
  listEl.innerHTML = '';
  
  if (appState.pantry.length === 0) {
    listEl.innerHTML = `<div class="sub-row" style="justify-content:center;color:var(--text-muted);border:none;">Pantry is empty</div>`;
    return;
  }
  
  appState.pantry.forEach((item, index) => {
    const itemEl = document.createElement('div');
    itemEl.className = 'pantry-item';
    itemEl.innerHTML = `
      <span class="pantry-item-name">${sanitizeHTML(item)}</span>
      <button class="btn-pantry-del" onclick="deletePantryItem(${index})" title="Remove item" aria-label="Remove item">
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><line x1="10" y1="11" x2="10" y2="17"/><line x1="14" y1="11" x2="14" y2="17"/></svg>
      </button>
    `;
    listEl.appendChild(itemEl);
  });
}

function addPantryItem(name) {
  const cleanName = sanitizeHTML(name.trim());
  if (!cleanName) return;
  
  // Check duplicates
  if (appState.pantry.some(p => p.toLowerCase() === cleanName.toLowerCase())) {
    alert('This item is already in your pantry.');
    return;
  }
  
  appState.pantry.push(cleanName);
  saveStateDatabase();
  renderPantryList();
  compileGroceryList(); // Recompile grocery list to mark owned items!
}

window.deletePantryItem = function(index) {
  appState.pantry.splice(index, 1);
  saveStateDatabase();
  renderPantryList();
  compileGroceryList(); // Recompile grocery list to uncheck/unmark items!
};
