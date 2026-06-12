/**
 * CALCULATRICE SCIENTIFIQUE
 * Application modulaire avec interface moderne
 * Fonctionnalités complètes : calcul scientifique, mémoire, historique, etc.
 */

class ScientificCalculator {
    constructor() {
        this.currentExpression = '';
        this.currentResult = '0';
        this.angleMode = 'DEG'; // DEG ou RAD
        this.memory = 0;
        this.lastAnswer = 0;
        this.history = [];
        this.isScientificMode = false;
        this.theme = 'light';

        this.initializeElements();
        this.loadFromStorage();
        this.bindEvents();
        this.updateDisplay();
    }

    /**
     * Initialise les références aux éléments DOM
     */
    initializeElements() {
        // Éléments d'affichage
        this.expressionDisplay = document.getElementById('expressionDisplay');
        this.resultDisplay = document.getElementById('resultDisplay');
        this.memoryIndicator = document.getElementById('memoryIndicator');
        this.memoryStatus = document.getElementById('memoryStatus');
        this.angleModeElement = document.getElementById('angleMode');
        this.errorMessage = document.getElementById('errorMessage');

        // Éléments d'interface
        this.scientificModeToggle = document.getElementById('scientificMode');
        this.themeToggle = document.getElementById('themeToggle');
        this.historyPanel = document.getElementById('historyPanel');
        this.historyList = document.getElementById('historyList');
        this.overlay = document.getElementById('overlay');
        this.importFile = document.getElementById('importFile');

        // Configuration initiale
        this.scientificModeToggle.checked = this.isScientificMode;
        this.updateThemeIcon();
    }

    /**
     * Charge les données depuis le stockage local
     */
    loadFromStorage() {
        // Charger l'historique
        const savedHistory = sessionStorage.getItem('calculatorHistory');
        if (savedHistory) {
            this.history = JSON.parse(savedHistory);
        }

        // Charger la mémoire
        const savedMemory = sessionStorage.getItem('calculatorMemory');
        if (savedMemory) {
            this.memory = parseFloat(savedMemory);
        }

        // Charger le thème
        const savedTheme = localStorage.getItem('calculatorTheme');
        if (savedTheme) {
            this.theme = savedTheme;
            document.body.setAttribute('data-theme', this.theme);
        }

        // Charger le mode angle
        const savedAngleMode = sessionStorage.getItem('calculatorAngleMode');
        if (savedAngleMode) {
            this.angleMode = savedAngleMode;
        }
    }

    /**
     * Sauvegarde les données dans le stockage local
     */
    saveToStorage() {
        sessionStorage.setItem('calculatorHistory', JSON.stringify(this.history));
        sessionStorage.setItem('calculatorMemory', this.memory.toString());
        sessionStorage.setItem('calculatorAngleMode', this.angleMode);
        localStorage.setItem('calculatorTheme', this.theme);
    }

    /**
     * Lie les événements aux éléments interactifs
     */
    bindEvents() {
        // Boutons de la calculatrice
        document.querySelectorAll('.btn').forEach(button => {
            button.addEventListener('click', (e) => {
                this.handleButtonClick(e.target);
            });
        });

        // Clavier
        document.addEventListener('keydown', (e) => {
            this.handleKeyboardInput(e);
        });

        // Mode scientifique
        this.scientificModeToggle.addEventListener('change', (e) => {
            this.toggleScientificMode(e.target.checked);
        });

        // Thème
        this.themeToggle.addEventListener('click', () => {
            this.toggleTheme();
        });

        // Historique
        document.getElementById('closeHistory').addEventListener('click', () => {
            this.closeHistory();
        });

        this.overlay.addEventListener('click', () => {
            this.closeHistory();
        });

        // Import/Export
        this.importFile.addEventListener('change', (e) => {
            this.handleFileImport(e);
        });
    }

    /**
     * Gère le clic sur les boutons
     */
    handleButtonClick(button) {
        const action = button.dataset.action;
        const value = button.dataset.value;

        // Effet visuel
        this.createRippleEffect(button);

        if (action) {
            this.executeAction(action);
        } else if (value) {
            this.appendToExpression(value);
        }

        this.updateDisplay();
    }

