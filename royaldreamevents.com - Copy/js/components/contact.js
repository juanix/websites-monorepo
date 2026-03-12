// Contact Component
class ContactComponent {
    constructor() {
        this.render();
    }

    render() {
        const contactHTML = `
            <section id="contact" class="contact-section section-padding">
                <div class="container">
                    <div class="row">
                        <div class="col-lg-8 mx-auto text-center mb-5">
                            <h2 class="display-4 fw-bold mb-4 text-white fade-in">Let's Create Magic Together</h2>
                            <p class="lead text-white fade-in">
                                Ready to plan your dream event? Get in touch with us for a free consultation and let's bring your vision to life!
                            </p>
                        </div>
                    </div>
                    
                    <div class="row">
                        <div class="col-lg-8">
                            <div class="contact-form fade-in">
                                <h3 class="mb-4" style="color: var(--rde-royal-purple);">
                                    <i class="fas fa-envelope-open me-2"></i>Send us a Message
                                </h3>
                                
                                <form id="contact-form" action="contact-form.php" method="POST" novalidate>
                                    <div class="row g-3">
                                        <div class="col-md-6">
                                            <label for="firstName" class="form-label">First Name *</label>
                                            <input type="text" class="form-control" id="firstName" name="firstName" required>
                                        </div>
                                        <div class="col-md-6">
                                            <label for="lastName" class="form-label">Last Name *</label>
                                            <input type="text" class="form-control" id="lastName" name="lastName" required>
                                        </div>
                                        <div class="col-md-6">
                                            <label for="email" class="form-label">Email Address *</label>
                                            <input type="email" class="form-control" id="email" name="email" required>
                                        </div>
                                        <div class="col-md-6">
                                            <label for="phone" class="form-label">Phone Number</label>
                                            <input type="tel" class="form-control" id="phone" name="phone">
                                        </div>
                                        <div class="col-md-6">
                                            <label for="eventType" class="form-label">Event Type *</label>
                                            <select class="form-select" id="eventType" name="eventType" required>
                                                <option value="">Please select an event type</option>
                                                <option value="princess-party">Princess Party</option>
                                                <option value="baby-shower">Baby Shower</option>
                                                <option value="corporate-event">Corporate Event</option>
                                                <option value="birthday-party">Birthday Party</option>
                                                <option value="bridal-event">Bridal Event</option>
                                                <option value="custom-event">Custom Event</option>
                                                <option value="other">Other</option>
                                            </select>
                                        </div>
                                        <div class="col-md-6">
                                            <label for="eventDate" class="form-label">Preferred Event Date</label>
                                            <input type="date" class="form-control" id="eventDate" name="eventDate">
                                        </div>
                                        <div class="col-md-6">
                                            <label for="guestCount" class="form-label">Expected Guest Count</label>
                                            <select class="form-select" id="guestCount" name="guestCount">
                                                <option value="">Please select</option>
                                                <option value="1-10">1-10 guests</option>
                                                <option value="11-25">11-25 guests</option>
                                                <option value="26-50">26-50 guests</option>
                                                <option value="51-100">51-100 guests</option>
                                                <option value="100+">100+ guests</option>
                                            </select>
                                        </div>
                                        <div class="col-12">
                                            <label for="budget" class="form-label">Budget Range</label>
                                            <select class="form-select" id="budget" name="budget">
                                                <option value="">Please select a budget range</option>
                                                <option value="under-500">Under $500</option>
                                                <option value="500-1000">$500 - $1,000</option>
                                                <option value="1000-2500">$1,000 - $2,500</option>
                                                <option value="2500-5000">$2,500 - $5,000</option>
                                                <option value="5000+">$5,000+</option>
                                            </select>
                                        </div>
                                        <div class="col-12">
                                            <label for="message" class="form-label">Tell us about your vision</label>
                                            <textarea class="form-control" id="message" name="message" rows="5" 
                                                placeholder="Describe your dream event, any specific requirements, themes, or ideas you have in mind..."></textarea>
                                        </div>
                                        <div class="col-12">
                                            <div class="form-check">
                                                <input class="form-check-input" type="checkbox" id="newsletter" name="newsletter" value="yes">
                                                <label class="form-check-label" for="newsletter">
                                                    I'd like to receive updates about Royal Dream Events services and special offers
                                                </label>
                                            </div>
                                        </div>
                                        <div class="col-12">
                                            <button type="submit" class="btn btn-royal btn-lg">
                                                <i class="fas fa-paper-plane me-2"></i>
                                                Send Message
                                            </button>
                                        </div>
                                    </div>
                                </form>
                            </div>
                        </div>
                        
                        <div class="col-lg-4">
                            <div class="contact-info fade-in">
                                <h3 class="mb-4 text-white">
                                    <i class="fas fa-info-circle me-2"></i>Get in Touch
                                </h3>
                                
                                <div class="contact-item mb-4">
                                    <div class="contact-icon">
                                        <i class="fas fa-map-marker-alt"></i>
                                    </div>
                                    <div class="contact-details">
                                        <h5 class="text-white mb-1">Our Location</h5>
                                        <p class="text-white-50 mb-0">Serving the Greater Phoenix Area<br>Arizona, United States</p>
                                    </div>
                                </div>
                                
                                <div class="contact-item mb-4">
                                    <div class="contact-icon">
                                        <i class="fas fa-phone"></i>
                                    </div>
                                    <div class="contact-details">
                                        <h5 class="text-white mb-1">Call Us</h5>
                                        <p class="text-white-50 mb-0">
                                            <a href="tel:+1234567890" class="text-white-50 text-decoration-none">(123) 456-7890</a>
                                        </p>
                                    </div>
                                </div>
                                
                                <div class="contact-item mb-4">
                                    <div class="contact-icon">
                                        <i class="fas fa-envelope"></i>
                                    </div>
                                    <div class="contact-details">
                                        <h5 class="text-white mb-1">Email Us</h5>
                                        <p class="text-white-50 mb-0">
                                            <a href="mailto:info@royaldreamevents.com" class="text-white-50 text-decoration-none">info@royaldreamevents.com</a>
                                        </p>
                                    </div>
                                </div>
                                
                                <div class="contact-item mb-4">
                                    <div class="contact-icon">
                                        <i class="fas fa-clock"></i>
                                    </div>
                                    <div class="contact-details">
                                        <h5 class="text-white mb-1">Business Hours</h5>
                                        <p class="text-white-50 mb-0">
                                            Monday - Friday: 9:00 AM - 6:00 PM<br>
                                            Saturday: 10:00 AM - 4:00 PM<br>
                                            Sunday: By Appointment
                                        </p>
                                    </div>
                                </div>
                                
                                <div class="social-links mt-4">
                                    <h5 class="text-white mb-3">Follow Us</h5>
                                    <div class="d-flex gap-3">
                                        <a href="#" class="social-link-contact" title="Facebook">
                                            <i class="fab fa-facebook-f"></i>
                                        </a>
                                        <a href="#" class="social-link-contact" title="Instagram">
                                            <i class="fab fa-instagram"></i>
                                        </a>
                                        <a href="#" class="social-link-contact" title="Pinterest">
                                            <i class="fab fa-pinterest"></i>
                                        </a>
                                        <a href="#" class="social-link-contact" title="TikTok">
                                            <i class="fab fa-tiktok"></i>
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        `;

        document.getElementById('contact-component').innerHTML = contactHTML;
        this.initAnimations();
        this.initFormValidation();
        this.initFormSubmission();
    }

