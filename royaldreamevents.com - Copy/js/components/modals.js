// Modals Component
class ModalsComponent {
    constructor() {
        this.render();
    }

    render() {
        const modalsHTML = `
            <!-- Gallery Modal -->
            <div class="modal fade" id="galleryModal" tabindex="-1" aria-labelledby="galleryModalLabel" aria-hidden="true">
                <div class="modal-dialog modal-xl modal-dialog-centered">
                    <div class="modal-content">
                        <div class="modal-header border-0">
                            <h5 class="modal-title" id="galleryModalLabel">
                                <i class="fas fa-images me-2"></i>Event Gallery
                            </h5>
                            <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal" aria-label="Close"></button>
                        </div>
                        <div class="modal-body p-0">
                            <div id="gallery-modal-content">
                                <!-- Dynamic content will be loaded here -->
                                <div class="text-center p-5">
                                    <div class="spinner-border text-primary" role="status">
                                        <span class="visually-hidden">Loading...</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Quote Request Modal -->
            <div class="modal fade" id="quoteModal" tabindex="-1" aria-labelledby="quoteModalLabel" aria-hidden="true">
                <div class="modal-dialog modal-lg modal-dialog-centered">
                    <div class="modal-content">
                        <div class="modal-header" style="background: linear-gradient(135deg, var(--rde-royal-purple), var(--rde-deep-purple)); color: white;">
                            <h5 class="modal-title" id="quoteModalLabel">
                                <i class="fas fa-magic me-2"></i>Get Your Free Quote
                            </h5>
                            <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal" aria-label="Close"></button>
                        </div>
                        <div class="modal-body p-4">
                            <p class="mb-4 text-muted">
                                Tell us about your dream event and we'll provide you with a personalized quote within 24 hours!
                            </p>
                            <form id="quote-form">
                                <div class="row g-3">
                                    <div class="col-md-6">
                                        <label for="quote-name" class="form-label">Full Name</label>
                                        <input type="text" class="form-control" id="quote-name" required>
                                    </div>
                                    <div class="col-md-6">
                                        <label for="quote-email" class="form-label">Email Address</label>
                                        <input type="email" class="form-control" id="quote-email" required>
                                    </div>
                                    <div class="col-md-6">
                                        <label for="quote-phone" class="form-label">Phone Number</label>
                                        <input type="tel" class="form-control" id="quote-phone">
                                    </div>
                                    <div class="col-md-6">
                                        <label for="quote-event-type" class="form-label">Event Type</label>
                                        <select class="form-select" id="quote-event-type" required>
                                            <option value="">Select event type</option>
                                            <option value="princess-party">Princess Party</option>
                                            <option value="baby-shower">Baby Shower</option>
                                            <option value="corporate-event">Corporate Event</option>
                                            <option value="birthday-party">Birthday Party</option>
                                            <option value="bridal-event">Bridal Event</option>
                                            <option value="custom-event">Custom Event</option>
                                        </select>
                                    </div>
                                    <div class="col-md-6">
                                        <label for="quote-date" class="form-label">Event Date</label>
                                        <input type="date" class="form-control" id="quote-date">
                                    </div>
                                    <div class="col-md-6">
                                        <label for="quote-guests" class="form-label">Number of Guests</label>
                                        <input type="number" class="form-control" id="quote-guests" min="1" max="1000">
                                    </div>
                                    <div class="col-12">
                                        <label for="quote-budget" class="form-label">Budget Range</label>
                                        <select class="form-select" id="quote-budget">
                                            <option value="">Select budget range</option>
                                            <option value="under-500">Under $500</option>
                                            <option value="500-1000">$500 - $1,000</option>
                                            <option value="1000-2500">$1,000 - $2,500</option>
                                            <option value="2500-5000">$2,500 - $5,000</option>
                                            <option value="5000+">$5,000+</option>
                                        </select>
                                    </div>
                                    <div class="col-12">
                                        <label for="quote-details" class="form-label">Event Details</label>
                                        <textarea class="form-control" id="quote-details" rows="4" 
                                            placeholder="Tell us about your vision, any specific requirements, themes, or special requests..."></textarea>
                                    </div>
                                </div>
                            </form>
                        </div>
                        <div class="modal-footer border-0 bg-light">
                            <button type="button" class="btn btn-outline-secondary" data-bs-dismiss="modal">Cancel</button>
                            <button type="button" class="btn btn-royal" id="submit-quote">
                                <i class="fas fa-paper-plane me-2"></i>Request Quote
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Service Info Modal -->
            <div class="modal fade" id="serviceModal" tabindex="-1" aria-labelledby="serviceModalLabel" aria-hidden="true">
                <div class="modal-dialog modal-lg modal-dialog-centered">
                    <div class="modal-content">
                        <div class="modal-header border-0">
                            <h5 class="modal-title" id="serviceModalLabel">Service Information</h5>
                            <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                        </div>
                        <div class="modal-body">
                            <div id="service-modal-content">
                                <!-- Dynamic content will be loaded here -->
                            </div>
                        </div>
                        <div class="modal-footer border-0">
                            <button type="button" class="btn btn-outline-secondary" data-bs-dismiss="modal">Close</button>
                            <button type="button" class="btn btn-royal" onclick="document.getElementById('contact').scrollIntoView({behavior: 'smooth'}); $('#serviceModal').modal('hide');">
                                Get Started
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Success Modal -->
            <div class="modal fade" id="successModal" tabindex="-1" aria-labelledby="successModalLabel" aria-hidden="true">
                <div class="modal-dialog modal-dialog-centered">
                    <div class="modal-content">
                        <div class="modal-header border-0 text-center" style="background: linear-gradient(135deg, var(--rde-soft-pink), var(--rde-lavender));">
                            <div class="w-100 text-center">
                                <i class="fas fa-check-circle fa-3x mb-3" style="color: var(--rde-royal-purple);"></i>
                                <h5 class="modal-title" id="successModalLabel" style="color: var(--rde-deep-purple);">Success!</h5>
                            </div>
                            <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                        </div>
                        <div class="modal-body text-center">
                            <div id="success-modal-content">
                                <!-- Dynamic content will be loaded here -->
                            </div>
                        </div>
                        <div class="modal-footer border-0 justify-content-center">
                            <button type="button" class="btn btn-royal" data-bs-dismiss="modal">Continue</button>
                        </div>
                    </div>
                </div>
            </div>
        `;

        document.getElementById('modals-component').innerHTML = modalsHTML;
        this.initModalFunctionality();
    }

