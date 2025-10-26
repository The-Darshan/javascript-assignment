class App {
    constructor() {
        this.employeeService = new EmployeeService();
        this.$searchInput = $('#searchInput');
        this.$searchButton = $('#searchButton');
        this.$employeeGrid = $('#employeeGrid');
        this.$modal = $('#employeeModal');
        this.$modalContent = $('#modalContent');
        this.$closeBtn = $('.close-btn');
        this.initialize();
    }
    async initialize() {
        try {
            this.showLoading();
            const employees = await this.employeeService.getEmployees();
            this.displayEmployees(employees);
            this.setupEventListeners();
        }
        catch (error) {
            console.error('Failed to initialize app:', error);
            this.showError('Failed to load employees. Please try again later.');
        }
    }
    setupEventListeners() {
        // Search button click handler
        this.$searchButton.on('click', async () => {
            try {
                this.showLoading();
                const employees = await this.employeeService.searchEmployees(this.$searchInput.val());
                this.displayEmployees(employees);
            } catch (error) {
                console.error('Search failed:', error);
                this.showError('Search failed. Please try again.');
            }
        });

       
        // Close modal handlers
        this.$closeBtn.on('click', () => this.hideModal());
       
    }
    showLoading() {
        this.$employeeGrid
            .html('<div class="loading"></div>')
            .fadeIn(300);
    }

    displayEmployees(employees) {
        this.$employeeGrid.fadeOut(200, () => {
            this.$employeeGrid.empty();

            if (employees.length === 0) {
                this.$employeeGrid
                    .html('<p class="no-results">No employees found.</p>')
                    .fadeIn(300);
                return;
            }

            const $wrapper = $('<div>');
            
            employees.forEach(emp => {
            const $card = this.createEmployeeCard(emp);
            $wrapper.append($card);
            });

            this.$employeeGrid.append($wrapper.children()).fadeIn(300);
        });
    }

    createEmployeeCard(employee) {
        return $('<div>')
            .addClass('employee-card')
            .on('click', () => this.showEmployeeDetails(employee))
            .append(
                $('<img>', {
                    src: employee.imageUrl,
                    alt: employee.name,
                })
            )
            .append(
                $('<div>')
                    .addClass('employee-info')
                    .append($('<h3>').text(employee.name))
                    .append($('<p>').text(employee.position))
                    .append($('<p>').text(employee.department))
            )
            .fadeIn(300);
    }
    async showEmployeeDetails(employee) {
        try {
            const employeeDetails = await this.employeeService.getEmployeeById(employee.id);
            if (!employeeDetails) {
                throw new Error('Employee not found');
            }

            const $details = $('<div>')
                .addClass('employee-details')
                .append($('<img>', {
                    src: employeeDetails.imageUrl,
                    alt: employeeDetails.name
                }))
                .append($('<h2>').text(employeeDetails.name))
                .append($('<p>').html(`<strong>Position:</strong> ${employeeDetails.position}`))
                .append($('<p>').html(`<strong>Department:</strong> ${employeeDetails.department}`))
                .append($('<p>').html(`<strong>Email:</strong> ${employeeDetails.email}`))
                .append($('<p>').html(`<strong>Phone:</strong> ${employeeDetails.phone}`))
                .append($('<p>').html(`<strong>Location:</strong> ${employeeDetails.location}`))
                .append($('<p>').html(`<strong>Start Date:</strong> ${this.formatDate(employeeDetails.startDate)}`));

            this.$modalContent.empty().append($details.fadeIn(300));
            this.showModal();
        } catch (error) {
            console.error('Failed to load employee details:', error);
            this.showError('Failed to load employee details. Please try again.');
        }
    }

    formatDate(dateString) {
        const options = {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        };
        return new Date(dateString).toLocaleDateString(undefined, options);
    }

    showModal() {
        this.$modal.fadeIn(300);
        $('body').css('overflow', 'hidden');
    }

    hideModal() {
        this.$modal.fadeOut(300);
        $('body').css('overflow', '');
    }

    showError(message) {
        const $errorMessage = $('<div>')
            .addClass('error-message')
            .text(message)
            
        this.$employeeGrid
            .empty()
            .append($errorMessage);
            
        $errorMessage.fadeIn(300);
    }
}
// Initialize the app when the document is ready
$(document).ready(() => {
    new App();
});