    render() {
        const contactHTML = `
            <section id="contact" class="contact-section section-padding">
                <div class="container">
                    <div class="row">
                        <div class="col-lg-8 mx-auto text-center mb-5">
                            <h2 class="display-4 fw-bold mb-4 text-white fade-in">Get In Touch</h2>
                            <p class="lead text-white-50 fade-in">
                                Ready to start planning your dream event? We'd love to hear from you! 
                                Contact us today for a free consultation.
                            </p>
                        </div>
                    </div>
                    
                    <div class="row align-items-start">
                        <!-- Contact Form -->
                        <div class="col-lg-8">
                            <div class="contact-form fade-in">
                                <h3 class="mb-4" style="color: var(--rde-royal-purple);">Send Us a Message</h3>
                                <form id="contact-form" action="contact-form.php" method="POST">
                                    <div class="row g-3">
                                        <div class="col-md-6">
                                            <label for="firstName" class="form-label">First Name</label>
                                            <input type="text" class="form-control" id="firstName" name="firstName" required>
                                        </div>
                                        <div class="col-md-6">
                                            <label for="lastName" class="form-label">Last Name</label>
                                            <input type="text" class="form-control" id="lastName" name="lastName" required>
                                        </div>
                                        <div class="col-md-6">
                                            <label for="email" class="form-label">Email Address</label>
                                            <input type="email" class="form-control" id="email" name="email" required>
                                        </div>
                                        <div class="col-md-6">
                                            <label for="phone" class="form-label">Phone Number</label>
                                            <input type="tel" class="form-control" id="phone" name="phone">
                                        </div>
                                        <div class="col-12">
                                            <label for="eventType" class="form-label">Event Type</label>
                                            <select class="form-select" id="eventType" name="eventType" required>
                                                <option value="">Please select an event type</option>
                                                <option value="princess-party">Princess Party</option>
                                                <option value="baby-shower">Baby Shower</option>
                                                <option value="corporate-event">Corporate Event</option>
                                                <option value="birthday-party">Birthday Party</option>
                                                <option value="bridal-event">Bridal Event</option>
                                                <option value="custom-event">Custom Event</option>
                                                <option value="other">Other</option>
                                            </select>
                                        </div>
                                        <div class="col-md-6">
                                            <label for="eventDate" class="form-label">Preferred Event Date</label>
                                            <input type="date" class="form-control" id="eventDate" name="eventDate">
                                        </div>
                                        <div class="col-md-6">
                                            <label for="guestCount" class="form-label">Expected Guest Count</label>
                                            <select class="form-select" id="guestCount" name="guestCount">
                                                <option value="">Please select</option>
                                                <option value="1-10">1-10 guests</option>
                                                <option value="11-25">11-25 guests</option>
                                                <option value="26-50">26-50 guests</option>
                                                <option value="51-100">51-100 guests</option>
                                                <option value="100+">100+ guests</option>
                                            </select>
                                        </div>
                                        <div class="col-12">
                                            <label for="budget" class="form-label">Budget Range</label>
                                            <select class="form-select" id="budget" name="budget">
                                                <option value="">Please select a budget range</option>
                                                <option value="under-500">Under $500</option>
                                                <option value="500-1000">$500 - $1,000</option>
                                                <option value="1000-2500">$1,000 - $2,500</option>
                                                <option value="2500-5000">$2,500 - $5,000</option>
                                                <option value="5000+">$5,000+</option>
                                            </select>
                                        </div>
                                        <div class="col-12">
                                            <label for="message" class="form-label">Tell us about your vision</label>
                                            <textarea class="form-control" id="message" name="message" rows="5" 
                                                placeholder="Describe your dream event, any specific requirements, themes, or ideas you have in mind..."></textarea>
                                        </div>
                                        <div class="col-12">
                                            <div class="form-check">
                                                <input class="form-check-input" type="checkbox" id="newsletter" name="newsletter" value="yes">
                                                <label class="form-check-label" for="newsletter">
                                                    I'd like to receive updates about Royal Dream Events services and special offers
                                                </label>
                                            </div>
                                        </div>
                                        <div class="col-12">
                                            <button type="submit" class="btn btn-royal btn-lg">
                                                <i class="fas fa-paper-plane me-2"></i>
                                                Send Message
                                            </button>
                                        </div>
                                    </div>
                                </form>
                                
                                <!-- Success/Error Messages -->
                                <div id="form-messages" class="mt-3" style="display: none;">
                                    <div id="success-message" class="alert alert-success" style="display: none;">
                                        <i class="fas fa-check-circle me-2"></i>
                                        Thank you! Your message has been sent successfully. We'll get back to you within 24 hours.
                                    </div>
                                    <div id="error-message" class="alert alert-danger" style="display: none;">
                                        <i class="fas fa-exclamation-triangle me-2"></i>
                                        Sorry, there was an error sending your message. Please try again or contact us directly.
                                    </div>
                                </div>
                            </div>
                        </div>
                        
                        <!-- Contact Information -->
                        <div class="col-lg-4">
                            <div class="contact-info fade-in">
                                <div class="contact-card bg-white rounded-4 p-4 shadow-lg">
                                    <h4 class="mb-4" style="color: var(--rde-royal-purple);">Contact Information</h4>
                                    
                                    <div class="contact-item d-flex align-items-start mb-4">
                                        <div class="contact-icon me-3 mt-1">
                                            <i class="fas fa-phone" style="color: var(--rde-royal-purple); font-size: 1.2rem;"></i>
                                        </div>
                                        <div>
                                            <h6 class="mb-1">Phone</h6>
                                            <p class="text-muted mb-0">
                                                <a href="tel:+1234567890" class="text-decoration-none">(123) 456-7890</a>
                                            </p>
                                        </div>
                                    </div>
                                    
                                    <div class="contact-item d-flex align-items-start mb-4">
                                        <div class="contact-icon me-3 mt-1">
                                            <i class="fas fa-envelope" style="color: var(--rde-royal-purple); font-size: 1.2rem;"></i>
                                        </div>
                                        <div>
                                            <h6 class="mb-1">Email</h6>
                                            <p class="text-muted mb-0">
                                                <a href="mailto:info@royaldreamevents.com" class="text-decoration-none">info@royaldreamevents.com</a>
                                            </p>
                                        </div>
                                    </div>
                                    
                                    <div class="contact-item d-flex align-items-start mb-4">
                                        <div class="contact-icon me-3 mt-1">
                                            <i class="fas fa-map-marker-alt" style="color: var(--rde-royal-purple); font-size: 1.2rem;"></i>
                                        </div>
                                        <div>
                                            <h6 class="mb-1">Service Area</h6>
                                            <p class="text-muted mb-0">Greater Metro Area<br>& Surrounding Regions</p>
                                        </div>
                                    </div>
                                    
                                    <div class="contact-item d-flex align-items-start mb-4">
                                        <div class="contact-icon me-3 mt-1">
                                            <i class="fas fa-clock" style="color: var(--rde-royal-purple); font-size: 1.2rem;"></i>
                                        </div>
                                        <div>
                                            <h6 class="mb-1">Hours</h6>
                                            <p class="text-muted mb-0">
                                                Mon-Fri: 9:00 AM - 6:00 PM<br>
                                                Sat: 10:00 AM - 4:00 PM<br>
                                                Sun: By Appointment
                                            </p>
                                        </div>
                                    </div>
                                    
                                    <div class="social-section mt-4 pt-4 border-top">
                                        <h6 class="mb-3">Follow Us</h6>
                                        <div class="social-icons">
                                            <a href="#" class="text-decoration-none me-3">
                                                <i class="fab fa-facebook" style="color: var(--rde-royal-purple); font-size: 1.5rem;"></i>
                                            </a>
                                            <a href="#" class="text-decoration-none me-3">
                                                <i class="fab fa-instagram" style="color: var(--rde-royal-purple); font-size: 1.5rem;"></i>
                                            </a>
                                            <a href="#" class="text-decoration-none me-3">
                                                <i class="fab fa-pinterest" style="color: var(--rde-royal-purple); font-size: 1.5rem;"></i>
                                            </a>
                                            <a href="#" class="text-decoration-none">
                                                <i class="fab fa-tiktok" style="color: var(--rde-royal-purple); font-size: 1.5rem;"></i>
                                            </a>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        `;

        document.getElementById('contact-component').innerHTML = contactHTML;
        this.initAnimations();
        this.initForm();
    }