    initModalFunctionality() {
        // Quote form submission
        document.getElementById('submit-quote').addEventListener('click', () => {
            this.handleQuoteSubmission();
        });

        // Quote modal trigger
        document.addEventListener('click', (e) => {
            if (e.target.closest('a[href="#quote"]')) {
                e.preventDefault();
                const quoteModal = new bootstrap.Modal(document.getElementById('quoteModal'));
                quoteModal.show();
            }
        });

        // Service modal triggers
        document.addEventListener('click', (e) => {
            if (e.target.closest('.service-card a')) {
                e.preventDefault();
                const serviceTitle = e.target.closest('.service-card').querySelector('.service-title').textContent;
                this.showServiceModal(serviceTitle);
            }
        });
    }

    handleQuoteSubmission() {
        const form = document.getElementById('quote-form');
        const submitBtn = document.getElementById('submit-quote');
        
        // Basic form validation
        if (!form.checkValidity()) {
            form.reportValidity();
            return;
        }

        // Show loading state
        const originalBtnText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<span class="loading"></span> Sending...';
        submitBtn.disabled = true;

        // Simulate API call
        setTimeout(() => {
            // Hide quote modal
            const quoteModal = bootstrap.Modal.getInstance(document.getElementById('quoteModal'));
            quoteModal.hide();

            // Show success modal
            this.showSuccessModal('Quote Request Sent!', 
                'Thank you for your quote request! We\'ll review your details and get back to you within 24 hours with a personalized quote.');

            // Reset form
            form.reset();
            submitBtn.innerHTML = originalBtnText;
            submitBtn.disabled = false;
        }, 2000);
    }

    showServiceModal(serviceTitle) {
        const serviceInfo = this.getServiceInfo(serviceTitle);
        const modalContent = document.getElementById('service-modal-content');
        const modalLabel = document.getElementById('serviceModalLabel');

        modalLabel.textContent = serviceTitle;
        modalContent.innerHTML = serviceInfo;

        const serviceModal = new bootstrap.Modal(document.getElementById('serviceModal'));
        serviceModal.show();
    }

