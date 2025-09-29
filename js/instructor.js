class Calendar {
            constructor() {
                this.currentDate = new Date();
                this.selectedDate = null;
                this.events = {
                    '2025-07-03': ['Vencimiento - Project Hub'],
                    '2025-07-05': ['Vencimiento - Entrega final'],
                    '2025-07-04': ['Vencimiento - Revisión documentos'],
                    '2025-07-09': ['Vencimiento - Interfaces']
                };
                this.monthNames = [
                    'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
                    'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'
                ];
                this.init();
            }

            init() {
                this.render();
                this.bindEvents();
            }

            bindEvents() {
                document.getElementById('prevMonth').addEventListener('click', () => {
                    this.currentDate.setMonth(this.currentDate.getMonth() - 1);
                    this.render();
                });

                document.getElementById('nextMonth').addEventListener('click', () => {
                    this.currentDate.setMonth(this.currentDate.getMonth() + 1);
                    this.render();
                });

                document.querySelector('.new-event-btn').addEventListener('click', () => {
                    this.showNewEventModal();
                });
            }

            showNewEventModal() {
                const eventTitle = prompt('Ingresa el título del evento:');
                if (eventTitle) {
                    const selectedDateStr = this.selectedDate ? 
                        `${this.selectedDate.getFullYear()}-${String(this.selectedDate.getMonth() + 1).padStart(2, '0')}-${String(this.selectedDate.getDate()).padStart(2, '0')}` :
                        `${new Date().getFullYear()}-${String(new Date().getMonth() + 1).padStart(2, '0')}-${String(new Date().getDate()).padStart(2, '0')}`;
                    
                    if (!this.events[selectedDateStr]) {
                        this.events[selectedDateStr] = [];
                    }
                    this.events[selectedDateStr].push(eventTitle);
                    this.render();
                    this.updateEventList();
                    alert('Evento agregado exitosamente!');
                }
            }

            updateEventList() {
                const eventList = document.getElementById('eventList');
                const eventItems = eventList.querySelectorAll('.event-item');
                eventItems.forEach(item => item.remove());

                const sortedEvents = Object.entries(this.events)
                    .flatMap(([date, events]) => events.map(event => ({date, event})))
                    .sort((a, b) => new Date(a.date) - new Date(b.date));

                sortedEvents.forEach(({date, event}) => {
                    const eventDate = new Date(date);
                    const eventItem = document.createElement('div');
                    eventItem.className = 'event-item';
                    eventItem.innerHTML = `
                        <span class="event-date">${this.monthNames[eventDate.getMonth()].substring(0, 3)} ${eventDate.getDate()}</span>
                        <span class="event-title">${event}</span>
                    `;
                    eventList.appendChild(eventItem);
                });
            }

            render() {
                this.updateHeader();
                this.updateCalendar();
            }

            updateHeader() {
                const monthYear = document.getElementById('monthYear');
                monthYear.textContent = `${this.monthNames[this.currentDate.getMonth()]} ${this.currentDate.getFullYear()}`;
            }

            updateCalendar() {
                const grid = document.getElementById('calendarGrid');
                const days = grid.querySelectorAll('.calendar-day');
                days.forEach(day => day.remove());

                const year = this.currentDate.getFullYear();
                const month = this.currentDate.getMonth();
                const firstDay = new Date(year, month, 1);
                const lastDay = new Date(year, month + 1, 0);
                const startDate = new Date(firstDay);
                startDate.setDate(startDate.getDate() - (firstDay.getDay() + 6) % 7);

                const today = new Date();
                today.setHours(0, 0, 0, 0);

                for (let i = 0; i < 42; i++) {
                    const date = new Date(startDate);
                    date.setDate(startDate.getDate() + i);
                    
                    const dayElement = document.createElement('div');
                    dayElement.className = 'calendar-day';
                    dayElement.textContent = date.getDate();

                    const dateStr = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
                    
                    if (date.getMonth() !== month) {
                        dayElement.classList.add('other-month');
                    }
                    
                    if (date.getTime() === today.getTime()) {
                        dayElement.classList.add('today');
                    }
                    
                    if (this.events[dateStr]) {
                        dayElement.classList.add('has-event');
                        const indicator = document.createElement('div');
                        indicator.className = 'event-indicator';
                        dayElement.appendChild(indicator);
                    }

                    dayElement.addEventListener('click', () => {
                        document.querySelectorAll('.calendar-day.selected').forEach(el => {
                            el.classList.remove('selected');
                        });
                        dayElement.classList.add('selected');
                        this.selectedDate = date;
                    });

                    grid.appendChild(dayElement);
                }
            }
        }

        class Sidebar {
            constructor() {
                this.sidebar = document.getElementById('sidebar');
                this.menuToggle = document.getElementById('menuToggle');
                this.isCollapsed = false;
                this.init();
            }

            init() {
                this.menuToggle.addEventListener('click', () => {
                    const logoCont = document.getElementById('xd')
                    const logo = document.getElementById('logopng')
                    logo.style.display="none";
                    logoCont.style.display="none";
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

        // Initialize the application
        document.addEventListener('DOMContentLoaded', () => {
            new Calendar();
            new Sidebar();
        });