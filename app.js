// ExpenseAI - Modern Expense Tracker 2026
// Advanced JavaScript with AI features and modern UX

class ExpenseTracker {
    constructor() {
        this.expenses = [];
        this.categories = [];
        this.budgets = {};
        this.goals = [];
        this.insights = [];
        this.charts = {};
        
        this.init();
    }

    async init() {
        await this.loadData();
        this.initializeTheme();
        this.setupEventListeners();
        this.renderDashboard();
        this.setupPWAFeatures();
        this.simulateAIFeatures();
        
        // Initialize charts after a delay to ensure elements exist
        setTimeout(() => {
            this.initializeCharts();
        }, 500);
    }

    async loadData() {
        // Simulate loading data from API
        const data = {
            "expenses": [
                {"id": 1, "amount": 85.50, "description": "Grocery shopping", "category": "Food & Dining", "date": "2025-07-26", "type": "expense"},
                {"id": 2, "amount": 45.00, "description": "Uber ride", "category": "Transportation", "date": "2025-07-25", "type": "expense"},
                {"id": 3, "amount": 120.00, "description": "Electric bill", "category": "Utilities", "date": "2025-07-24", "type": "expense"},
                {"id": 4, "amount": 2500.00, "description": "Salary", "category": "Income", "date": "2025-07-20", "type": "income"},
                {"id": 5, "amount": 65.75, "description": "Coffee and lunch", "category": "Food & Dining", "date": "2025-07-23", "type": "expense"}
            ],
            "categories": [
                {"name": "Food & Dining", "icon": "🍽️", "color": "#FF6B6B", "budget": 800},
                {"name": "Transportation", "icon": "🚗", "color": "#4ECDC4", "budget": 400},
                {"name": "Utilities", "icon": "⚡", "color": "#45B7D1", "budget": 300},
                {"name": "Entertainment", "icon": "🎬", "color": "#96CEB4", "budget": 200},
                {"name": "Healthcare", "icon": "🏥", "color": "#FFEAA7", "budget": 500},
                {"name": "Shopping", "icon": "🛍️", "color": "#DDA0DD", "budget": 600},
                {"name": "Income", "icon": "💰", "color": "#98D8C8", "budget": 0}
            ],
            "budgets": {
                "monthly": 3000,
                "weekly": 750,
                "daily": 100
            },
            "goals": [
                {"name": "Emergency Fund", "target": 10000, "current": 3500, "deadline": "2025-12-31"},
                {"name": "Vacation", "target": 2000, "current": 750, "deadline": "2025-09-15"},
                {"name": "New Laptop", "target": 1500, "current": 400, "deadline": "2025-08-30"}
            ],
            "insights": [
                {"type": "warning", "message": "You've spent 15% more on dining out this month compared to last month"},
                {"type": "tip", "message": "Consider setting up automatic savings of ₹500 per week to reach your emergency fund goal"},
                {"type": "achievement", "message": "Great job! You're 25% under budget for transportation this month"}
            ]
        };

        this.expenses = data.expenses;
        this.categories = data.categories;
        this.budgets = data.budgets;
        this.goals = data.goals;
        this.insights = data.insights;
    }

