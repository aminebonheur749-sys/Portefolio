// Calculatrice Graphique - Version Corrigée
class GraphingCalculator {
    constructor() {
        this.canvas = document.getElementById('graph');
        this.ctx = this.canvas.getContext('2d');
        this.exprInput = document.getElementById('expr');
        this.plotBtn = document.getElementById('plotBtn');
        this.clearBtn = document.getElementById('clearBtn');
        this.fitBtn = document.getElementById('fitBtn');
        this.historyBtn = document.getElementById('historyBtn');
        this.docBtn = document.getElementById('docBtn');
        this.zoomInBtn = document.getElementById('zoomIn');
        this.zoomOutBtn = document.getElementById('zoomOut');
        this.resetBtn = document.getElementById('reset');
        this.gridCheckbox = document.getElementById('grid');
        this.dotsCheckbox = document.getElementById('dots');
        this.linesCheckbox = document.getElementById('lines');
        this.legendCheckbox = document.getElementById('legend');
        this.statusDiv = document.getElementById('status');
        this.historyList = document.getElementById('historyList');
        this.clearHistoryBtn = document.getElementById('clearHistoryBtn');
        this.historyModal = document.getElementById('historyModal');
        this.docModal = document.getElementById('docModal');

        // État de l'application
        this.activeFunctions = []; // Fonctions actuellement affichées
        this.historyFunctions = []; // Historique de toutes les fonctions
        this.colors = [
            '#60a5fa', '#34d399', '#fbbf24', '#a78bfa',
            '#f87171', '#2dd4bf', '#f472b6', '#fb923c'
        ];
        this.nextColorIndex = 0;

        // Paramètres de vue
        this.view = {
            xMin: -10,
            xMax: 10,
            yMin: -5,
            yMax: 5
        };

        // État de navigation
        this.isDragging = false;
        this.lastMouseX = 0;
        this.lastMouseY = 0;

        this.init();
    }

