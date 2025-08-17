// USC Transportation Schedule App
class TransportationScheduleApp {
    constructor() {
        // Schedule data from provided JSON
        this.scheduleData = {
            "routes": [
                "C Route",
                "Intercampus (ICS) UPC-Union Station-HSC",
                "Marina Del Rey Shuttle",
                "Parking Center",
                "SC Tower (SCT) to UPC",
                "Union Station to HSC",
                "Union Station to UPC",
                "Weekend Intercampus Shuttle"
            ],
            "schedule_data": {
                "C Route": [
                    {"route": "C Route", "time": "6:30 AM", "time_24hr": "06:30", "destination": "C Route", "day_type": "Weekday"},
                    {"route": "C Route", "time": "7:00 AM", "time_24hr": "07:00", "destination": "C Route", "day_type": "Weekday"},
                    {"route": "C Route", "time": "7:30 AM", "time_24hr": "07:30", "destination": "C Route", "day_type": "Weekday"},
                    {"route": "C Route", "time": "8:00 AM", "time_24hr": "08:00", "destination": "C Route", "day_type": "Weekday"},
                    {"route": "C Route", "time": "8:30 AM", "time_24hr": "08:30", "destination": "C Route", "day_type": "Weekday"},
                    {"route": "C Route", "time": "9:00 AM", "time_24hr": "09:00", "destination": "C Route", "day_type": "Weekday"},
                    {"route": "C Route", "time": "9:30 AM", "time_24hr": "09:30", "destination": "C Route", "day_type": "Weekday"},
                    {"route": "C Route", "time": "10:00 AM", "time_24hr": "10:00", "destination": "C Route", "day_type": "Weekday"},
                    {"route": "C Route", "time": "10:30 AM", "time_24hr": "10:30", "destination": "C Route", "day_type": "Weekday"},
                    {"route": "C Route", "time": "11:00 AM", "time_24hr": "11:00", "destination": "C Route", "day_type": "Weekday"},
                    {"route": "C Route", "time": "11:30 AM", "time_24hr": "11:30", "destination": "C Route", "day_type": "Weekday"}
                ],
                "Intercampus (ICS) UPC-Union Station-HSC": [
                    {"route": "Intercampus (ICS) UPC-Union Station-HSC", "time": "7:00 AM", "time_24hr": "07:00", "destination": "UPC-Union Station-HSC", "day_type": "Weekday"},
                    {"route": "Intercampus (ICS) UPC-Union Station-HSC", "time": "7:40 AM", "time_24hr": "07:40", "destination": "UPC-Union Station-HSC", "day_type": "Weekday"},
                    {"route": "Intercampus (ICS) UPC-Union Station-HSC", "time": "8:20 AM", "time_24hr": "08:20", "destination": "UPC-Union Station-HSC", "day_type": "Weekday"},
                    {"route": "Intercampus (ICS) UPC-Union Station-HSC", "time": "9:00 AM", "time_24hr": "09:00", "destination": "UPC-Union Station-HSC", "day_type": "Weekday"},
                    {"route": "Intercampus (ICS) UPC-Union Station-HSC", "time": "9:30 AM", "time_24hr": "09:30", "destination": "UPC-Union Station-HSC", "day_type": "Weekday"},
                    {"route": "Intercampus (ICS) UPC-Union Station-HSC", "time": "10:00 AM", "time_24hr": "10:00", "destination": "UPC-Union Station-HSC", "day_type": "Weekday"},
                    {"route": "Intercampus (ICS) UPC-Union Station-HSC", "time": "10:30 AM", "time_24hr": "10:30", "destination": "UPC-Union Station-HSC", "day_type": "Weekday"},
                    {"route": "Intercampus (ICS) UPC-Union Station-HSC", "time": "11:00 AM", "time_24hr": "11:00", "destination": "UPC-Union Station-HSC", "day_type": "Weekday"},
                    {"route": "Intercampus (ICS) UPC-Union Station-HSC", "time": "11:30 AM", "time_24hr": "11:30", "destination": "UPC-Union Station-HSC", "day_type": "Weekday"},
                    {"route": "Intercampus (ICS) UPC-Union Station-HSC", "time": "12:00 PM", "time_24hr": "12:00", "destination": "UPC-Union Station-HSC", "day_type": "Weekday"},
                    {"route": "Intercampus (ICS) UPC-Union Station-HSC", "time": "12:30 PM", "time_24hr": "12:30", "destination": "UPC-Union Station-HSC", "day_type": "Weekday"},
                    {"route": "Intercampus (ICS) UPC-Union Station-HSC", "time": "1:00 PM", "time_24hr": "13:00", "destination": "UPC-Union Station-HSC", "day_type": "Weekday"},
                    {"route": "Intercampus (ICS) UPC-Union Station-HSC", "time": "1:30 PM", "time_24hr": "13:30", "destination": "UPC-Union Station-HSC", "day_type": "Weekday"},
                    {"route": "Intercampus (ICS) UPC-Union Station-HSC", "time": "2:00 PM", "time_24hr": "14:00", "destination": "UPC-Union Station-HSC", "day_type": "Weekday"},
                    {"route": "Intercampus (ICS) UPC-Union Station-HSC", "time": "2:20 PM", "time_24hr": "14:20", "destination": "UPC-Union Station-HSC", "day_type": "Weekday"},
                    {"route": "Intercampus (ICS) UPC-Union Station-HSC", "time": "2:30 PM", "time_24hr": "14:30", "destination": "UPC-Union Station-HSC", "day_type": "Weekday"},
                    {"route": "Intercampus (ICS) UPC-Union Station-HSC", "time": "2:50 PM", "time_24hr": "14:50", "destination": "UPC-Union Station-HSC", "day_type": "Weekday"},
                    {"route": "Intercampus (ICS) UPC-Union Station-HSC", "time": "3:05 PM", "time_24hr": "15:05", "destination": "UPC-Union Station-HSC", "day_type": "Weekday"},
                    {"route": "Intercampus (ICS) UPC-Union Station-HSC", "time": "3:45 PM", "time_24hr": "15:45", "destination": "UPC-Union Station-HSC", "day_type": "Weekday"},
                    {"route": "Intercampus (ICS) UPC-Union Station-HSC", "time": "4:20 PM", "time_24hr": "16:20", "destination": "UPC-Union Station-HSC", "day_type": "Weekday"},
                    {"route": "Intercampus (ICS) UPC-Union Station-HSC", "time": "4:45 PM", "time_24hr": "16:45", "destination": "UPC-Union Station-HSC", "day_type": "Weekday"},
                    {"route": "Intercampus (ICS) UPC-Union Station-HSC", "time": "5:10 PM", "time_24hr": "17:10", "destination": "UPC-Union Station-HSC", "day_type": "Weekday"},
                    {"route": "Intercampus (ICS) UPC-Union Station-HSC", "time": "6:05 PM", "time_24hr": "18:05", "destination": "UPC-Union Station-HSC", "day_type": "Weekday"},
                    {"route": "Intercampus (ICS) UPC-Union Station-HSC", "time": "6:50 PM", "time_24hr": "18:50", "destination": "UPC-Union Station-HSC", "day_type": "Weekday"},
                    {"route": "Intercampus (ICS) UPC-Union Station-HSC", "time": "7:35 PM", "time_24hr": "19:35", "destination": "UPC-Union Station-HSC", "day_type": "Weekday"},
                    {"route": "Intercampus (ICS) UPC-Union Station-HSC", "time": "8:00 PM", "time_24hr": "20:00", "destination": "UPC-Union Station-HSC", "day_type": "Weekday"},
                    {"route": "Intercampus (ICS) UPC-Union Station-HSC", "time": "8:40 PM", "time_24hr": "20:40", "destination": "UPC-Union Station-HSC", "day_type": "Weekday"},
                    {"route": "Intercampus (ICS) UPC-Union Station-HSC", "time": "9:20 PM", "time_24hr": "21:20", "destination": "UPC-Union Station-HSC", "day_type": "Weekday"}
                ],
                "Marina Del Rey Shuttle": [
                    {"route": "Marina Del Rey Shuttle", "time": "8:05 AM", "time_24hr": "08:05", "destination": "UPC-ICT", "day_type": "Weekday"},
                    {"route": "Marina Del Rey Shuttle", "time": "8:40 AM", "time_24hr": "08:40", "destination": "ICT-ISI", "day_type": "Weekday"},
                    {"route": "Marina Del Rey Shuttle", "time": "8:50 AM", "time_24hr": "08:50", "destination": "ISI-UPC", "day_type": "Weekday"},
                    {"route": "Marina Del Rey Shuttle", "time": "10:00 AM", "time_24hr": "10:00", "destination": "UPC-ICT", "day_type": "Weekday"},
                    {"route": "Marina Del Rey Shuttle", "time": "10:35 AM", "time_24hr": "10:35", "destination": "ICT-ISI", "day_type": "Weekday"},
                    {"route": "Marina Del Rey Shuttle", "time": "10:45 AM", "time_24hr": "10:45", "destination": "ISI-UPC", "day_type": "Weekday"},
                    {"route": "Marina Del Rey Shuttle", "time": "3:40 PM", "time_24hr": "15:40", "destination": "UPC-ICT", "day_type": "Weekday"},
                    {"route": "Marina Del Rey Shuttle", "time": "4:15 PM", "time_24hr": "16:15", "destination": "ICT-ISI", "day_type": "Weekday"},
                    {"route": "Marina Del Rey Shuttle", "time": "4:25 PM", "time_24hr": "16:25", "destination": "ISI-UPC", "day_type": "Weekday"},
                    {"route": "Marina Del Rey Shuttle", "time": "5:45 PM", "time_24hr": "17:45", "destination": "UPC-ICT", "day_type": "Weekday"},
                    {"route": "Marina Del Rey Shuttle", "time": "6:25 PM", "time_24hr": "18:25", "destination": "ICT-ISI", "day_type": "Weekday"},
                    {"route": "Marina Del Rey Shuttle", "time": "6:35 PM", "time_24hr": "18:35", "destination": "ISI-UPC", "day_type": "Weekday"}
                ],
                "Weekend Intercampus Shuttle": [
                    {"route": "Weekend Intercampus Shuttle", "time": "8:30 AM", "time_24hr": "08:30", "destination": "UPC-US", "day_type": "Weekend"},
                    {"route": "Weekend Intercampus Shuttle", "time": "8:45 AM", "time_24hr": "08:45", "destination": "US-HSC", "day_type": "Weekend"},
                    {"route": "Weekend Intercampus Shuttle", "time": "9:05 AM", "time_24hr": "09:05", "destination": "HSC-US", "day_type": "Weekend"},
                    {"route": "Weekend Intercampus Shuttle", "time": "9:15 AM", "time_24hr": "09:15", "destination": "US-UPC", "day_type": "Weekend"},
                    {"route": "Weekend Intercampus Shuttle", "time": "9:55 AM", "time_24hr": "09:55", "destination": "UPC-US", "day_type": "Weekend"},
                    {"route": "Weekend Intercampus Shuttle", "time": "10:10 AM", "time_24hr": "10:10", "destination": "US-HSC", "day_type": "Weekend"},
                    {"route": "Weekend Intercampus Shuttle", "time": "10:30 AM", "time_24hr": "10:30", "destination": "HSC-US", "day_type": "Weekend"},
                    {"route": "Weekend Intercampus Shuttle", "time": "10:40 AM", "time_24hr": "10:40", "destination": "US-UPC", "day_type": "Weekend"},
                    {"route": "Weekend Intercampus Shuttle", "time": "12:20 PM", "time_24hr": "12:20", "destination": "UPC-US", "day_type": "Weekend"},
                    {"route": "Weekend Intercampus Shuttle", "time": "12:35 PM", "time_24hr": "12:35", "destination": "US-HSC", "day_type": "Weekend"},
                    {"route": "Weekend Intercampus Shuttle", "time": "12:55 PM", "time_24hr": "12:55", "destination": "HSC-US", "day_type": "Weekend"},
                    {"route": "Weekend Intercampus Shuttle", "time": "1:05 PM", "time_24hr": "13:05", "destination": "US-UPC", "day_type": "Weekend"},
                    {"route": "Weekend Intercampus Shuttle", "time": "1:25 PM", "time_24hr": "13:25", "destination": "UPC-US", "day_type": "Weekend"},
                    {"route": "Weekend Intercampus Shuttle", "time": "1:40 PM", "time_24hr": "13:40", "destination": "US-HSC", "day_type": "Weekend"},
                    {"route": "Weekend Intercampus Shuttle", "time": "2:00 PM", "time_24hr": "14:00", "destination": "HSC-US", "day_type": "Weekend"},
                    {"route": "Weekend Intercampus Shuttle", "time": "2:10 PM", "time_24hr": "14:10", "destination": "US-UPC", "day_type": "Weekend"},
                    {"route": "Weekend Intercampus Shuttle", "time": "2:50 PM", "time_24hr": "14:50", "destination": "UPC-US", "day_type": "Weekend"},
                    {"route": "Weekend Intercampus Shuttle", "time": "3:05 PM", "time_24hr": "15:05", "destination": "US-HSC", "day_type": "Weekend"},
                    {"route": "Weekend Intercampus Shuttle", "time": "3:25 PM", "time_24hr": "15:25", "destination": "HSC-US", "day_type": "Weekend"},
                    {"route": "Weekend Intercampus Shuttle", "time": "3:35 PM", "time_24hr": "15:35", "destination": "US-UPC", "day_type": "Weekend"},
                    {"route": "Weekend Intercampus Shuttle", "time": "3:55 PM", "time_24hr": "15:55", "destination": "UPC-US", "day_type": "Weekend"},
                    {"route": "Weekend Intercampus Shuttle", "time": "4:10 PM", "time_24hr": "16:10", "destination": "US-HSC", "day_type": "Weekend"},
                    {"route": "Weekend Intercampus Shuttle", "time": "4:30 PM", "time_24hr": "16:30", "destination": "HSC-US", "day_type": "Weekend"},
                    {"route": "Weekend Intercampus Shuttle", "time": "4:40 PM", "time_24hr": "16:40", "destination": "US-UPC", "day_type": "Weekend"}
                ]
            }
        };

        this.allSchedules = this.flattenScheduleData();
        this.filteredSchedules = [...this.allSchedules];
        this.currentSort = 'time';
        
        this.initializeApp();
    }

