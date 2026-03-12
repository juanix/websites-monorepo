// Gallery Component
class GalleryComponent {
    constructor() {
        this.galleryItems = [
            {
                id: 1,
                category: 'princess',
                title: 'Frozen Princess Party',
                description: 'Magical Frozen-themed celebration with ice palace decorations and Elsa entertainment',
                image: 'images/princess-parties/frozen-theme.jpg',
                bgImage: 'images/princess-parties/frozen-bg.jpg'
            },
            {
                id: 2,
                category: 'baby-shower',
                title: 'Twinkle Little Star Baby Shower',
                description: 'Beautiful celestial-themed baby shower with gold and navy decorations',
                image: 'images/baby-showers/twinkle-theme.jpg',
                bgImage: 'images/baby-showers/twinkle-bg.jpg'
            },
            {
                id: 3,
                category: 'princess',
                title: 'Cinderella Ball',
                description: 'Elegant Cinderella-themed party with royal blue and silver decorations',
                image: 'images/princess-parties/cinderella-theme.jpg',
                bgImage: 'images/princess-parties/cinderella-bg.jpg'
            },
            {
                id: 4,
                category: 'baby-shower',
                title: 'Hot Air Balloon Adventure',
                description: 'Whimsical hot air balloon themed baby shower with vintage touches',
                image: 'images/baby-showers/hot-air-balloon-theme.jpg',
                bgImage: 'images/baby-showers/hot-air-balloon-bg.jpg'
            },
            {
                id: 5,
                category: 'princess',
                title: 'Rapunzel Tower Party',
                description: 'Enchanting Rapunzel celebration with purple florals and tower decorations',
                image: 'images/princess-parties/rapunzel-theme.jpg',
                bgImage: 'images/princess-parties/rapunzel-bg.jpg'
            },
            {
                id: 6,
                category: 'baby-shower',
                title: 'Unicorn Dreams',
                description: 'Magical unicorn baby shower with rainbow colors and sparkly details',
                image: 'images/baby-showers/unicorn-theme.jpg',
                bgImage: 'images/baby-showers/unicorn-bg.jpg'
            },
            {
                id: 7,
                category: 'princess',
                title: 'Little Mermaid Under the Sea',
                description: 'Ocean-themed party with mermaid decorations and underwater magic',
                image: 'images/princess-parties/little-mermaid-theme.jpg',
                bgImage: 'images/princess-parties/little-mermaid-bg.jpg'
            },
            {
                id: 8,
                category: 'baby-shower',
                title: 'Nautical Adventure',
                description: 'Classic nautical baby shower with navy, white, and gold accents',
                image: 'images/baby-showers/nautical-theme.jpg',
                bgImage: 'images/baby-showers/nautical-bg.jpg'
            },
            {
                id: 9,
                category: 'princess',
                title: 'Moana Island Adventure',
                description: 'Tropical Moana party with island decorations and Polynesian flair',
                image: 'images/princess-parties/moana-theme.jpg',
                bgImage: 'images/princess-parties/moana-bg.jpg'
            }
        ];
        this.render();
    }