    initializeTheme() {
        const themeToggle = document.getElementById('themeToggle');
        const savedTheme = localStorage.getItem('theme') || 
            (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
        
        this.setTheme(savedTheme);
        
        if (themeToggle) {
            themeToggle.addEventListener('click', () => {
                const currentTheme = document.documentElement.getAttribute('data-color-scheme') || 'light';
                const newTheme = currentTheme === 'light' ? 'dark' : 'light';
                this.setTheme(newTheme);
            });
        }
    }

    setTheme(theme) {
        document.documentElement.setAttribute('data-color-scheme', theme);
        localStorage.setItem('theme', theme);
        
        const themeIcon = document.querySelector('.theme-icon');
        if (themeIcon) {
            themeIcon.textContent = theme === 'light' ? '🌙' : '☀️';
        }
        
        // Animate theme transition
        document.body.style.transition = 'background-color 0.3s ease';
        setTimeout(() => {
            document.body.style.transition = '';
        }, 300);
    }

    setupEventListeners() {
        // Modal controls
        this.setupModalControls();
        
        // Navigation
        this.setupNavigation();
        
        // Form handling
        this.setupFormHandling();
        
        // Search and filters
        this.setupSearchAndFilters();
        
        // Voice and camera features
        this.setupAdvancedFeatures();
        
        // Chart controls
        this.setupChartControls();
    }

    setupModalControls() {
        const modals = ['addExpenseModal', 'analyticsModal', 'settingsModal'];
        
        modals.forEach(modalId => {
            const modal = document.getElementById(modalId);
            if (!modal) return;
            
            const closeBtn = modal.querySelector('.modal-close');
            const backdrop = modal.querySelector('.modal-backdrop');
            
            if (closeBtn) {
                closeBtn.addEventListener('click', (e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    this.closeModal(modalId);
                });
            }
            
            if (backdrop) {
                backdrop.addEventListener('click', (e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    this.closeModal(modalId);
                });
            }
        });

        // Open modal buttons - Fixed event listeners with proper error handling
        const quickAddBtn = document.getElementById('quickAddBtn');
        const fabBtn = document.getElementById('fabBtn');
        const analyticsBtn = document.getElementById('analyticsBtn');
        
        if (quickAddBtn) {
            quickAddBtn.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                console.log('Quick Add button clicked');
                this.openModal('addExpenseModal');
            });
        }
        
