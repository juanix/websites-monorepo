// Hero Component
class HeroComponent {
    constructor() {
        this.render();
    }

    render() {
        const heroHTML = `
            <section id="home" class="hero-section">
                <div class="container">
                    <div class="row align-items-center min-vh-100">
                        <div class="col-lg-6">
                            <div class="hero-content fade-in text-center text-lg-start">
                                <h1 class="hero-title">Royal Dream Events</h1>
                                <p class="hero-subtitle mb-4">by L&L</p>
                                <p class="lead mb-4">
                                    Creating unforgettable themed parties for all ages. From enchanting princess celebrations 
                                    to elegant corporate events, we bring your dreams to life with magical moments that last forever.
                                </p>
                                <div class="hero-buttons">
                                    <a href="#services" class="btn btn-royal btn-lg me-3 mb-3">Explore Our Themes</a>
                                    <a href="#contact" class="btn btn-outline-royal btn-lg mb-3">Plan Your Event</a>
                                </div>
                                <div class="hero-stats mt-5">
                                    <div class="row text-center">
                                        <div class="col-4">
                                            <h3 class="text-royal-purple fw-bold">500+</h3>
                                            <p class="small text-muted">Events Created</p>
                                        </div>
                                        <div class="col-4">
                                            <h3 class="text-royal-purple fw-bold">5★</h3>
                                            <p class="small text-muted">Client Rating</p>
                                        </div>
                                        <div class="col-4">
                                            <h3 class="text-royal-purple fw-bold">3+</h3>
                                            <p class="small text-muted">Years Experience</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div class="col-lg-6">
                            <div class="hero-image text-center fade-in">
                                <div class="position-relative">
                                    <img src="images/bg-masthead.jpg" alt="Royal Dream Events - Magical Party Planning" 
                                         class="img-fluid rounded-4 shadow-lg hero-main-image" 
                                         style="max-height: 500px; object-fit: cover; width: 100%;">
                                    
                                    <!-- Floating elements for visual appeal -->
                                    <div class="position-absolute top-0 start-0 translate-middle">
                                        <div class="bg-gradient rounded-circle d-flex align-items-center justify-content-center" 
                                             style="width: 60px; height: 60px; background: linear-gradient(45deg, var(--rde-soft-pink), var(--rde-lavender));">
                                            <i class="fas fa-star text-white"></i>
                                        </div>
                                    </div>
                                    <div class="position-absolute top-0 end-0 translate-middle">
                                        <div class="bg-gradient rounded-circle d-flex align-items-center justify-content-center" 
                                             style="width: 80px; height: 80px; background: linear-gradient(45deg, var(--rde-royal-purple), var(--rde-light-purple));">
                                            <i class="fas fa-crown text-white"></i>
                                        </div>
                                    </div>
                                    <div class="position-absolute bottom-0 start-0 translate-middle">
                                        <div class="bg-gradient rounded-circle d-flex align-items-center justify-content-center" 
                                             style="width: 70px; height: 70px; background: linear-gradient(45deg, var(--rde-champagne), var(--rde-rose-gold));">
                                            <i class="fas fa-heart text-white"></i>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    <!-- Scroll indicator -->
                    <div class="text-center mt-5">
                        <a href="#services" class="text-decoration-none">
                            <div class="scroll-indicator">
                                <i class="fas fa-chevron-down fa-2x" style="color: var(--rde-royal-purple); animation: bounce 2s infinite;"></i>
                            </div>
                        </a>
                    </div>
                </div>
            </section>
            
            <style>
                @keyframes bounce {
                    0%, 20%, 50%, 80%, 100% {
                        transform: translateY(0);
                    }
                    40% {
                        transform: translateY(-10px);
                    }
                    60% {
                        transform: translateY(-5px);
                    }
                }
                
                .text-royal-purple {
                    color: var(--rde-royal-purple) !important;
                }
                
                .hero-main-image {
                    transition: transform 0.3s ease;
                }
                
                .hero-main-image:hover {
                    transform: scale(1.02);
                }
            </style>
        `;

        document.getElementById('hero-component').innerHTML = heroHTML;
        this.initAnimations();
    }

    initAnimations() {
        // Intersection Observer for fade-in animations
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

        // Observe all fade-in elements
        document.querySelectorAll('.fade-in').forEach(el => {
            observer.observe(el);
        });
    }
}

// Initialize hero component when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new HeroComponent();
});
