// Footer Component
class FooterComponent {
    constructor() {
        this.render();
    }

    render() {
        const footerHTML = `
            <footer class="footer">
                <div class="container">
                    <div class="row">
                        <div class="col-lg-4 mb-4">
                            <div class="footer-section">
                                <h5 class="fw-bold mb-3">
                                    <i class="fas fa-crown me-2"></i>Royal Dream Events
                                </h5>
                                <p class="text-light mb-4">
                                    Creating magical memories through exceptional event planning. We specialize in bringing your dreams to life with personalized service and attention to every detail.
                                </p>
                                <div class="social-icons">
                                    <a href="#" aria-label="Facebook" title="Follow us on Facebook">
                                        <i class="fab fa-facebook-f"></i>
                                    </a>
                                    <a href="#" aria-label="Instagram" title="Follow us on Instagram">
                                        <i class="fab fa-instagram"></i>
                                    </a>
                                    <a href="#" aria-label="Pinterest" title="Follow us on Pinterest">
                                        <i class="fab fa-pinterest"></i>
                                    </a>
                                    <a href="#" aria-label="TikTok" title="Follow us on TikTok">
                                        <i class="fab fa-tiktok"></i>
                                    </a>
                                </div>
                            </div>
                        </div>
                        
                        <div class="col-lg-2 col-md-6 mb-4">
                            <div class="footer-section">
                                <h5>Services</h5>
                                <ul class="list-unstyled">
                                    <li><a href="#services">Princess Parties</a></li>
                                    <li><a href="#services">Baby Showers</a></li>
                                    <li><a href="#services">Corporate Events</a></li>
                                    <li><a href="#services">Birthday Parties</a></li>
                                    <li><a href="#services">Bridal Events</a></li>
                                    <li><a href="#services">Custom Events</a></li>
                                </ul>
                            </div>
                        </div>
                        
                        <div class="col-lg-2 col-md-6 mb-4">
                            <div class="footer-section">
                                <h5>Company</h5>
                                <ul class="list-unstyled">
                                    <li><a href="#about">About Us</a></li>
                                    <li><a href="#gallery">Portfolio</a></li>
                                    <li><a href="#contact">Contact</a></li>
                                    <li><a href="#" onclick="alert('Coming Soon!')">Testimonials</a></li>
                                    <li><a href="#" onclick="alert('Coming Soon!')">Blog</a></li>
                                    <li><a href="#" onclick="alert('Coming Soon!')">FAQ</a></li>
                                </ul>
                            </div>
                        </div>
                        
                        <div class="col-lg-4 mb-4">
                            <div class="footer-section">
                                <h5>Contact Info</h5>
                                <div class="contact-info">
                                    <div class="contact-item d-flex align-items-center mb-3">
                                        <i class="fas fa-phone me-3"></i>
                                        <div>
                                            <a href="tel:+1234567890" class="text-decoration-none">(123) 456-7890</a>
                                        </div>
                                    </div>
                                    <div class="contact-item d-flex align-items-center mb-3">
                                        <i class="fas fa-envelope me-3"></i>
                                        <div>
                                            <a href="mailto:info@royaldreamevents.com" class="text-decoration-none">info@royaldreamevents.com</a>
                                        </div>
                                    </div>
                                    <div class="contact-item d-flex align-items-start mb-3">
                                        <i class="fas fa-map-marker-alt me-3 mt-1"></i>
                                        <div>
                                            <span>Greater Metro Area<br>& Surrounding Regions</span>
                                        </div>
                                    </div>
                                    <div class="contact-item d-flex align-items-start mb-3">
                                        <i class="fas fa-clock me-3 mt-1"></i>
                                        <div>
                                            <span>Mon-Fri: 9:00 AM - 6:00 PM<br>
                                            Sat: 10:00 AM - 4:00 PM<br>
                                            Sun: By Appointment</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    <!-- Newsletter Signup -->
                    <div class="row mt-4 pt-4 border-top border-light border-opacity-25">
                        <div class="col-lg-8">
                            <div class="newsletter-section">
                                <h5 class="mb-3">Stay Updated</h5>
                                <p class="mb-3">Subscribe to our newsletter for event planning tips, special offers, and inspiration!</p>
                                <form class="newsletter-form" id="newsletter-form">
                                    <div class="input-group">
                                        <input type="email" class="form-control" placeholder="Enter your email address" 
                                               aria-label="Email address" required>
                                        <button class="btn btn-royal" type="submit">
                                            <i class="fas fa-paper-plane"></i>
                                        </button>
                                    </div>
                                </form>
                            </div>
                        </div>
                        <div class="col-lg-4 text-lg-end">
                            <div class="back-to-top">
                                <a href="#home" class="btn btn-outline-light btn-sm">
                                    <i class="fas fa-arrow-up me-2"></i>Back to Top
                                </a>
                            </div>
                        </div>
                    </div>
                    
                    <!-- Copyright -->
                    <div class="row mt-4 pt-4 border-top border-light border-opacity-25">
                        <div class="col-lg-6">
                            <p class="copyright mb-0 text-light">
                                &copy; ${new Date().getFullYear()} Royal Dream Events. All rights reserved.
                            </p>
                        </div>
                        <div class="col-lg-6 text-lg-end">
                            <div class="footer-links">
                                <a href="#" onclick="alert('Coming Soon!')">Privacy Policy</a>
                                <span class="mx-2">|</span>
                                <a href="#" onclick="alert('Coming Soon!')">Terms of Service</a>
                                <span class="mx-2">|</span>
                                <a href="#" onclick="alert('Coming Soon!')">Cookie Policy</a>
                            </div>
                        </div>
                    </div>
                </div>
            </footer>
        `;

        document.getElementById('footer-component').innerHTML = footerHTML;
        this.initFooterFunctionality();
    }

    initFooterFunctionality() {
        // Newsletter form submission
        const newsletterForm = document.getElementById('newsletter-form');
        if (newsletterForm) {
            newsletterForm.addEventListener('submit', (e) => {
                e.preventDefault();
                const emailInput = newsletterForm.querySelector('input[type="email"]');
                const submitBtn = newsletterForm.querySelector('button[type="submit"]');
                
                if (emailInput.value.trim()) {
                    // Show loading state
                    const originalBtnContent = submitBtn.innerHTML;
                    submitBtn.innerHTML = '<span class="loading"></span>';
                    submitBtn.disabled = true;
                    
                    // Simulate API call
                    setTimeout(() => {
                        alert('Thank you for subscribing to our newsletter!');
                        emailInput.value = '';
                        submitBtn.innerHTML = originalBtnContent;
                        submitBtn.disabled = false;
                    }, 1500);
                }
            });
        }

        // Smooth scrolling for footer links
        document.querySelectorAll('footer a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });

        // Social media link tracking (for analytics)
        document.querySelectorAll('.social-icons a').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const platform = this.getPlatformFromIcon(link);
                console.log(`Social media click: ${platform}`);
                alert(`${platform} page coming soon!`);
                
                // In a real application, you would track this event
                // gtag('event', 'social_click', { platform: platform });
            });
        });
    }

    getPlatformFromIcon(link) {
        const icon = link.querySelector('i');
        if (icon.classList.contains('fa-facebook-f')) return 'Facebook';
        if (icon.classList.contains('fa-instagram')) return 'Instagram';
        if (icon.classList.contains('fa-pinterest')) return 'Pinterest';
        if (icon.classList.contains('fa-tiktok')) return 'TikTok';
        return 'Social Media';
    }
}

// Initialize footer component when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new FooterComponent();
});
