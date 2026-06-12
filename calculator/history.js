// history.js
// Gestion de l'historique des calculs et des graphiques

class HistoryManager {
    constructor() {
        this.history = [];
        this.maxHistorySize = 50;
        this.loadHistory();
    }

    // Ajouter un élément à l'historique
    addEntry(expression, result, type = 'calculation') {
        const entry = {
            id: Date.now(),
            expression,
            result,
            type,
            timestamp: new Date().toLocaleString()
        };

        this.history.unshift(entry);

        // Limiter la taille de l'historique
        if (this.history.length > this.maxHistorySize) {
            this.history.pop();
        }

        this.saveHistory();
        return entry;
    }

    // Récupérer l'historique complet
    getAll() {
        return this.history;
    }

    // Récupérer les entrées par type
    getByType(type) {
        return this.history.filter(entry => entry.type === type);
    }

    // Supprimer une entrée par ID
    removeEntry(id) {
        this.history = this.history.filter(entry => entry.id !== id);
        this.saveHistory();
    }

    // Vider l'historique
    clear() {
        this.history = [];
        this.saveHistory();
    }

    // Sauvegarder l'historique dans le localStorage
    saveHistory() {
        try {
            localStorage.setItem('calculatorHistory', JSON.stringify(this.history));
        } catch (error) {
            console.error('Erreur lors de la sauvegarde de l\'historique:', error);
        }
    }

    // Charger l'historique depuis le localStorage
    loadHistory() {
        try {
            const saved = localStorage.getItem('calculatorHistory');
            if (saved) {
                this.history = JSON.parse(saved);
            }
        } catch (error) {
            console.error('Erreur lors du chargement de l\'historique:', error);
            this.history = [];
        }
    }

    // Exporter l'historique au format JSON
    exportToJSON() {
        return JSON.stringify(this.history, null, 2);
    }

    // Importer l'historique depuis un JSON
    importFromJSON(jsonString) {
        try {
            const imported = JSON.parse(jsonString);
            if (Array.isArray(imported)) {
                this.history = imported;
                this.saveHistory();
                return true;
            }
        } catch (error) {
            console.error('Erreur lors de l\'import de l\'historique:', error);
        }
        return false;
    }
}

// Exporter pour utilisation dans d'autres fichiers
if (typeof module !== 'undefined' && module.exports) {
    module.exports = HistoryManager;
}