    flattenScheduleData() {
        const flattened = [];
        Object.values(this.scheduleData.schedule_data).forEach(routeSchedules => {
            flattened.push(...routeSchedules);
        });
        return flattened;
    }

    initializeApp() {
        this.initializeElements();
        this.populateRouteFilter();
        this.setupEventListeners();
        this.startClock();
        this.renderSchedule();
    }

    initializeElements() {
        this.elements = {
            currentTime: document.getElementById('current-time'),
            routeFilter: document.getElementById('route-filter'),
            dayTypeFilter: document.getElementById('day-type-filter'),
            searchInput: document.getElementById('search-input'),
            clearFilters: document.getElementById('clear-filters'),
            sortSelect: document.getElementById('sort-select'),
            scheduleTbody: document.getElementById('schedule-tbody'),
            resultsCount: document.getElementById('results-count'),
            noResults: document.getElementById('no-results'),
            tableContainer: document.querySelector('.table-container'),
            quickFilterBtns: document.querySelectorAll('.quick-filter-btn')
        };
    }

    populateRouteFilter() {
        const routes = [...new Set(this.allSchedules.map(s => s.route))].sort();
        routes.forEach(route => {
            const option = document.createElement('option');
            option.value = route;
            option.textContent = route;
            this.elements.routeFilter.appendChild(option);
        });
    }