    /**
     * Gère la saisie au clavier
     */
    handleKeyboardInput(event) {
        event.preventDefault();

        const key = event.key;

        // Chiffres
        if (/[0-9]/.test(key)) {
            this.appendToExpression(key);
        }
        // Opérateurs basiques
        else if (['+', '-', '*', '/'].includes(key)) {
            this.appendToExpression(key === '*' ? '×' : key);
        }
        // Point décimal
        else if (key === '.') {
            this.appendToExpression('.');
        }
        // Parenthèses
        else if (key === '(' || key === ')') {
            this.appendToExpression(key);
        }
        // Entrée ou égal
        else if (key === 'Enter' || key === '=') {
            this.executeAction('calculate');
        }
        // Effacement
        else if (key === 'Backspace') {
            this.executeAction('backspace');
        }
        // Échappement
        else if (key === 'Escape') {
            this.executeAction('clear');
        }
        // Pourcentage
        else if (key === '%') {
            this.appendToExpression('%');
        }

        this.updateDisplay();
    }

    /**
     * Exécute une action spécifique
     */
    executeAction(action) {
        switch (action) {
            case 'calculate':
                this.calculate();
                break;
            case 'clear':
                this.clear();
                break;
            case 'clear-entry':
                this.clearEntry();
                break;
            case 'backspace':
                this.backspace();
                break;
            case 'memory-add':
                this.memoryAdd();
                break;
            case 'memory-subtract':
                this.memorySubtract();
                break;
            case 'memory-recall':
                this.memoryRecall();
                break;
            case 'memory-clear':
                this.memoryClear();
                break;
            case 'ans':
                this.appendToExpression('ANS');
                break;
            case 'toggle-angle':
                this.toggleAngleMode();
                break;
            case 'history':
                this.openHistory();
                break;
            case 'clear-history':
                this.clearHistory();
                break;
            case 'export-history':
                this.exportHistory();
                break;
            case 'import-history':
                this.importHistory();
                break;
            case 'power10':
                this.appendToExpression('10^');
                break;
            case 'square':
                this.appendToExpression('^2');
                break;
        }
    }

    /**
     * Ajoute du contenu à l'expression courante
     */
    appendToExpression(value) {
        // Remplacer ANS par la dernière réponse
        if (value === 'ANS') {
            value = this.lastAnswer.toString();
        }

        this.currentExpression += value;
        this.clearError();
    }

    /**
     * Efface l'expression complète
     */
    clear() {
        this.currentExpression = '';
        this.currentResult = '0';
        this.clearError();
    }

    /**
     * Efface la dernière entrée
     */
    clearEntry() {
        this.currentExpression = '';
        this.clearError();
    }

    /**
     * Supprime le dernier caractère
     */
    backspace() {
        this.currentExpression = this.currentExpression.slice(0, -1);
        this.clearError();
    }

    /**
     * Effectue le calcul de l'expression
     */
    calculate() {
        try {
            if (!this.currentExpression) return;

            // Formater l'expression pour l'évaluation
            let expression = this.formatExpression(this.currentExpression);

            // Évaluer l'expression
            const result = this.evaluateExpression(expression);

            // Sauvegarder le résultat
            this.lastAnswer = result;
            this.currentResult = this.formatResult(result);

            // Ajouter à l'historique
            this.addToHistory(this.currentExpression, result);

            // Réinitialiser l'expression pour le prochain calcul
            this.currentExpression = '';

            this.clearError();
        } catch (error) {
            this.showError(error.message);
        }
    }