    initAnimations() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            });
        }, observerOptions);

        document.querySelectorAll('#contact .fade-in').forEach(el => {
            observer.observe(el);
        });
    }

    initForm() {
        const form = document.getElementById('contact-form');
        const messagesDiv = document.getElementById('form-messages');
        const successDiv = document.getElementById('success-message');
        const errorDiv = document.getElementById('error-message');

        form.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            const submitBtn = form.querySelector('button[type="submit"]');
            const originalBtnText = submitBtn.innerHTML;
            
            // Show loading state
            submitBtn.innerHTML = '<span class="loading"></span> Sending...';
            submitBtn.disabled = true;
            
            // Hide previous messages
            messagesDiv.style.display = 'none';
            successDiv.style.display = 'none';
            errorDiv.style.display = 'none';

            try {
                const formData = new FormData(form);
                
                // For demo purposes, we'll simulate a successful submission
                // In real implementation, this would make a fetch request to your PHP script
                await new Promise(resolve => setTimeout(resolve, 2000));
                
                // Show success message
                messagesDiv.style.display = 'block';
                successDiv.style.display = 'block';
                form.reset();
                
            } catch (error) {
                console.error('Form submission error:', error);
                messagesDiv.style.display = 'block';
                errorDiv.style.display = 'block';
            } finally {
                // Restore button
                submitBtn.innerHTML = originalBtnText;
                submitBtn.disabled = false;
            }
        });

        // Form validation enhancements
        this.addFormValidation();
        this.initFormSubmission();
    }

    addFormValidation() {
        const form = document.getElementById('contact-form');
        const inputs = form.querySelectorAll('input, select, textarea');

        inputs.forEach(input => {
            input.addEventListener('blur', () => {
                this.validateField(input);
            });

            input.addEventListener('input', () => {
                if (input.classList.contains('is-invalid')) {
                    this.validateField(input);
                }
            });
        });
    }

    validateField(field) {
        const value = field.value.trim();
        let isValid = true;
        let errorMessage = '';

        // Remove existing validation classes
        field.classList.remove('is-valid', 'is-invalid');

        // Check if required field is empty
        if (field.hasAttribute('required') && !value) {
            isValid = false;
            errorMessage = 'This field is required';
        }

        // Email validation
        if (field.type === 'email' && value) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(value)) {
                isValid = false;
                errorMessage = 'Please enter a valid email address';
            }
        }

        // Phone validation (basic)
        if (field.type === 'tel' && value) {
            const phoneRegex = /^[\d\s\-\(\)\+]+$/;
            if (!phoneRegex.test(value)) {
                isValid = false;
                errorMessage = 'Please enter a valid phone number';
            }
        }

        // Apply validation styling
        if (isValid && value) {
            field.classList.add('is-valid');
        } else if (!isValid) {
            field.classList.add('is-invalid');
        }

        return isValid;
    }

    initFormSubmission() {
        const form = document.getElementById('contact-form');
        if (form) {
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleFormSubmit(form);
            });
        }
    }

    async handleFormSubmit(form) {
        // Validate all fields first
        const inputs = form.querySelectorAll('input[required], select[required], textarea[required]');
        let allValid = true;

        inputs.forEach(input => {
            if (!this.validateField(input)) {
                allValid = false;
            }
        });

        if (!allValid) {
            this.showMessage('Please fill in all required fields correctly.', 'error');
            return;
        }

        // Show loading state
        const submitBtn = form.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i>Sending...';

        try {
            // Create FormData
            const formData = new FormData(form);
            
            // Submit to contact-form.php
            const response = await fetch('contact-form.php', {
                method: 'POST',
                body: formData
            });

            const result = await response.text();

            if (response.ok && result.includes('success')) {
                this.showMessage('Thank you! Your message has been sent successfully. We\'ll get back to you soon!', 'success');
                form.reset();
                // Remove validation classes
                form.querySelectorAll('.is-valid, .is-invalid').forEach(el => {
                    el.classList.remove('is-valid', 'is-invalid');
                });
            } else {
                throw new Error('Form submission failed');
            }
        } catch (error) {
            console.error('Form submission error:', error);
            this.showMessage('Sorry, there was an error sending your message. Please try again or contact us directly.', 'error');
        } finally {
            // Reset button
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalText;
        }
    }

    showMessage(message, type = 'info') {
        // Remove existing messages
        const existingMessage = document.querySelector('.form-message');
        if (existingMessage) {
            existingMessage.remove();
        }

        // Create new message
        const messageEl = document.createElement('div');
        messageEl.className = `form-message alert alert-${type === 'success' ? 'success' : type === 'error' ? 'danger' : 'info'} mt-3`;
        messageEl.innerHTML = `
            <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-triangle' : 'info-circle'} me-2"></i>
            ${message}
        `;

        // Insert after form
        const form = document.getElementById('contact-form');
        form.parentNode.insertBefore(messageEl, form.nextSibling);

        // Auto-remove success messages after 5 seconds
        if (type === 'success') {
            setTimeout(() => {
                messageEl.remove();
            }, 5000);
        }

        // Scroll to message
        messageEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
}

// Initialize contact component when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new ContactComponent();
});