    setupEventListeners() {
        this.elements.routeFilter.addEventListener('change', () => this.applyFilters());
        this.elements.dayTypeFilter.addEventListener('change', () => this.applyFilters());
        this.elements.searchInput.addEventListener('input', () => this.applyFilters());
        this.elements.clearFilters.addEventListener('click', () => this.clearAllFilters());
        this.elements.sortSelect.addEventListener('change', (e) => this.sortSchedule(e.target.value));

        this.elements.quickFilterBtns.forEach(btn => {
            btn.addEventListener('click', (e) => this.handleQuickFilter(e.target));
        });
    }

    startClock() {
        this.updateClock();
        setInterval(() => this.updateClock(), 1000);
    }

    updateClock() {
        const now = new Date();
        const options = {
            weekday: 'short',
            year: 'numeric',
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
            hour12: true
        };
        this.elements.currentTime.textContent = now.toLocaleDateString('en-US', options);
    }

    handleQuickFilter(button) {
        // Remove active class from all quick filter buttons
        this.elements.quickFilterBtns.forEach(btn => btn.classList.remove('active'));
        
        // Add active class to clicked button
        button.classList.add('active');
        
        // Set the route filter
        const route = button.dataset.route;
        this.elements.routeFilter.value = route;
        this.applyFilters();
    }