    /**
     * Formate l'expression pour l'évaluation
     */
    formatExpression(expression) {
        // Remplacer les symboles d'affichage par des symboles JavaScript
        return expression
            .replace(/×/g, '*')
            .replace(/÷/g, '/')
            .replace(/√/g, 'Math.sqrt')
            .replace(/\^/g, '**')
            .replace(/π/g, Math.PI.toString())
            .replace(/e/g, Math.E.toString())
            .replace(/sin\(/g, this.angleMode === 'DEG' ? 'Math.sin(Math.PI/180*' : 'Math.sin(')
            .replace(/cos\(/g, this.angleMode === 'DEG' ? 'Math.cos(Math.PI/180*' : 'Math.cos(')
            .replace(/tan\(/g, this.angleMode === 'DEG' ? 'Math.tan(Math.PI/180*' : 'Math.tan(')
            .replace(/asin\(/g, this.angleMode === 'DEG' ? '(180/Math.PI)*Math.asin(' : 'Math.asin(')
            .replace(/acos\(/g, this.angleMode === 'DEG' ? '(180/Math.PI)*Math.acos(' : 'Math.acos(')
            .replace(/atan\(/g, this.angleMode === 'DEG' ? '(180/Math.PI)*Math.atan(' : 'Math.atan(')
            .replace(/log\(/g, 'Math.log10(')
            .replace(/ln\(/g, 'Math.log(')
            .replace(/exp\(/g, 'Math.exp(')
            .replace(/(\d+)!/g, (match, num) => `this.factorial(${num})`)
            .replace(/(\d+)%/g, (match, num) => `(${num}/100)`);
    }

    /**
     * Évalue l'expression mathématique
     */
    evaluateExpression(expression) {
        // Vérifier la sécurité de l'expression
        if (!this.isExpressionSafe(expression)) {
            throw new Error('Expression non sécurisée');
        }

        // Vérifier les parenthèses équilibrées
        if (!this.hasBalancedParentheses(expression)) {
            throw new Error('Parenthèses non équilibrées');
        }

        try {
            // Utiliser Function pour éviter les problèmes de scope
            const result = Function(`"use strict"; return (${expression})`)();

            if (!isFinite(result)) {
                throw new Error('Résultat non fini');
            }

            return result;
        } catch (error) {
            throw new Error('Expression invalide');
        }
    }

    /**
     * Vérifie si l'expression est sécurisée
     */
    isExpressionSafe(expression) {
        // Liste blanche des caractères autorisés
        const safePattern = /^[0-9+\-*/().\s\w]+$/;
        return safePattern.test(expression);
    }

    /**
     * Vérifie l'équilibre des parenthèses
     */
    hasBalancedParentheses(expression) {
        let balance = 0;
        for (let char of expression) {
            if (char === '(') balance++;
            if (char === ')') balance--;
            if (balance < 0) return false;
        }
        return balance === 0;
    }

    /**
     * Calcule la factorielle
     */
    factorial(n) {
        if (n < 0) throw new Error('Factorielle négative');
        if (n === 0 || n === 1) return 1;
        let result = 1;
        for (let i = 2; i <= n; i++) {
            result *= i;
        }
        return result;
    }

    /**
     * Formate le résultat pour l'affichage
     */
    formatResult(result) {
        if (typeof result !== 'number') return 'Erreur';

        // Gérer les très grands ou très petits nombres
        if (Math.abs(result) > 1e15 || (Math.abs(result) < 1e-6 && result !== 0)) {
            return result.toExponential(6);
        }

        // Arrondir pour éviter les erreurs de précision
        const rounded = Math.round(result * 1e12) / 1e12;

        return rounded.toString();
    }

    /**
     * Gestion de la mémoire
     */
    memoryAdd() {
        const currentValue = parseFloat(this.currentResult) || 0;
        this.memory += currentValue;
        this.saveToStorage();
    }

    memorySubtract() {
        const currentValue = parseFloat(this.currentResult) || 0;
        this.memory -= currentValue;
        this.saveToStorage();
    }

    memoryRecall() {
        this.appendToExpression(this.memory.toString());
    }

    memoryClear() {
        this.memory = 0;
        this.saveToStorage();
    }

    /**
     * Bascule le mode angle DEG/RAD
     */
    toggleAngleMode() {
        this.angleMode = this.angleMode === 'DEG' ? 'RAD' : 'DEG';
        this.saveToStorage();
    }

    /**
     * Bascule le mode scientifique
     */
    toggleScientificMode(enabled) {
        this.isScientificMode = enabled;
        document.querySelectorAll('.btn-scientific').forEach(btn => {
            btn.style.display = enabled ? 'flex' : 'none';
        });
    }

    /**
     * Bascule le thème sombre/clair
     */
    toggleTheme() {
        this.theme = this.theme === 'light' ? 'dark' : 'light';
        document.body.setAttribute('data-theme', this.theme);
        this.updateThemeIcon();
        this.saveToStorage();
    }

    /**
     * Met à jour l'icône du thème
     */
    updateThemeIcon() {
        this.themeToggle.textContent = this.theme === 'light' ? '🌙' : '☀️';
    }

    /**
     * Gestion de l'historique
     */
    addToHistory(expression, result) {
        this.history.unshift({
            expression,
            result,
            timestamp: new Date().toISOString()
        });

        // Garder seulement les 50 derniers calculs
        if (this.history.length > 50) {
            this.history.pop();
        }

        this.saveToStorage();
        this.renderHistory();
    }

    clearHistory() {
        this.history = [];
        this.saveToStorage();
        this.renderHistory();
    }

    openHistory() {
        this.historyPanel.classList.add('active');
        this.overlay.classList.add('active');
        this.renderHistory();
    }

    closeHistory() {
        this.historyPanel.classList.remove('active');
        this.overlay.classList.remove('active');
    }

    renderHistory() {
        if (!this.historyList) return;

        this.historyList.innerHTML = this.history.map((item, index) => `
            <div class="history-item" onclick="calculator.useHistoryItem(${index})">
                <div class="history-expression">${item.expression}</div>
                <div class="history-result">= ${item.result}</div>
            </div>
        `).join('');
    }

    useHistoryItem(index) {
        const item = this.history[index];
        this.currentExpression = item.expression;
        this.currentResult = item.result;
        this.closeHistory();
        this.updateDisplay();
    }

    exportHistory() {
        const data = JSON.stringify(this.history, null, 2);
        const blob = new Blob([data], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'calculatrice-historique.json';
        a.click();
        URL.revokeObjectURL(url);
    }

    importHistory() {
        this.importFile.click();
    }

    handleFileImport(event) {
        const file = event.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (e) => {
            try {
                const importedHistory = JSON.parse(e.target.result);
                if (Array.isArray(importedHistory)) {
                    this.history = importedHistory.slice(0, 50);
                    this.saveToStorage();
                    this.renderHistory();
                }
            } catch (error) {
                this.showError('Fichier invalide');
            }
        };
        reader.readAsText(file);
        event.target.value = '';
    }

    /**
     * Gestion des erreurs
     */
    showError(message) {
        this.errorMessage.textContent = message;
        this.currentResult = 'Erreur';
    }

    clearError() {
        this.errorMessage.textContent = '';
    }

    /**
     * Effet visuel ripple sur les boutons
     */
    createRippleEffect(button) {
        const ripple = document.createElement('span');
        const rect = button.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = event.clientX - rect.left - size / 2;
        const y = event.clientY - rect.top - size / 2;

        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.classList.add('ripple');

        button.appendChild(ripple);

        setTimeout(() => {
            ripple.remove();
        }, 600);
    }

    /**
     * Met à jour l'affichage
     */
    updateDisplay() {
        // Expression courante
        this.expressionDisplay.textContent = this.currentExpression || '‎'; // Caractère vide

        // Résultat
        this.resultDisplay.textContent = this.currentResult;

        // Mode angle
        this.angleModeElement.textContent = this.angleMode;

        // Mémoire
        this.memoryIndicator.textContent = this.memory !== 0 ? 'M' : '';
        this.memoryStatus.textContent = this.memory !== 0 ? `M = ${this.memory}` : '';
    }
}

// Initialisation de la calculatrice lorsque la page est chargée
let calculator;

document.addEventListener('DOMContentLoaded', () => {
    calculator = new ScientificCalculator();
});

// Export pour les tests
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { ScientificCalculator };
}