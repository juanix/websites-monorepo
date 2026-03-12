// Services Component
class ServicesComponent {
    constructor() {
        this.services = [
            {
                icon: 'fas fa-crown',
                title: 'Princess Parties',
                description: 'Magical princess-themed celebrations featuring Frozen, Cinderella, Little Mermaid, and more! Complete with royal decorations, character entertainment, and enchanting activities.',
                themes: ['Frozen', 'Cinderella', 'Little Mermaid', 'Rapunzel', 'Moana'],
                ageRange: '3-12 years',
                duration: '2-3 hours'
            },
            {
                icon: 'fas fa-baby',
                title: 'Baby Showers',
                description: 'Celebrate the upcoming arrival with elegant baby shower events. From whimsical themes to sophisticated designs, we create the perfect atmosphere for this special milestone.',
                themes: ['Twinkle Star', 'Hot Air Balloon', 'Unicorn', 'Nautical', 'Garden Party'],
                ageRange: 'All ages',
                duration: '3-4 hours'
            },
            {
                icon: 'fas fa-birthday-cake',
                title: 'Birthday Celebrations',
                description: 'Unforgettable birthday parties for all ages with custom themes, decorations, and entertainment. Make every birthday a magical experience to remember.',
                themes: ['Custom Themes', 'Character Parties', 'Elegant Celebrations'],
                ageRange: '1-100 years',
                duration: '2-4 hours'
            },
            {
                icon: 'fas fa-building',
                title: 'Corporate Events',
                description: 'Professional corporate events including holiday parties, team building events, and company celebrations. Elegant, sophisticated, and memorable.',
                themes: ['Casino Night', 'Masquerade Ball', 'Holiday Parties'],
                ageRange: 'Adults',
                duration: '3-6 hours'
            },
            {
                icon: 'fas fa-ring',
                title: 'Bridal Events',
                description: 'Beautiful bridal showers and bachelorette parties. Create unforgettable memories before your special day with our elegant planning and styling.',
                themes: ['Garden Party', 'Tea Party', 'Spa Day', 'Wine Tasting'],
                ageRange: 'Adults',
                duration: '3-5 hours'
            },
            {
                icon: 'fas fa-calendar-check',
                title: 'Custom Events',
                description: 'Have something unique in mind? We specialize in creating custom events tailored to your specific vision, budget, and requirements.',
                themes: ['Completely Custom', 'Your Vision', 'Unlimited Possibilities'],
                ageRange: 'Any age',
                duration: 'Flexible'
            }
        ];
        this.render();
    }

    render() {
        const servicesHTML = `
            <section id="services" class="services-section section-padding">
                <div class="container">
                    <div class="row">
                        <div class="col-lg-8 mx-auto text-center mb-5">
                            <h2 class="display-4 fw-bold mb-4 fade-in">Our Magical Services</h2>
                            <p class="lead text-muted fade-in">
                                We specialize in creating unforgettable experiences that bring joy, elegance, and magic to your special occasions.
                            </p>
                        </div>
                    </div>
                    <div class="row g-4">
                        ${this.services.map((service, index) => `
                            <div class="col-lg-4 col-md-6">
                                <div class="service-card fade-in" style="animation-delay: ${index * 0.1}s;">
                                    <div class="service-icon">
                                        <i class="${service.icon}"></i>
                                    </div>
                                    <h4 class="service-title">${service.title}</h4>
                                    <p class="service-description">${service.description}</p>
                                    
                                    <div class="service-details mt-4">
                                        <div class="service-detail-item mb-2">
                                            <small class="text-muted">
                                                <i class="fas fa-palette me-2"></i>Popular Themes: ${service.themes.slice(0, 2).join(', ')}
                                            </small>
                                        </div>
                                        <div class="service-detail-item mb-2">
                                            <small class="text-muted">
                                                <i class="fas fa-users me-2"></i>Age Range: ${service.ageRange}
                                            </small>
                                        </div>
                                        <div class="service-detail-item mb-3">
                                            <small class="text-muted">
                                                <i class="fas fa-clock me-2"></i>Duration: ${service.duration}
                                            </small>
                                        </div>
                                    </div>
                                    
                                    <div class="d-grid gap-2">
                                        <a href="#contact" class="btn btn-outline-royal btn-sm">Get Quote</a>
                                        <button class="btn btn-link btn-sm text-muted" onclick="window.serviceModal${index}.show()">View Details</button>
                                    </div>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                    
                    <!-- Call to Action -->
                    <div class="row mt-5">
                        <div class="col-lg-8 mx-auto text-center">
                            <div class="cta-box p-5 rounded-4 fade-in" style="background: linear-gradient(135deg, var(--rde-soft-pink), var(--rde-lavender));">
                                <h3 class="mb-3" style="color: var(--rde-deep-purple);">Ready to Plan Your Dream Event?</h3>
                                <p class="mb-4" style="color: var(--rde-deep-purple);">
                                    Let's discuss your vision and create something magical together. Get a free consultation today!
                                </p>
                                <a href="#contact" class="btn btn-royal btn-lg">Get Free Consultation</a>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        `;

        document.getElementById('services-component').innerHTML = servicesHTML;
        this.initAnimations();
        this.initServiceCards();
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

        document.querySelectorAll('#services .fade-in').forEach(el => {
            observer.observe(el);
        });
    }

    initServiceCards() {
        // Add hover effects and click handlers for service cards
        document.querySelectorAll('.service-card').forEach(card => {
            card.addEventListener('mouseenter', () => {
                card.style.transform = 'translateY(-10px) scale(1.02)';
            });

            card.addEventListener('mouseleave', () => {
                card.style.transform = 'translateY(0) scale(1)';
            });
        });
    }
}

// Initialize services component when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new ServicesComponent();
});
