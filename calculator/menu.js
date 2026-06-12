// Gestionnaire de navigation entre les modes de calculatrice
class CalculatorManager {
    constructor() {
        this.currentMode = 'scientific';
        this.isMenuOpen = false;

        this.menuIcon = document.getElementById('menuIcon');
        this.menuDropdown = document.getElementById('menuDropdown');
        this.menuItems = document.querySelectorAll('.menu-item');
        this.calculatorViews = document.querySelectorAll('.calculator-view');
        this.floatingMenu = document.querySelector('.floating-menu');

        this.init();
    }

    init() {
        // Événement pour l'icône du menu
        this.menuIcon.addEventListener('click', (e) => {
            e.stopPropagation();
            this.toggleMenu();
        });

        // Événements pour les items du menu
        this.menuItems.forEach(item => {
            item.addEventListener('click', (e) => {
                const mode = e.currentTarget.dataset.mode;
                this.switchMode(mode);
                this.closeMenu();
            });
        });

        // Fermer le menu en cliquant en dehors
        document.addEventListener('click', () => {
            this.closeMenu();
        });

        // Empêcher la fermeture quand on clique dans le menu
        this.menuDropdown.addEventListener('click', (e) => {
            e.stopPropagation();
        });

        // Initialiser avec le mode scientifique
        this.switchMode('scientific');
        this.closeMenu();
    }

    toggleMenu() {
        if (this.isMenuOpen) {
            this.closeMenu();
        } else {
            this.openMenu();
        }
    }

    openMenu() {
        this.menuDropdown.classList.add('active');
        this.menuIcon.classList.add('active');
        this.isMenuOpen = true;
    }

    closeMenu() {
        this.menuDropdown.classList.remove('active');
        this.menuIcon.classList.remove('active');
        this.isMenuOpen = false;
    }

    switchMode(mode) {
        // Mettre à jour les items actifs
        this.menuItems.forEach(item => {
            if (item.dataset.mode === mode) {
                item.classList.add('active');
            } else {
                item.classList.remove('active');
            }
        });

        // Mettre à jour les vues actives
        this.calculatorViews.forEach(view => {
            if (view.id === `${mode}-view`) {
                view.classList.add('active');
            } else {
                view.classList.remove('active');
            }
        });

        this.currentMode = mode;

        // Ajuster la hauteur des iframes
        setTimeout(() => {
            this.adjustIframeHeights();
        }, 100);

        console.log(`Mode changé: ${mode}`);
    }

    adjustIframeHeights() {
        const iframes = document.querySelectorAll('iframe');

        iframes.forEach(iframe => {
            // Réinitialiser la hauteur
            iframe.style.height = 'auto';

            // Définir une hauteur minimale
            if (this.currentMode === 'combined') {
                iframe.style.minHeight = '500px';
            } else {
                iframe.style.minHeight = '600px';
            }

            // Ajuster la hauteur en fonction du contenu
            try {
                const iframeDocument = iframe.contentDocument || iframe.contentWindow.document;
                const iframeBody = iframeDocument.body;
                const iframeHeight = iframeBody.scrollHeight;

                // Ajouter une marge pour éviter les barres de défilement
                iframe.style.height = (iframeHeight + 20) + 'px';
            } catch (e) {
                // Gérer les erreurs CORS
                console.log("Impossible d'accéder au contenu de l'iframe en raison des restrictions CORS");
            }
        });
    }
}

// Initialiser l'application lorsque la page est chargée
document.addEventListener('DOMContentLoaded', () => {
    const calculatorManager = new CalculatorManager();

    // Ajuster les iframes lors du redimensionnement de la fenêtre
    window.addEventListener('resize', () => {
        calculatorManager.adjustIframeHeights();
    });

    // Ajuster les iframes après un délai pour s'assurer que tout est chargé
    window.addEventListener('load', () => {
        setTimeout(() => {
            calculatorManager.adjustIframeHeights();
        }, 500);
    });
});