        if (fabBtn) {
            fabBtn.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                console.log('FAB button clicked');
                this.openModal('addExpenseModal');
            });
        }
        
        if (analyticsBtn) {
            analyticsBtn.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                console.log('Analytics button clicked');
                this.openModal('analyticsModal');
            });
        }
    }

    setupNavigation() {
        const navItems = document.querySelectorAll('.nav-item');
        
        navItems.forEach(item => {
            item.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                
                const section = item.getAttribute('data-section');
                console.log('Navigation clicked:', section);
                this.navigateToSection(section);
                
                // Update active state
                navItems.forEach(nav => nav.classList.remove('active'));
                item.classList.add('active');
            });
        });
    }

    navigateToSection(section) {
        // Close any open modals first
        this.closeAllModals();
        
        switch(section) {
            case 'dashboard':
                window.scrollTo({ top: 0, behavior: 'smooth' });
                this.showToast('📊 Dashboard refreshed');
                break;
            case 'analytics':
                console.log('Opening analytics modal from navigation');
                this.openModal('analyticsModal');
                break;
            case 'add':
                console.log('Opening add expense modal from navigation');
                this.openModal('addExpenseModal');
                break;
            case 'goals':
                this.openModal('settingsModal');
                this.showToast('🎯 Goals & Settings');
                break;
            case 'settings':
                this.openModal('settingsModal');
                break;
        }
    }

    closeAllModals() {
        ['addExpenseModal', 'analyticsModal', 'settingsModal'].forEach(modalId => {
            const modal = document.getElementById(modalId);
            if (modal && !modal.classList.contains('hidden')) {
                this.closeModal(modalId);
            }
        });
    }

    setupFormHandling() {
        // Populate category dropdown first
        this.populateCategoryDropdown();
        
        const expenseForm = document.getElementById('expenseForm');
        const amountInput = document.getElementById('amount');
        const descriptionInput = document.getElementById('description');
        const categorySelect = document.getElementById('category');
        const dateInput = document.getElementById('date');
        
        // Set default date to today
        if (dateInput) {
            dateInput.value = new Date().toISOString().split('T')[0];
        }
        
        // Amount formatting
        if (amountInput) {
            amountInput.addEventListener('input', (e) => {
                this.formatCurrencyInput(e.target);
            });
        }
        
        // Smart suggestions
        if (descriptionInput) {
            descriptionInput.addEventListener('input', (e) => {
                this.showSmartSuggestions(e.target.value);
            });
            
            descriptionInput.addEventListener('blur', () => {
                this.suggestCategory();
            });
        }
        
        // Quick date buttons
        document.querySelectorAll('.quick-date-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                const days = parseInt(e.target.getAttribute('data-days'));
                const date = new Date();
                date.setDate(date.getDate() - days);
                if (dateInput) {
                    dateInput.value = date.toISOString().split('T')[0];
                }
            });
        });
        
        // Form submission - Fixed
        if (expenseForm) {
            expenseForm.addEventListener('submit', (e) => {
                e.preventDefault();
                e.stopPropagation();
                console.log('Form submitted');
                this.addExpense();
            });
        }
        
        // Cancel button - Fixed
        const cancelBtn = document.getElementById('cancelBtn');
        if (cancelBtn) {
            cancelBtn.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                console.log('Cancel button clicked');
                this.closeModal('addExpenseModal');
            });
        }
        
        // Add Expense button in form - Fixed
        const addExpenseSubmitBtn = expenseForm ? expenseForm.querySelector('button[type="submit"]') : null;
        if (addExpenseSubmitBtn) {
            addExpenseSubmitBtn.addEventListener('click', (e) => {
                // Let the form handle submission naturally
                console.log('Add expense submit button clicked');
            });
        }
    }

    setupSearchAndFilters() {
        const searchInput = document.getElementById('searchTransactions');
        const categoryFilter = document.getElementById('categoryFilter');
        
        // Populate filter dropdown
        if (categoryFilter) {
            categoryFilter.innerHTML = '<option value="">All Categories</option>';
            this.categories.forEach(cat => {
                if (cat.name !== 'Income') {
                    categoryFilter.innerHTML += `<option value="${cat.name}">${cat.name}</option>`;
                }
            });
            
            categoryFilter.addEventListener('change', () => {
                console.log('Category filter changed');
                this.filterTransactions();
            });
        }
        
        // Search functionality
        if (searchInput) {
            searchInput.addEventListener('input', () => {
                this.filterTransactions();
            });
        }
    }

    setupAdvancedFeatures() {
        // Voice input simulation - Fixed
        const voiceInputBtn = document.getElementById('voiceInputBtn');
        if (voiceInputBtn) {
            voiceInputBtn.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                console.log('Voice input button clicked');
                this.simulateVoiceInput();
            });
        }
        
        // Receipt scanning simulation - Fixed
        const scanReceiptBtn = document.getElementById('scanReceiptBtn');
        if (scanReceiptBtn) {
            scanReceiptBtn.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                console.log('Scan receipt button clicked');
                this.simulateReceiptScan();
            });
        }
        
        // Export functionality
        const exportCSV = document.getElementById('exportCSV');
        const exportPDF = document.getElementById('exportPDF');
        
        if (exportCSV) {
            exportCSV.addEventListener('click', (e) => {
                e.preventDefault();
                this.exportData('csv');
            });
        }
        
        if (exportPDF) {
            exportPDF.addEventListener('click', (e) => {
                e.preventDefault();
                this.exportData('pdf');
            });
        }
    }

    setupChartControls() {
        // Time range tabs for analytics
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('tab-btn')) {
                e.preventDefault();
                // Update active tab
                document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
                e.target.classList.add('active');
                
                // Update charts based on selection
                const range = e.target.getAttribute('data-range');
                this.updateChartsForRange(range);
            }
        });
    }

    openModal(modalId) {
        console.log('Opening modal:', modalId);
        const modal = document.getElementById(modalId);
        if (!modal) {
            console.error('Modal not found:', modalId);
            return;
        }
        
        // Close other modals first
        this.closeAllModals();
        
        modal.classList.remove('hidden');
        
        // Trigger animation
        requestAnimationFrame(() => {
            modal.classList.add('show');
        });
        
        // Initialize specific modal content
        if (modalId === 'analyticsModal') {
            setTimeout(() => {
                console.log('Initializing charts for analytics modal');
                this.initializeCharts();
            }, 200);
        }
        
        if (modalId === 'settingsModal') {
            this.populateSettings();
        }
        
        if (modalId === 'addExpenseModal') {
            // Reset form when opening
            const form = document.getElementById('expenseForm');
            if (form) {
                form.reset();
                const dateInput = document.getElementById('date');
                if (dateInput) {
                    dateInput.value = new Date().toISOString().split('T')[0];
                }
            }
        }
        
        // Set focus for accessibility
        const firstInput = modal.querySelector('input, button, select');
        if (firstInput) {
            setTimeout(() => firstInput.focus(), 100);
        }
        
        // Prevent body scroll
        document.body.style.overflow = 'hidden';
        
        this.showToast(`Opening ${modalId.replace('Modal', '').replace(/([A-Z])/g, ' $1').toLowerCase()}`);
    }

    closeModal(modalId) {
        console.log('Closing modal:', modalId);
        const modal = document.getElementById(modalId);
        if (!modal) return;
        
        modal.classList.remove('show');
        
        setTimeout(() => {
            modal.classList.add('hidden');
            document.body.style.overflow = '';
        }, 250);
    }

    populateCategoryDropdown() {
        const categorySelect = document.getElementById('category');
        if (!categorySelect) return;
        
        categorySelect.innerHTML = '<option value="">Select Category</option>';
        
        this.categories.forEach(cat => {
            if (cat.name !== 'Income') {
                categorySelect.innerHTML += `<option value="${cat.name}">${cat.icon} ${cat.name}</option>`;
            }
        });
    }

    populateSettings() {
        // Populate monthly budget
        const monthlyBudget = document.getElementById('monthlyBudget');
        if (monthlyBudget) {
            monthlyBudget.value = this.budgets.monthly;
        }
        
        // Populate goals
        const goalsList = document.getElementById('goalsList');
        if (goalsList) {
            goalsList.innerHTML = '';
            
            this.goals.forEach(goal => {
                const progress = (goal.current / goal.target) * 100;
                const goalItem = document.createElement('div');
                goalItem.className = 'goal-item';
                goalItem.innerHTML = `
                    <div class="goal-header">
                        <strong>${goal.name}</strong>
                        <span>₹${goal.current.toLocaleString()} / ₹${goal.target.toLocaleString()}</span>
                    </div>
                    <div class="goal-progress">
                        <div class="goal-progress-fill" style="width: ${progress}%"></div>
                    </div>
                    <small>Deadline: ${new Date(goal.deadline).toLocaleDateString()}</small>
                `;
                goalsList.appendChild(goalItem);
            });
        }
    }

    formatCurrencyInput(input) {
        let value = input.value.replace(/[^\d.]/g, '');
        const parts = value.split('.');
        if (parts.length > 2) {
            value = parts[0] + '.' + parts.slice(1).join('');
        }
        if (parts[1] && parts[1].length > 2) {
            value = parts[0] + '.' + parts[1].substring(0, 2);
        }
        input.value = value;
    }

    showSmartSuggestions(value) {
        const suggestionsDiv = document.getElementById('smartSuggestions');
        if (!suggestionsDiv) return;
        
        if (value.length < 2) {
            suggestionsDiv.style.display = 'none';
            return;
        }
        
        const suggestions = this.expenses
            .filter(exp => exp.description.toLowerCase().includes(value.toLowerCase()))
            .slice(0, 3)
            .map(exp => exp.description);
        
        if (suggestions.length > 0) {
            suggestionsDiv.innerHTML = `💡 Suggestions: ${suggestions.join(', ')}`;
            suggestionsDiv.style.display = 'block';
        } else {
            suggestionsDiv.style.display = 'none';
        }
    }

    suggestCategory() {
        const descriptionInput = document.getElementById('description');
        const aiSuggestion = document.getElementById('aiSuggestion');
        const categorySelect = document.getElementById('category');
        
        if (!descriptionInput || !aiSuggestion) return;
        
        const description = descriptionInput.value;
        
        if (!description) {
            aiSuggestion.style.display = 'none';
            return;
        }
        
        const keywords = {
            'Food & Dining': ['food', 'restaurant', 'coffee', 'lunch', 'dinner', 'grocery', 'cafe'],
            'Transportation': ['uber', 'taxi', 'bus', 'train', 'fuel', 'gas', 'ride'],
            'Utilities': ['bill', 'electric', 'water', 'internet', 'phone'],
            'Entertainment': ['movie', 'game', 'concert', 'book'],
            'Healthcare': ['doctor', 'medicine', 'hospital', 'pharmacy'],
            'Shopping': ['store', 'mall', 'online', 'amazon', 'clothes']
        };
        
        const descLower = description.toLowerCase();
        let suggestedCategory = '';
        
        for (const [category, keys] of Object.entries(keywords)) {
            if (keys.some(key => descLower.includes(key))) {
                suggestedCategory = category;
                break;
            }
        }
        
        if (suggestedCategory) {
            const categoryIcon = this.categories.find(cat => cat.name === suggestedCategory)?.icon || '';
            aiSuggestion.innerHTML = `🤖 AI suggests: ${categoryIcon} ${suggestedCategory}`;
            aiSuggestion.style.display = 'block';
            
            if (categorySelect) {
                categorySelect.value = suggestedCategory;
            }
        } else {
            aiSuggestion.style.display = 'none';
        }
    }

    addExpense() {
        console.log('Adding expense...');
        
        const amountInput = document.getElementById('amount');
        const descriptionInput = document.getElementById('description');
        const categorySelect = document.getElementById('category');
        const dateInput = document.getElementById('date');
        
        if (!amountInput || !descriptionInput || !categorySelect || !dateInput) {
            console.error('Form inputs not found');
            this.showToast('❌ Form error. Please try again.');
            return;
        }
        
        const amount = amountInput.value;
        const description = descriptionInput.value;
        const category = categorySelect.value;
        const date = dateInput.value;
        
        console.log('Form values:', { amount, description, category, date });
        
        if (!amount || !description || !category || !date) {
            this.showToast('❌ Please fill in all fields');
            return;
        }
        
        const newExpense = {
            id: Date.now(),
            amount: parseFloat(amount),
            description: description,
            category: category,
            date: date,
            type: 'expense'
        };
        
        console.log('New expense:', newExpense);
        
        this.expenses.unshift(newExpense);
        this.renderDashboard();
        this.updateCharts();
        this.closeModal('addExpenseModal');
        this.showToast('✅ Expense added successfully! 🎉');
        
        // Reset form
        const form = document.getElementById('expenseForm');
        if (form) {
            form.reset();
            dateInput.value = new Date().toISOString().split('T')[0];
        }
    }

    renderDashboard() {
        this.updateStats();
        this.renderInsights();
        this.renderTransactions();
    }

    updateStats() {
        const totalIncome = this.expenses
            .filter(exp => exp.type === 'income')
            .reduce((sum, exp) => sum + exp.amount, 0);
        
        const totalExpenses = this.expenses
            .filter(exp => exp.type === 'expense')
            .reduce((sum, exp) => sum + exp.amount, 0);
        
        const currentBalance = totalIncome - totalExpenses;
        
        const currentBalanceEl = document.getElementById('currentBalance');
        const monthlyExpensesEl = document.getElementById('monthlyExpenses');
        const savingsProgressEl = document.getElementById('savingsProgress');
        
        if (currentBalanceEl) {
            currentBalanceEl.textContent = `₹${currentBalance.toLocaleString()}`;
        }
        if (monthlyExpensesEl) {
            monthlyExpensesEl.textContent = `₹${totalExpenses.toLocaleString()}`;
        }
        
        const savingsProgress = Math.min(100, (currentBalance / 10000) * 100);
        if (savingsProgressEl) {
            savingsProgressEl.textContent = `${Math.round(savingsProgress)}%`;
        }
    }

    renderInsights() {
        const insightsGrid = document.getElementById('insightsGrid');
        if (!insightsGrid) return;
        
        insightsGrid.innerHTML = '';
        
        this.insights.forEach(insight => {
            const insightCard = document.createElement('div');
            insightCard.className = `insight-card ${insight.type}`;
            insightCard.innerHTML = `<p>${insight.message}</p>`;
            insightsGrid.appendChild(insightCard);
        });
    }

    renderTransactions() {
        const transactionsList = document.getElementById('transactionsList');
        if (!transactionsList) return;
        
        const searchInput = document.getElementById('searchTransactions');
        const categoryFilter = document.getElementById('categoryFilter');
        
        const searchTerm = searchInput ? searchInput.value.toLowerCase() : '';
        const categoryFilterValue = categoryFilter ? categoryFilter.value : '';
        
        let filteredExpenses = this.expenses.filter(exp => {
            const matchesSearch = exp.description.toLowerCase().includes(searchTerm);
            const matchesCategory = !categoryFilterValue || exp.category === categoryFilterValue;
            return matchesSearch && matchesCategory;
        });
        
        transactionsList.innerHTML = '';
        
        filteredExpenses.slice(0, 10).forEach(expense => {
            const category = this.categories.find(cat => cat.name === expense.category);
            const transactionItem = document.createElement('div');
            transactionItem.className = 'transaction-item';
            transactionItem.innerHTML = `
                <div class="transaction-icon" style="background-color: ${category?.color}20;">
                    ${category?.icon || '💰'}
                </div>
                <div class="transaction-details">
                    <div class="transaction-description">${expense.description}</div>
                    <div class="transaction-meta">
                        <span>${expense.category}</span>
                        <span>${new Date(expense.date).toLocaleDateString()}</span>
                    </div>
                </div>
                <div class="transaction-amount ${expense.type}">
                    ${expense.type === 'expense' ? '-' : '+'}₹${expense.amount.toLocaleString()}
                </div>
            `;
            
            transactionsList.appendChild(transactionItem);
        });
    }

    filterTransactions() {
        this.renderTransactions();
    }

    initializeCharts() {
        const trendsCanvas = document.getElementById('trendsChart');
        const categoryCanvas = document.getElementById('categoryChart');
        
        console.log('Initializing charts...', { trendsCanvas, categoryCanvas });
        
        if (!trendsCanvas || !categoryCanvas) {
            console.warn('Chart canvases not found');
            return;
        }
        
        try {
            this.createTrendsChart();
            this.createCategoryChart();
            this.renderBudgetComparison();
        } catch (error) {
            console.error('Error initializing charts:', error);
        }
    }

    createTrendsChart() {
        const ctx = document.getElementById('trendsChart');
        if (!ctx) return;
        
        // Destroy existing chart if it exists
        if (this.charts.trends) {
            this.charts.trends.destroy();
        }
        
        const last7Days = [];
        const amounts = [];
        
        for (let i = 6; i >= 0; i--) {
            const date = new Date();
            date.setDate(date.getDate() - i);
            last7Days.push(date.toLocaleDateString('en-US', { weekday: 'short' }));
            
            const dayExpenses = this.expenses
                .filter(exp => exp.type === 'expense' && 
                       new Date(exp.date).toDateString() === date.toDateString())
                .reduce((sum, exp) => sum + exp.amount, 0);
            amounts.push(dayExpenses);
        }
        
        this.charts.trends = new Chart(ctx, {
            type: 'line',
            data: {
                labels: last7Days,
                datasets: [{
                    label: 'Daily Expenses',
                    data: amounts,
                    borderColor: '#1FB8CD',
                    backgroundColor: 'rgba(31, 184, 205, 0.1)',
                    fill: true,
                    tension: 0.4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        ticks: {
                            callback: function(value) {
                                return '₹' + value;
                            }
                        }
                    }
                }
            }
        });
        
        console.log('Trends chart created');
    }

    createCategoryChart() {
        const ctx = document.getElementById('categoryChart');
        if (!ctx) return;
        
        // Destroy existing chart if it exists
        if (this.charts.category) {
            this.charts.category.destroy();
        }
        
        const categoryData = this.categories
            .filter(cat => cat.name !== 'Income')
            .map(cat => {
                const total = this.expenses
                    .filter(exp => exp.category === cat.name && exp.type === 'expense')
                    .reduce((sum, exp) => sum + exp.amount, 0);
                return { name: cat.name, amount: total, color: cat.color };
            })
            .filter(cat => cat.amount > 0);
        
        this.charts.category = new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: categoryData.map(cat => cat.name),
                datasets: [{
                    data: categoryData.map(cat => cat.amount),
                    backgroundColor: ['#1FB8CD', '#FFC185', '#B4413C', '#ECEBD5', '#5D878F', '#DB4545'],
                    borderWidth: 0
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom'
                    }
                }
            }
        });
        
        console.log('Category chart created');
    }

    renderBudgetComparison() {
        const budgetBars = document.getElementById('budgetBars');
        if (!budgetBars) return;
        
        budgetBars.innerHTML = '';
        
        this.categories.forEach(category => {
            if (category.budget > 0) {
                const spent = this.expenses
                    .filter(exp => exp.category === category.name && exp.type === 'expense')
                    .reduce((sum, exp) => sum + exp.amount, 0);
                
                const percentage = Math.min(100, (spent / category.budget) * 100);
                
                const budgetBar = document.createElement('div');
                budgetBar.className = 'budget-bar';
                budgetBar.innerHTML = `
                    <div class="budget-bar-info">
                        <strong>${category.icon} ${category.name}</strong>
                        <div>₹${spent.toLocaleString()} / ₹${category.budget.toLocaleString()}</div>
                    </div>
                    <div class="budget-bar-visual">
                        <div class="budget-bar-fill" style="width: ${percentage}%"></div>
                    </div>
                    <div class="budget-percentage">${Math.round(percentage)}%</div>
                `;
                budgetBars.appendChild(budgetBar);
            }
        });
    }

    updateCharts() {
        setTimeout(() => {
            this.createTrendsChart();
            this.createCategoryChart();
            this.renderBudgetComparison();
        }, 100);
    }

    updateChartsForRange(range) {
        this.showToast(`📊 Updating charts for ${range} view`);
        this.updateCharts();
    }

    simulateVoiceInput() {
        this.showToast('🎤 Voice input activated! Listening... (Demo mode)');
        
        setTimeout(() => {
            this.openModal('addExpenseModal');
            setTimeout(() => {
                const descInput = document.getElementById('description');
                const amountInput = document.getElementById('amount');
                if (descInput && amountInput) {
                    descInput.value = 'Lunch at downtown cafe';
                    amountInput.value = '25.50';
                    this.suggestCategory();
                    this.showToast('✨ Voice input processed successfully!');
                }
            }, 500);
        }, 2000);
    }

    simulateReceiptScan() {
        this.showToast('📷 Receipt scanning activated! Processing... (Demo mode)');
        
        setTimeout(() => {
            this.openModal('addExpenseModal');
            setTimeout(() => {
                const descInput = document.getElementById('description');
                const amountInput = document.getElementById('amount');
                const categorySelect = document.getElementById('category');
                
                if (descInput && amountInput && categorySelect) {
                    descInput.value = 'Grocery shopping - SuperMart';
                    amountInput.value = '127.85';
                    categorySelect.value = 'Food & Dining';
                    this.showToast('🎉 Receipt scanned and processed!');
                }
            }, 500);
        }, 3000);
    }

    exportData(format) {
        this.showToast(`📊 Exporting data as ${format.toUpperCase()}... (Demo mode)`);
        
        setTimeout(() => {
            const dataStr = JSON.stringify(this.expenses, null, 2);
            const dataBlob = new Blob([dataStr], {type: 'application/json'});
            const url = URL.createObjectURL(dataBlob);
            const link = document.createElement('a');
            link.href = url;
            link.download = `expenses_${new Date().toISOString().split('T')[0]}.${format}`;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            URL.revokeObjectURL(url);
            
            this.showToast(`✅ Data exported successfully as ${format.toUpperCase()}!`);
        }, 1500);
    }

    setupPWAFeatures() {
        setTimeout(() => {
            if (!localStorage.getItem('pwa-prompted')) {
                this.showToast('💎 Add ExpenseAI to your home screen for better experience!');
                localStorage.setItem('pwa-prompted', 'true');
            }
        }, 8000);
        
        window.addEventListener('online', () => {
            this.showToast('🌐 Back online! Syncing data...');
        });
        
        window.addEventListener('offline', () => {
            this.showToast('📱 Offline mode activated. Data will sync when online.');
        });
    }

    simulateAIFeatures() {
        setInterval(() => {
            const aiInsights = [
                'AI detected unusual spending pattern in Entertainment category',
                'Smart suggestion: You can save ₹200 this month by cooking more at home',
                'AI alert: You\'re on track to exceed your monthly budget by 15%',
                'Achievement unlocked: 7 days of staying under daily budget!'
            ];
            
            const randomInsight = aiInsights[Math.floor(Math.random() * aiInsights.length)];
            
            if (Math.random() > 0.85) {
                this.showToast(`🤖 ${randomInsight}`);
            }
        }, 60000); // Every 60 seconds
    }

    showToast(message) {
        const toast = document.getElementById('toastNotification');
        const toastMessage = document.getElementById('toastMessage');
        
        if (!toast || !toastMessage) return;
        
        toastMessage.textContent = message;
        toast.classList.remove('hidden');
        toast.classList.add('show');
        
        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => {
                toast.classList.add('hidden');
            }, 300);
        }, 4000);
    }
}

