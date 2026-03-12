// Team Component
class TeamComponent {
    constructor() {
        this.teamMembers = [
            {
                id: 1,
                name: 'Sarah Williams',
                role: 'Founder & Lead Event Designer',
                image: 'images/team/1.jpg',
                bio: 'With over 8 years of experience in event planning, Sarah brings creativity and attention to detail to every celebration. She specializes in princess parties and elegant baby showers.',
                specialties: ['Princess Parties', 'Baby Showers', 'Event Design'],
                social: {
                    instagram: '#',
                    facebook: '#',
                    email: 'sarah@royaldreamevents.com'
                }
            },
            {
                id: 2,
                name: 'Jessica Martinez',
                role: 'Senior Event Coordinator',
                image: 'images/team/2.jpg',
                bio: 'Jessica ensures that every event runs smoothly from start to finish. Her organizational skills and warm personality make her a favorite among clients.',
                specialties: ['Event Coordination', 'Client Relations', 'Logistics'],
                social: {
                    instagram: '#',
                    facebook: '#',
                    email: 'jessica@royaldreamevents.com'
                }
            },
            {
                id: 3,
                name: 'Amanda Chen',
                role: 'Creative Director',
                image: 'images/team/3.jpg',
                bio: 'Amanda brings artistic vision to life with her incredible styling and decoration skills. She creates the magical backdrops that make our events unforgettable.',
                specialties: ['Event Styling', 'Decor Design', 'Photography'],
                social: {
                    instagram: '#',
                    facebook: '#',
                    email: 'amanda@royaldreamevents.com'
                }
            },
            {
                id: 4,
                name: 'Emily Johnson',
                role: 'Entertainment Specialist',
                image: 'images/team/4.jpg',
                bio: 'Emily coordinates all entertainment aspects, from character appearances to interactive activities that keep guests engaged throughout the celebration.',
                specialties: ['Character Entertainment', 'Activities', 'Guest Engagement'],
                social: {
                    instagram: '#',
                    facebook: '#',
                    email: 'emily@royaldreamevents.com'
                }
            }
        ];
        this.render();
    }

    render() {
        const teamHTML = `
            <section id="team" class="team-section section-padding">
                <div class="container">
                    <div class="row">
                        <div class="col-lg-8 mx-auto text-center mb-5">
                            <h2 class="display-4 fw-bold mb-4 fade-in">Meet Our Dream Team</h2>
                            <p class="lead text-muted fade-in">
                                Our passionate team of event professionals is dedicated to making your special day absolutely magical. 
                                Each member brings unique talents and expertise to create unforgettable experiences.
                            </p>
                        </div>
                    </div>
                    
                    <div class="row g-4">
                        ${this.teamMembers.map((member, index) => `
                            <div class="col-lg-3 col-md-6">
                                <div class="team-card fade-in" style="animation-delay: ${index * 0.1}s;">
                                    <div class="team-image-container">
                                        <img src="${member.image}" alt="${member.name}" class="team-image">
                                        <div class="team-overlay">
                                            <div class="team-social">
                                                <a href="${member.social.instagram}" class="social-link" title="Instagram">
                                                    <i class="fab fa-instagram"></i>
                                                </a>
                                                <a href="${member.social.facebook}" class="social-link" title="Facebook">
                                                    <i class="fab fa-facebook-f"></i>
                                                </a>
                                                <a href="mailto:${member.social.email}" class="social-link" title="Email">
                                                    <i class="fas fa-envelope"></i>
                                                </a>
                                            </div>
                                        </div>
                                    </div>
                                    <div class="team-content">
                                        <h4 class="team-name">${member.name}</h4>
                                        <p class="team-role">${member.role}</p>
                                        <p class="team-bio">${member.bio}</p>
                                        <div class="team-specialties">
                                            ${member.specialties.map(specialty => `
                                                <span class="specialty-tag">${specialty}</span>
                                            `).join('')}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                    
                    <!-- Team CTA -->
                    <div class="row mt-5">
                        <div class="col-lg-8 mx-auto text-center">
                            <div class="team-cta-box p-5 rounded-4 fade-in" style="background: linear-gradient(135deg, var(--rde-light-purple), var(--rde-lavender));">
                                <h3 class="mb-3" style="color: var(--rde-deep-purple);">Ready to Work With Our Team?</h3>
                                <p class="mb-4" style="color: var(--rde-deep-purple);">
                                    Let's schedule a consultation to discuss your vision and see how we can bring it to life!
                                </p>
                                <a href="#contact" class="btn btn-royal btn-lg">Schedule Consultation</a>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        `;

        document.getElementById('team-component').innerHTML = teamHTML;
        this.initAnimations();
        this.initTeamCards();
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

        document.querySelectorAll('.team-section .fade-in').forEach(el => {
            observer.observe(el);
        });
    }

    initTeamCards() {
        const teamCards = document.querySelectorAll('.team-card');

        teamCards.forEach(card => {
            const overlay = card.querySelector('.team-overlay');
            const image = card.querySelector('.team-image');

            card.addEventListener('mouseenter', () => {
                overlay.style.opacity = '1';
                image.style.transform = 'scale(1.1)';
            });

            card.addEventListener('mouseleave', () => {
                overlay.style.opacity = '0';
                image.style.transform = 'scale(1)';
            });
        });
    }
}

// Initialize team component when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new TeamComponent();
});