    init() {
        // Redimensionnement du canvas
        this.resizeCanvas();
        window.addEventListener('resize', () => this.resizeCanvas());

        // Événements des boutons
        this.plotBtn.addEventListener('click', () => this.plotFunction());
        this.clearBtn.addEventListener('click', () => this.clearAll());
        this.fitBtn.addEventListener('click', () => this.fitToFunctions());
        this.historyBtn.addEventListener('click', () => this.showHistory());
        this.docBtn.addEventListener('click', () => this.showDocumentation());
        this.zoomInBtn.addEventListener('click', () => this.zoom(1.2));
        this.zoomOutBtn.addEventListener('click', () => this.zoom(0.8));
        this.resetBtn.addEventListener('click', () => this.resetView());
        this.clearHistoryBtn.addEventListener('click', () => this.clearHistory());

        // Événements de navigation
        this.canvas.addEventListener('mousedown', (e) => this.startDrag(e));
        this.canvas.addEventListener('mousemove', (e) => this.drag(e));
        this.canvas.addEventListener('mouseup', () => this.endDrag());
        this.canvas.addEventListener('wheel', (e) => this.handleWheel(e));

        // Événements des options
        this.gridCheckbox.addEventListener('change', () => this.draw());
        this.dotsCheckbox.addEventListener('change', () => this.draw());
        this.linesCheckbox.addEventListener('change', () => this.draw());
        this.legendCheckbox.addEventListener('change', () => this.draw());

        // Événements des modales
        document.querySelectorAll('.close').forEach(closeBtn => {
            closeBtn.addEventListener('click', (e) => {
                const modalId = e.target.getAttribute('data-modal');
                this.hideModal(modalId);
            });
        });

        window.addEventListener('click', (e) => {
            if (e.target === this.historyModal) this.hideModal('historyModal');
            if (e.target === this.docModal) this.hideModal('docModal');
        });

        // Entrée pour tracer la fonction
        this.exprInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.plotFunction();
            }
        });

        // Dessin initial
        this.draw();

        this.updateStatus('Prêt', 'success');
    }

    resizeCanvas() {
        const rect = this.canvas.getBoundingClientRect();
        this.canvas.width = rect.width;
        this.canvas.height = rect.height;
        this.draw();
    }

    // Conversion de coordonnées
    toCanvasX(x) {
        return (x - this.view.xMin) / (this.view.xMax - this.view.xMin) * this.canvas.width;
    }

    toCanvasY(y) {
        return this.canvas.height - (y - this.view.yMin) / (this.view.yMax - this.view.yMin) * this.canvas.height;
    }

    toMathX(canvasX) {
        return canvasX / this.canvas.width * (this.view.xMax - this.view.xMin) + this.view.xMin;
    }

    toMathY(canvasY) {
        return (this.canvas.height - canvasY) / this.canvas.height * (this.view.yMax - this.view.yMin) + this.view.yMin;
    }

    // Évaluation sécurisée d'expressions mathématiques
    evaluateExpression(expr, x) {
        try {
            // Nettoyer et préparer l'expression
            expr = expr.trim().toLowerCase();

            // Remplacer les notations alternatives
            expr = expr.replace(/\^/g, '**');

            // Remplacer les fonctions avec préfixe Math.
            expr = expr.replace(/sin\(/g, 'Math.sin(');
            expr = expr.replace(/cos\(/g, 'Math.cos(');
            expr = expr.replace(/tan\(/g, 'Math.tan(');
            expr = expr.replace(/log\(/g, 'Math.log(');
            expr = expr.replace(/exp\(/g, 'Math.exp(');
            expr = expr.replace(/sqrt\(/g, 'Math.sqrt(');
            expr = expr.replace(/abs\(/g, 'Math.abs(');
            expr = expr.replace(/pi/g, 'Math.PI');
            expr = expr.replace(/e/g, 'Math.E');

            // Vérifier la sécurité de l'expression
            if (!/^[0-9x+\-*/().\sMath]+$/.test(expr.replace(/Math\.(sin|cos|tan|log|exp|sqrt|abs|PI|E)/g, ''))) {
                throw new Error('Expression contient des caractères non autorisés');
            }

            // Créer une fonction sécurisée
            const safeFunction = new Function('x', `
                "use strict";
                try {
                    return ${expr};
                } catch (error) {
                    return NaN;
                }
            `);

            const result = safeFunction(x);

            // Vérifier si le résultat est valide
            if (typeof result !== 'number' || isNaN(result) || !isFinite(result)) {
                return NaN;
            }

            return result;

        } catch (error) {
            throw new Error(`Erreur d'évaluation: ${error.message}`);
        }
    }

    // Tracer une fonction
    plotFunction() {
        const expr = this.exprInput.value.trim();

        if (!expr) {
            this.updateStatus('Veuillez entrer une expression', 'error');
            return;
        }

        try {
            // Vérifier que l'expression est valide
            this.evaluateExpression(expr, 0);

            // Vérifier si la fonction existe déjà dans les fonctions actives
            const exists = this.activeFunctions.some(func => func.expression === expr);
            if (exists) {
                this.updateStatus('Cette fonction est déjà tracée', 'error');
                return;
            }

            // Ajouter à l'historique (si pas déjà présent)
            const historyExists = this.historyFunctions.some(func => func.expression === expr);
            if (!historyExists) {
                const color = this.colors[this.historyFunctions.length % this.colors.length];
                this.historyFunctions.push({
                    expression: expr,
                    color: color,
                    points: []
                });
            }

            // Ajouter la fonction aux fonctions actives
            const activeColor = this.colors[this.activeFunctions.length % this.colors.length];
            this.activeFunctions.push({
                expression: expr,
                color: activeColor,
                points: []
            });

            // Mettre à jour l'historique
            this.updateHistoryDisplay();

            // Redessiner le graphique
            this.draw();

            this.updateStatus(`Fonction tracée: ${expr}`, 'success');

            // Effacer le champ de saisie
            this.exprInput.value = '';

        } catch (error) {
            this.updateStatus(error.message, 'error');
        }
    }

    // Effacer toutes les fonctions actives
    clearAll() {
        this.activeFunctions = [];
        this.draw();
        this.updateStatus('Toutes les fonctions effacées', 'success');
    }

    // Effacer l'historique complet
    clearHistory() {
        this.historyFunctions = [];
        this.activeFunctions = [];
        this.updateHistoryDisplay();
        this.draw();
        this.hideModal('historyModal');
        this.updateStatus('Historique effacé', 'success');
    }

    // Supprimer une fonction spécifique de l'historique
    removeFromHistory(index) {
        const removedFunc = this.historyFunctions[index];
        this.historyFunctions.splice(index, 1);

        // Retirer aussi des fonctions actives si présente
        this.activeFunctions = this.activeFunctions.filter(func => func.expression !== removedFunc.expression);

        this.updateHistoryDisplay();
        this.draw();
        this.updateStatus('Fonction supprimée de l\'historique', 'success');
    }

    // Ajouter une fonction de l'historique aux fonctions actives
    addFromHistory(index) {
        const func = this.historyFunctions[index];

        // Vérifier si la fonction est déjà active
        const exists = this.activeFunctions.some(f => f.expression === func.expression);
        if (exists) {
            this.updateStatus('Cette fonction est déjà tracée', 'error');
            return;
        }

        // Ajouter aux fonctions actives
        const activeColor = this.colors[this.activeFunctions.length % this.colors.length];
        this.activeFunctions.push({
            expression: func.expression,
            color: activeColor,
            points: []
        });

        this.draw();
        this.updateStatus(`Fonction ajoutée: ${func.expression}`, 'success');
    }

    // Mettre à jour l'affichage de l'historique
    updateHistoryDisplay() {
        this.historyList.innerHTML = '';

        if (this.historyFunctions.length === 0) {
            this.historyList.innerHTML = '<div class="empty-history">Aucune fonction dans l\'historique</div>';
            return;
        }

        this.historyFunctions.forEach((func, index) => {
            const isActive = this.activeFunctions.some(f => f.expression === func.expression);

            const item = document.createElement('div');
            item.className = 'history-item';
            item.style.borderLeftColor = func.color;
            item.style.opacity = isActive ? '1' : '0.7';

            item.innerHTML = `
                <div style="display: flex; align-items: center; flex: 1;">
                    <div class="history-color" style="background-color: ${func.color}"></div>
                    <div class="history-expr">${func.expression}</div>
                </div>
                <div class="history-actions">
                    <button title="Ajouter au graphique" onclick="calculator.addFromHistory(${index})">+</button>
                    <button class="delete-btn" title="Supprimer de l'historique" onclick="calculator.removeFromHistory(${index})">×</button>
                </div>
            `;

            this.historyList.appendChild(item);
        });
    }

    // Ajuster la vue à toutes les fonctions actives
    fitToFunctions() {
        if (this.activeFunctions.length === 0) {
            this.updateStatus('Aucune fonction à ajuster', 'error');
            return;
        }

        let xMin = Infinity,
            xMax = -Infinity;
        let yMin = Infinity,
            yMax = -Infinity;
        let hasValidPoints = false;

        // Calculer les points pour chaque fonction active
        this.activeFunctions.forEach(func => {
            const points = this.calculatePoints(func.expression);
            func.points = points;

            points.forEach(point => {
                if (!isNaN(point.y) && isFinite(point.y)) {
                    xMin = Math.min(xMin, point.x);
                    xMax = Math.max(xMax, point.x);
                    yMin = Math.min(yMin, point.y);
                    yMax = Math.max(yMax, point.y);
                    hasValidPoints = true;
                }
            });
        });

        // Si aucune valeur valide n'a été trouvée
        if (!hasValidPoints) {
            this.updateStatus('Aucune valeur valide pour l\'ajustement', 'error');
            return;
        }

        // Ajouter une marge
        const xMargin = Math.max((xMax - xMin) * 0.1, 0.1);
        const yMargin = Math.max((yMax - yMin) * 0.1, 0.1);

        this.view.xMin = xMin - xMargin;
        this.view.xMax = xMax + xMargin;
        this.view.yMin = yMin - yMargin;
        this.view.yMax = yMax + yMargin;

        this.draw();
        this.updateStatus('Vue ajustée à toutes les fonctions', 'success');
    }

    // Calculer les points d'une fonction
    calculatePoints(expression) {
        const points = [];
        const step = (this.view.xMax - this.view.xMin) / this.canvas.width;

        for (let i = 0; i <= this.canvas.width; i++) {
            const x = this.toMathX(i);
            try {
                const y = this.evaluateExpression(expression, x);

                if (isNaN(y) || !isFinite(y)) {
                    points.push({ x, y: NaN });
                } else {
                    points.push({ x, y });
                }
            } catch (error) {
                points.push({ x, y: NaN });
            }
        }

        return points;
    }

    // Zoom
    zoom(factor) {
        const centerX = (this.view.xMin + this.view.xMax) / 2;
        const centerY = (this.view.yMin + this.view.yMax) / 2;

        const width = (this.view.xMax - this.view.xMin) / factor;
        const height = (this.view.yMax - this.view.yMin) / factor;

        this.view.xMin = centerX - width / 2;
        this.view.xMax = centerX + width / 2;
        this.view.yMin = centerY - height / 2;
        this.view.yMax = centerY + height / 2;

        this.draw();
    }

    // Réinitialiser la vue
    resetView() {
        this.view.xMin = -10;
        this.view.xMax = 10;
        this.view.yMin = -5;
        this.view.yMax = 5;
        this.draw();
        this.updateStatus('Vue réinitialisée', 'success');
    }

    // Navigation par glisser-déposer
    startDrag(e) {
        this.isDragging = true;
        this.lastMouseX = e.clientX;
        this.lastMouseY = e.clientY;
        this.canvas.style.cursor = 'grabbing';
    }

    drag(e) {
        if (!this.isDragging) return;

        const deltaX = e.clientX - this.lastMouseX;
        const deltaY = e.clientY - this.lastMouseY;

        const dx = (this.view.xMax - this.view.xMin) * (-deltaX / this.canvas.width);
        const dy = (this.view.yMax - this.view.yMin) * (deltaY / this.canvas.height);

        this.view.xMin += dx;
        this.view.xMax += dx;
        this.view.yMin += dy;
        this.view.yMax += dy;

        this.lastMouseX = e.clientX;
        this.lastMouseY = e.clientY;

        this.draw();
    }

    endDrag() {
        this.isDragging = false;
        this.canvas.style.cursor = 'crosshair';
    }

    // Zoom avec la molette
    handleWheel(e) {
        e.preventDefault();
        const factor = e.deltaY > 0 ? 0.9 : 1.1;
        this.zoom(factor);
    }

    // Affichage des modales
    showHistory() {
        this.updateHistoryDisplay();
        this.historyModal.style.display = 'block';
    }

    showDocumentation() {
        this.docModal.style.display = 'block';
    }

    hideModal(modalId) {
        document.getElementById(modalId).style.display = 'none';
    }

    // Mise à jour du statut
    updateStatus(message, type = '') {
        this.statusDiv.textContent = message;
        this.statusDiv.className = 'status';
        if (type) {
            this.statusDiv.classList.add(type);
        }
    }

    // Dessin du graphique
    draw() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

        // Dessiner la grille
        if (this.gridCheckbox.checked) {
            this.drawGrid();
        }

        // Dessiner les axes
        this.drawAxes();

        // Dessiner les fonctions actives
        this.activeFunctions.forEach((func, index) => {
            const points = this.calculatePoints(func.expression);
            func.points = points;

            // Dessiner les lignes si activé
            if (this.linesCheckbox.checked) {
                this.drawFunctionLines(points, func.color);
            }

            // Dessiner les points si activé
            if (this.dotsCheckbox.checked) {
                this.drawFunctionPoints(points, func.color);
            }
        });

        // Dessiner la légende
        if (this.legendCheckbox.checked && this.activeFunctions.length > 0) {
            this.drawLegend();
        }
    }

    // Dessiner la grille
    drawGrid() {
        this.ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
        this.ctx.lineWidth = 1;

        // Lignes verticales
        const xStep = this.getGridStep(this.view.xMin, this.view.xMax);
        for (let x = Math.ceil(this.view.xMin / xStep) * xStep; x <= this.view.xMax; x += xStep) {
            if (Math.abs(x) < 1e-10) continue;

            const canvasX = this.toCanvasX(x);
            this.ctx.beginPath();
            this.ctx.moveTo(canvasX, 0);
            this.ctx.lineTo(canvasX, this.canvas.height);
            this.ctx.stroke();
        }

        // Lignes horizontales
        const yStep = this.getGridStep(this.view.yMin, this.view.yMax);
        for (let y = Math.ceil(this.view.yMin / yStep) * yStep; y <= this.view.yMax; y += yStep) {
            if (Math.abs(y) < 1e-10) continue;

            const canvasY = this.toCanvasY(y);
            this.ctx.beginPath();
            this.ctx.moveTo(0, canvasY);
            this.ctx.lineTo(this.canvas.width, canvasY);
            this.ctx.stroke();
        }
    }

    // Obtenir le pas de grille approprié
    getGridStep(min, max) {
        const range = max - min;
        const step = Math.pow(10, Math.floor(Math.log10(range)));

        if (range / step > 10) return step * 2;
        if (range / step < 5) return step / 2;
        return step;
    }

    // Dessiner les axes
    drawAxes() {
        this.ctx.strokeStyle = 'rgba(255, 255, 255, 0.5)';
        this.ctx.lineWidth = 1.5;

        // Axe X
        if (this.view.yMin <= 0 && this.view.yMax >= 0) {
            const yZero = this.toCanvasY(0);
            this.ctx.beginPath();
            this.ctx.moveTo(0, yZero);
            this.ctx.lineTo(this.canvas.width, yZero);
            this.ctx.stroke();
        }

        // Axe Y
        if (this.view.xMin <= 0 && this.view.xMax >= 0) {
            const xZero = this.toCanvasX(0);
            this.ctx.beginPath();
            this.ctx.moveTo(xZero, 0);
            this.ctx.lineTo(xZero, this.canvas.height);
            this.ctx.stroke();
        }
    }

    // Dessiner les lignes d'une fonction
    drawFunctionLines(points, color) {
        this.ctx.strokeStyle = color;
        this.ctx.lineWidth = 2;
        this.ctx.beginPath();

        let firstPoint = true;

        for (let i = 0; i < points.length; i++) {
            const point = points[i];

            if (isNaN(point.y) || !isFinite(point.y)) {
                firstPoint = true;
                continue;
            }

            const canvasX = this.toCanvasX(point.x);
            const canvasY = this.toCanvasY(point.y);

            // Vérifier si le point est dans la vue
            if (point.y < this.view.yMin || point.y > this.view.yMax) {
                firstPoint = true;
                continue;
            }

            if (firstPoint) {
                this.ctx.moveTo(canvasX, canvasY);
                firstPoint = false;
            } else {
                this.ctx.lineTo(canvasX, canvasY);
            }
        }

        this.ctx.stroke();
    }

    // Dessiner les points d'une fonction
    drawFunctionPoints(points, color) {
        this.ctx.fillStyle = color;

        for (let i = 0; i < points.length; i += 5) { // Échantillonner pour éviter la surcharge
            const point = points[i];
            if (!isNaN(point.y) && isFinite(point.y)) {
                const canvasX = this.toCanvasX(point.x);
                const canvasY = this.toCanvasY(point.y);

                if (point.y >= this.view.yMin && point.y <= this.view.yMax) {
                    this.ctx.beginPath();
                    this.ctx.arc(canvasX, canvasY, 3, 0, Math.PI * 2);
                    this.ctx.fill();
                }
            }
        }
    }

    // Dessiner la légende
    drawLegend() {
        const legendX = this.canvas.width - 180;
        const legendY = 20;
        const itemHeight = 25;

        this.ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
        this.ctx.strokeStyle = 'rgba(255, 255, 255, 0.3)';
        this.ctx.lineWidth = 1;

        // Fond de la légende
        this.ctx.beginPath();
        this.ctx.roundRect(legendX - 10, legendY - 10, 170, this.activeFunctions.length * itemHeight + 10, 5);
        this.ctx.fill();
        this.ctx.stroke();

        // Éléments de légende
        this.activeFunctions.forEach((func, index) => {
            const y = legendY + index * itemHeight;

            // Couleur
            this.ctx.fillStyle = func.color;
            this.ctx.beginPath();
            this.ctx.arc(legendX, y, 6, 0, Math.PI * 2);
            this.ctx.fill();

            // Texte
            this.ctx.fillStyle = 'white';
            this.ctx.font = '12px Inter, sans-serif';

            // Tronquer l'expression si trop longue
            let displayExpr = func.expression;
            if (displayExpr.length > 20) {
                displayExpr = displayExpr.substring(0, 17) + '...';
            }

            this.ctx.fillText(displayExpr, legendX + 15, y + 4);
        });
    }
}

// Initialisation de la calculatrice
let calculator;

document.addEventListener('DOMContentLoaded', () => {
    calculator = new GraphingCalculator();
});