// Initialize the application
document.addEventListener('DOMContentLoaded', () => {
    console.log('DOM Content Loaded - Initializing ExpenseAI');
    const app = new ExpenseTracker();
    
    // Make app globally available for debugging
    window.expenseApp = app;
    
    // Global error handling
    window.addEventListener('error', (e) => {
        console.error('Application error:', e.error);
        if (app && app.showToast) {
            app.showToast('❌ An error occurred. Please try again.');
        }
    });
});

// Additional utility functions for 2026 features
class AIAssistant {
    static analyzeSpendingPattern(expenses) {
        const categories = {};
        expenses.forEach(exp => {
            if (exp.type === 'expense') {
                categories[exp.category] = (categories[exp.category] || 0) + exp.amount;
            }
        });
        
        const sortedCategories = Object.entries(categories)
            .sort(([,a], [,b]) => b - a);
        
        return {
            topCategory: sortedCategories[0],
            suggestions: [
                'Consider setting a budget for your top spending category',
                'Look for subscription services you might not be using',
                'Try the 50/30/20 budgeting rule'
            ]
        };
    }
    
    static predictNextMonthSpending(expenses) {
        const currentMonth = new Date().getMonth();
        const currentMonthExpenses = expenses
            .filter(exp => new Date(exp.date).getMonth() === currentMonth && exp.type === 'expense')
            .reduce((sum, exp) => sum + exp.amount, 0);
        
        return currentMonthExpenses * 1.05;
    }
}