    render() {
        const galleryHTML = `
            <section id="gallery" class="gallery-section section-padding">
                <div class="container">
                    <div class="row">
                        <div class="col-lg-8 mx-auto text-center mb-5">
                            <h2 class="display-4 fw-bold mb-4 fade-in">Our Event Gallery</h2>
                            <p class="lead text-muted fade-in">
                                Take a look at some of the magical moments we've created for our clients. Each event is unique and reflects our commitment to excellence.
                            </p>
                        </div>
                    </div>
                    
                    <!-- Filter Buttons -->
                    <div class="row mb-5">
                        <div class="col-12">
                            <div class="gallery-filters text-center fade-in">
                                <button class="btn btn-outline-royal me-2 mb-2 filter-btn active" data-filter="all">All Events</button>
                                <button class="btn btn-outline-royal me-2 mb-2 filter-btn" data-filter="princess">Princess Parties</button>
                                <button class="btn btn-outline-royal me-2 mb-2 filter-btn" data-filter="baby-shower">Baby Showers</button>
                            </div>
                        </div>
                    </div>
                    
                    <!-- Gallery Grid -->
                    <div class="row g-4" id="gallery-grid">
                        ${this.galleryItems.map((item, index) => `
                            <div class="col-lg-4 col-md-6 gallery-item-wrapper fade-in" data-category="${item.category}" style="animation-delay: ${index * 0.1}s;">
                                <div class="gallery-item" data-bs-toggle="modal" data-bs-target="#galleryModal" data-item="${item.id}">
                                    <div class="gallery-image-container position-relative rounded-3 overflow-hidden" style="height: 300px;">
                                        <img src="${item.image}" alt="${item.title}" class="gallery-image w-100 h-100" style="object-fit: cover;">
                                        
                                        <!-- Overlay -->
                                        <div class="gallery-overlay position-absolute top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center" 
                                             style="background: rgba(107, 70, 193, 0.9); opacity: 0; transition: all 0.3s ease;">
                                            <div class="text-center text-white p-3">
                                                <h5 class="fw-bold mb-2">${item.title}</h5>
                                                <p class="small mb-3">${item.description}</p>
                                                <i class="fas fa-expand-alt fa-2x"></i>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                    
                    <!-- Call to Action -->
                    <div class="row mt-5">
                        <div class="col-lg-8 mx-auto text-center">
                            <div class="gallery-cta p-5 rounded-4 fade-in" style="background: white; box-shadow: 0 15px 35px rgba(107, 70, 193, 0.1);">
                                <h3 class="mb-3" style="color: var(--rde-royal-purple);">Ready to Create Your Own Magic?</h3>
                                <p class="mb-4 text-muted">
                                    Let's discuss your vision and bring your dream event to life. Every celebration deserves to be extraordinary.
                                </p>
                                <a href="#contact" class="btn btn-royal btn-lg">Plan Your Event</a>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        `;

        document.getElementById('gallery-component').innerHTML = galleryHTML;
        this.initAnimations();
        this.initFilters();
        this.initGalleryHovers();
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

        document.querySelectorAll('#gallery .fade-in').forEach(el => {
            observer.observe(el);
        });
    }

    initFilters() {
        const filterButtons = document.querySelectorAll('.filter-btn');
        const galleryItems = document.querySelectorAll('.gallery-item-wrapper');

        filterButtons.forEach(button => {
            button.addEventListener('click', () => {
                // Update active button
                filterButtons.forEach(btn => btn.classList.remove('active'));
                button.classList.add('active');

                const filter = button.getAttribute('data-filter');

                // Filter gallery items
                galleryItems.forEach(item => {
                    const category = item.getAttribute('data-category');
                    if (filter === 'all' || category === filter) {
                        item.style.display = 'block';
                        setTimeout(() => {
                            item.style.opacity = '1';
                            item.style.transform = 'translateY(0)';
                        }, 100);
                    } else {
                        item.style.opacity = '0';
                        item.style.transform = 'translateY(20px)';
                        setTimeout(() => {
                            item.style.display = 'none';
                        }, 300);
                    }
                });
            });
        });
    }

    initGalleryHovers() {
        const galleryItems = document.querySelectorAll('.gallery-item');

        galleryItems.forEach(item => {
            const overlay = item.querySelector('.gallery-overlay');

            item.addEventListener('mouseenter', () => {
                overlay.style.opacity = '1';
                item.style.transform = 'scale(1.05)';
            });

            item.addEventListener('mouseleave', () => {
                overlay.style.opacity = '0';
                item.style.transform = 'scale(1)';
            });

            item.addEventListener('click', () => {
                const itemId = item.getAttribute('data-item');
                this.openGalleryModal(itemId);
            });
        });
    }

    openGalleryModal(itemId) {
        const item = this.galleryItems.find(i => i.id == itemId);
        if (item) {
            const modalContent = document.getElementById('gallery-modal-content');
            const modalTitle = document.getElementById('galleryModalLabel');
            
            // Update modal title
            modalTitle.innerHTML = `<i class="fas fa-images me-2"></i>${item.title}`;
            
            // Create modal content
            modalContent.innerHTML = `
                <div class="row g-0">
                    <div class="col-md-8">
                        <img src="${item.bgImage || item.image}" alt="${item.title}" class="modal-image w-100" style="height: 500px; object-fit: cover;">
                    </div>
                    <div class="col-md-4 p-4 d-flex flex-column justify-content-center">
                        <div class="modal-event-details">
                            <h4 class="mb-3" style="color: var(--rde-royal-purple);">${item.title}</h4>
                            <p class="text-muted mb-4">${item.description}</p>
                            
                            <div class="event-category mb-4">
                                <span class="badge bg-royal px-3 py-2" style="background: var(--rde-royal-purple);">
                                    ${item.category.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())}
                                </span>
                            </div>
                            
                            <div class="d-grid gap-2">
                                <button class="btn btn-royal" onclick="document.getElementById('contact').scrollIntoView({behavior: 'smooth'});" data-bs-dismiss="modal">
                                    <i class="fas fa-envelope me-2"></i>Book Similar Event
                                </button>
                                <button class="btn btn-outline-royal" data-bs-dismiss="modal">
                                    <i class="fas fa-times me-2"></i>Close
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            `;
        }
    }
}

// Initialize gallery component when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new GalleryComponent();
});
