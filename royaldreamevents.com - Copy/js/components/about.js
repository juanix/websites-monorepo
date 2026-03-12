// About Component
class AboutComponent {
    constructor() {
        this.render();
    }

    render() {
        const aboutHTML = `
            <section id="about" class="about-section section-padding">
                <div class="container">
                    <div class="row align-items-center">
                        <div class="col-lg-6">
                            <div class="about-content fade-in">
                                <h2 class="display-4 fw-bold mb-4">About Royal Dream Events</h2>
                                <p class="lead mb-4">
                                    At Royal Dream Events, we believe every celebration should be as unique and special as the people we're celebrating. 
                                    Our passion is transforming your vision into reality, creating magical moments that will be treasured forever.
                                </p>
                                <p class="mb-4">
                                    With years of experience in event planning and a keen eye for detail, our team specializes in bringing 
                                    dreams to life. From intimate gatherings to grand celebrations, we handle every aspect of your event 
                                    with professionalism, creativity, and care.
                                </p>
                                
                                <div class="about-features">
                                    <div class="feature-item d-flex align-items-center mb-3">
                                        <div class="feature-icon me-3">
                                            <i class="fas fa-check-circle" style="color: var(--rde-royal-purple); font-size: 1.5rem;"></i>
                                        </div>
                                        <div>
                                            <h5 class="mb-1">Personalized Planning</h5>
                                            <p class="text-muted small mb-0">Every event is tailored to your unique vision and style</p>
                                        </div>
                                    </div>
                                    
                                    <div class="feature-item d-flex align-items-center mb-3">
                                        <div class="feature-icon me-3">
                                            <i class="fas fa-palette" style="color: var(--rde-royal-purple); font-size: 1.5rem;"></i>
                                        </div>
                                        <div>
                                            <h5 class="mb-1">Creative Design</h5>
                                            <p class="text-muted small mb-0">Beautiful, Instagram-worthy designs that wow your guests</p>
                                        </div>
                                    </div>
                                    
                                    <div class="feature-item d-flex align-items-center mb-3">
                                        <div class="feature-icon me-3">
                                            <i class="fas fa-clock" style="color: var(--rde-royal-purple); font-size: 1.5rem;"></i>
                                        </div>
                                        <div>
                                            <h5 class="mb-1">Stress-Free Experience</h5>
                                            <p class="text-muted small mb-0">We handle all the details so you can enjoy your special day</p>
                                        </div>
                                    </div>
                                    
                                    <div class="feature-item d-flex align-items-center mb-4">
                                        <div class="feature-icon me-3">
                                            <i class="fas fa-heart" style="color: var(--rde-royal-purple); font-size: 1.5rem;"></i>
                                        </div>
                                        <div>
                                            <h5 class="mb-1">Passionate Service</h5>
                                            <p class="text-muted small mb-0">We're genuinely invested in making your event perfect</p>
                                        </div>
                                    </div>
                                </div>
                                
                                <a href="#contact" class="btn btn-royal btn-lg">Start Planning Today</a>
                            </div>
                        </div>
                        
                        <div class="col-lg-6">
                            <div class="about-image fade-in">
                                <!-- Company/Event Image -->
                                <div class="image-stack">
                                    <div class="image-main rounded-4 shadow-lg mb-4 position-relative overflow-hidden" style="height: 350px;">
                                        <img src="images/bg-rde-firefly-55706.jpg" alt="Royal Dream Events" class="w-100 h-100 object-fit-cover">
                                        
                                        <!-- Overlay with company info -->
                                        <div class="position-absolute bottom-0 start-0 end-0 p-4" style="background: linear-gradient(transparent, rgba(107, 70, 193, 0.9));">
                                            <h5 class="text-white mb-2">Creating Magical Moments</h5>
                                            <p class="text-white small mb-0">Every event tells a story - let us help write yours</p>
                                        </div>
                                        
                                        <!-- Decorative elements -->
                                        <div class="position-absolute" style="top: -10px; right: -10px; width: 60px; height: 60px; background: linear-gradient(45deg, var(--rde-royal-purple), var(--rde-light-purple)); border-radius: 50%; display: flex; align-items: center; justify-content: center;">
                                            <i class="fas fa-star text-white"></i>
                                        </div>
                                    </div>
                                    
                                    <!-- Stats Cards -->
                                    <div class="row g-3">
                                        <div class="col-6">
                                            <div class="stat-card bg-white rounded-3 shadow p-3 text-center">
                                                <h4 style="color: var(--rde-royal-purple);" class="fw-bold">500+</h4>
                                                <p class="small text-muted mb-0">Happy Clients</p>
                                            </div>
                                        </div>
                                        <div class="col-6">
                                            <div class="stat-card bg-white rounded-3 shadow p-3 text-center">
                                                <h4 style="color: var(--rde-royal-purple);" class="fw-bold">3+</h4>
                                                <p class="small text-muted mb-0">Years Experience</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    <!-- Testimonial Section -->
                    <div class="row mt-5">
                        <div class="col-12">
                            <div class="testimonial-section text-center p-5 rounded-4 fade-in" style="background: linear-gradient(135deg, var(--rde-lavender), var(--rde-soft-pink));">
                                <h3 class="mb-4" style="color: var(--rde-deep-purple);">What Our Clients Say</h3>
                                <div class="row">
                                    <div class="col-lg-4 mb-4">
                                        <div class="testimonial-card bg-white rounded-3 p-4 h-100 shadow-sm">
                                            <div class="stars mb-3">
                                                <i class="fas fa-star" style="color: #ffd700;"></i>
                                                <i class="fas fa-star" style="color: #ffd700;"></i>
                                                <i class="fas fa-star" style="color: #ffd700;"></i>
                                                <i class="fas fa-star" style="color: #ffd700;"></i>
                                                <i class="fas fa-star" style="color: #ffd700;"></i>
                                            </div>
                                            <p class="mb-3 fst-italic">"Royal Dream Events made my daughter's princess party absolutely magical! Every detail was perfect."</p>
                                            <p class="fw-bold mb-0" style="color: var(--rde-royal-purple);">- Sarah M.</p>
                                        </div>
                                    </div>
                                    <div class="col-lg-4 mb-4">
                                        <div class="testimonial-card bg-white rounded-3 p-4 h-100 shadow-sm">
                                            <div class="stars mb-3">
                                                <i class="fas fa-star" style="color: #ffd700;"></i>
                                                <i class="fas fa-star" style="color: #ffd700;"></i>
                                                <i class="fas fa-star" style="color: #ffd700;"></i>
                                                <i class="fas fa-star" style="color: #ffd700;"></i>
                                                <i class="fas fa-star" style="color: #ffd700;"></i>
                                            </div>
                                            <p class="mb-3 fst-italic">"Professional, creative, and stress-free! Our corporate event was a huge success thanks to their team."</p>
                                            <p class="fw-bold mb-0" style="color: var(--rde-royal-purple);">- Michael R.</p>
                                        </div>
                                    </div>
                                    <div class="col-lg-4 mb-4">
                                        <div class="testimonial-card bg-white rounded-3 p-4 h-100 shadow-sm">
                                            <div class="stars mb-3">
                                                <i class="fas fa-star" style="color: #ffd700;"></i>
                                                <i class="fas fa-star" style="color: #ffd700;"></i>
                                                <i class="fas fa-star" style="color: #ffd700;"></i>
                                                <i class="fas fa-star" style="color: #ffd700;"></i>
                                                <i class="fas fa-star" style="color: #ffd700;"></i>
                                            </div>
                                            <p class="mb-3 fst-italic">"They turned my baby shower vision into reality. Beautiful decorations and seamless execution!"</p>
                                            <p class="fw-bold mb-0" style="color: var(--rde-royal-purple);">- Jennifer L.</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        `;

        document.getElementById('about-component').innerHTML = aboutHTML;
        this.initAnimations();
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

        document.querySelectorAll('#about .fade-in').forEach(el => {
            observer.observe(el);
        });
    }
}

// Initialize about component when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new AboutComponent();
});