    getServiceInfo(serviceTitle) {
        const services = {
            'Princess Parties': {
                description: 'Transform your little one into royalty with our magical princess parties! We create enchanting experiences complete with costumes, decorations, and activities.',
                includes: [
                    'Princess costume rental for birthday child',
                    'Royal decorations and table settings',
                    'Themed activities and games',
                    'Princess photo booth with props',
                    'Magical entertainment options',
                    'Royal treat table setup'
                ],
                duration: '3-4 hours',
                pricing: 'Starting at $299'
            },
            'Baby Showers': {
                description: 'Celebrate the upcoming arrival with beautiful, elegant baby shower events that create lasting memories for the parents-to-be.',
                includes: [
                    'Custom themed decorations',
                    'Table settings and centerpieces',
                    'Baby shower games and activities',
                    'Gift table and diaper cake setup',
                    'Photo backdrop and props',
                    'Coordination with caterer/venue'
                ],
                duration: '2-3 hours',
                pricing: 'Starting at $249'
            },
            'Corporate Events': {
                description: 'Professional corporate events that impress clients and motivate teams. From conferences to company parties, we handle every detail.',
                includes: [
                    'Professional event coordination',
                    'Venue setup and management',
                    'Audio/visual equipment coordination',
                    'Corporate branding integration',
                    'Catering coordination',
                    'Timeline management'
                ],
                duration: 'Full day events',
                pricing: 'Contact for custom quote'
            },
            'Birthday Parties': {
                description: 'Unforgettable birthday celebrations for all ages with custom themes, decorations, and entertainment.',
                includes: [
                    'Custom theme decorations',
                    'Birthday party games and activities',
                    'Cake table and party favor setup',
                    'Photo booth with themed props',
                    'Entertainment coordination',
                    'Clean-up service'
                ],
                duration: '3-4 hours',
                pricing: 'Starting at $199'
            },
            'Bridal Events': {
                description: 'Elegant bridal showers and bachelorette parties that create beautiful memories before your special day.',
                includes: [
                    'Elegant decorations and florals',
                    'Bridal games and activities',
                    'Photo session coordination',
                    'Gift display setup',
                    'Catering coordination',
                    'Timeline planning'
                ],
                duration: '3-4 hours',
                pricing: 'Starting at $279'
            },
            'Custom Events': {
                description: 'Have something unique in mind? We specialize in creating custom events tailored to your specific vision and requirements.',
                includes: [
                    'Personalized event planning',
                    'Custom decoration design',
                    'Vendor coordination',
                    'Unique activity planning',
                    'Full event management',
                    'Post-event follow-up'
                ],
                duration: 'Varies by event',
                pricing: 'Contact for custom quote'
            }
        };

        const service = services[serviceTitle] || services['Custom Events'];
        
        return `
            <div class="service-details">
                <p class="lead mb-4">${service.description}</p>
                
                <h6 class="fw-bold mb-3" style="color: var(--rde-royal-purple);">What's Included:</h6>
                <ul class="list-unstyled mb-4">
                    ${service.includes.map(item => `
                        <li class="mb-2">
                            <i class="fas fa-check-circle me-2" style="color: var(--rde-royal-purple);"></i>
                            ${item}
                        </li>
                    `).join('')}
                </ul>
                
                <div class="row">
                    <div class="col-md-6">
                        <h6 class="fw-bold" style="color: var(--rde-royal-purple);">Duration:</h6>
                        <p>${service.duration}</p>
                    </div>
                    <div class="col-md-6">
                        <h6 class="fw-bold" style="color: var(--rde-royal-purple);">Pricing:</h6>
                        <p>${service.pricing}</p>
                    </div>
                </div>
                
                <div class="alert alert-info">
                    <i class="fas fa-info-circle me-2"></i>
                    All events are customized to your specific needs and preferences. Contact us for a personalized quote!
                </div>
            </div>
        `;
    }

    showSuccessModal(title, message) {
        const modalLabel = document.getElementById('successModalLabel');
        const modalContent = document.getElementById('success-modal-content');

        modalLabel.textContent = title;
        modalContent.innerHTML = `<p class="mb-0">${message}</p>`;

        const successModal = new bootstrap.Modal(document.getElementById('successModal'));
        successModal.show();
    }
}

// Initialize modals component when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new ModalsComponent();
});
