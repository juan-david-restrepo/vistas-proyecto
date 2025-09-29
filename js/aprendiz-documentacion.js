 class Sidebar {
            constructor() {
                this.sidebar = document.getElementById('sidebar');
                this.menuToggle = document.getElementById('menuToggle');
                this.isCollapsed = false;
                this.init();
            }

            init() {
                this.menuToggle.addEventListener('click', () => {
                    this.toggle();
                });
            }

            toggle() {
                this.isCollapsed = !this.isCollapsed;
                if (this.isCollapsed) {
                    this.sidebar.classList.add('collapsed');
                } else {
                    this.sidebar.classList.remove('collapsed');
                }
            }
        }

        // Document card interactions
        document.addEventListener('DOMContentLoaded', () => {
            new Sidebar();
            
            // Add click functionality to document cards
            const documentCards = document.querySelectorAll('.document-card');
            documentCards.forEach(card => {
                card.addEventListener('click', () => {
                    const title = card.querySelector('.document-title').textContent;
                    alert(`Abriendo documento: ${title}`);
                });
            });
        });