    applyFilters() {
        const routeFilter = this.elements.routeFilter.value;
        const dayTypeFilter = this.elements.dayTypeFilter.value;
        const searchFilter = this.elements.searchInput.value.toLowerCase().trim();

        this.filteredSchedules = this.allSchedules.filter(schedule => {
            const matchesRoute = !routeFilter || schedule.route === routeFilter;
            const matchesDayType = !dayTypeFilter || schedule.day_type === dayTypeFilter;
            const matchesSearch = !searchFilter || 
                schedule.destination.toLowerCase().includes(searchFilter) ||
                schedule.route.toLowerCase().includes(searchFilter);

            return matchesRoute && matchesDayType && matchesSearch;
        });

        this.sortSchedule(this.currentSort);
        this.renderSchedule();
    }

    sortSchedule(sortBy) {
        this.currentSort = sortBy;
        
        this.filteredSchedules.sort((a, b) => {
            switch (sortBy) {
                case 'time':
                    return this.compareTime(a.time_24hr, b.time_24hr);
                case 'route':
                    return a.route.localeCompare(b.route);
                case 'destination':
                    return a.destination.localeCompare(b.destination);
                default:
                    return 0;
            }
        });

        this.renderSchedule();
    }

    compareTime(timeA, timeB) {
        // Convert time to minutes for comparison
        const toMinutes = (time) => {
            const [hours, minutes] = time.split(':').map(num => parseInt(num));
            return hours * 60 + minutes;
        };

        return toMinutes(timeA) - toMinutes(timeB);
    }

    getNextDeparture() {
        const now = new Date();
        const currentMinutes = now.getHours() * 60 + now.getMinutes();
        
        let nextDeparture = null;
        let minTimeDiff = Infinity;

        this.filteredSchedules.forEach(schedule => {
            const [hours, minutes] = schedule.time_24hr.split(':').map(num => parseInt(num));
            const scheduleMinutes = hours * 60 + minutes;
            
            // Calculate time difference (handle next day wrap-around)
            let timeDiff = scheduleMinutes - currentMinutes;
            if (timeDiff < 0) {
                timeDiff += 24 * 60; // Add 24 hours in minutes
            }
            
            if (timeDiff < minTimeDiff) {
                minTimeDiff = timeDiff;
                nextDeparture = schedule;
            }
        });

        return nextDeparture;
    }

    renderSchedule() {
        const nextDeparture = this.getNextDeparture();
        
        // Update results count
        this.elements.resultsCount.textContent = `${this.filteredSchedules.length} results`;

        // Show/hide no results message
        if (this.filteredSchedules.length === 0) {
            this.elements.noResults.classList.remove('hidden');
            this.elements.tableContainer.style.display = 'none';
            return;
        } else {
            this.elements.noResults.classList.add('hidden');
            this.elements.tableContainer.style.display = 'block';
        }

        // Clear existing rows
        this.elements.scheduleTbody.innerHTML = '';

        // Render filtered schedules
        this.filteredSchedules.forEach(schedule => {
            const row = document.createElement('tr');
            
            // Check if this is the next departure
            const isNextDeparture = nextDeparture && 
                schedule.route === nextDeparture.route &&
                schedule.time === nextDeparture.time &&
                schedule.destination === nextDeparture.destination;

            if (isNextDeparture) {
                row.classList.add('next-departure');
            }

            row.innerHTML = `
                <td class="time-cell">${schedule.time}</td>
                <td class="route-cell">${schedule.route}</td>
                <td>${schedule.destination}</td>
                <td><span class="day-type-badge day-type-${schedule.day_type.toLowerCase()}">${schedule.day_type}</span></td>
            `;

            this.elements.scheduleTbody.appendChild(row);
        });
    }

    clearAllFilters() {
        this.elements.routeFilter.value = '';
        this.elements.dayTypeFilter.value = '';
        this.elements.searchInput.value = '';
        this.elements.sortSelect.value = 'time';
        
        // Remove active class from quick filter buttons
        this.elements.quickFilterBtns.forEach(btn => btn.classList.remove('active'));
        
        this.currentSort = 'time';
        this.applyFilters();
    }
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new TransportationScheduleApp();
});