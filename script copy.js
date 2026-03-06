const searchBtn = document.getElementById('searchBtn');
const locationInput = document.getElementById('locationInput');

if (searchBtn && locationInput) {
    searchBtn.addEventListener('click', function() {
        const searchTerm = locationInput.value.trim();
        if (searchTerm) {
            alert(`Searching for stores near: ${searchTerm}`);
        } else {
            alert('Please enter a location to search');
        }
    });

    locationInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            searchBtn.click();
        }
    });
}

const directionButtons = document.querySelectorAll('.get-directions');
directionButtons.forEach(button => {
    button.addEventListener('click', function() {
        const address = this.getAttribute('data-address');
        const encodedAddress = encodeURIComponent(address);
        window.open(`https://www.google.com/maps/search/?api=1&query=${encodedAddress}`, '_blank');
    });
});

// Sample data for reviews
const sampleNames = [
    "Michael Chen", "Jennifer Lopez", "David Williams", "Amanda Garcia", 
    "Christopher Brown", "Michelle Rodriguez", "Daniel Martinez", "Jessica Wilson",
    "Matthew Anderson", "Ashley Taylor", "Andrew Thomas", "Stephanie Moore",
    "Joshua Jackson", "Rachel White", "Kevin Harris", "Lauren Martin",
    "Brandon Thompson", "Melissa Thompson", "Ryan Garcia", "Nicole Robinson",
    "Tyler Clark", "Samantha Lewis", "Aaron Lee", "Rebecca Walker",
    "Justin Hall", "Laura Allen", "Eric Young", "Katherine King",
    "Jacob Wright", "Emily Scott", "Nathan Green", "Maria Adams",
    "Benjamin Baker", "Patricia Nelson", "Alexander Carter", "Linda Mitchell",
    "Zachary Perez", "Barbara Roberts", "Nicholas Turner", "Elizabeth Phillips",
    "William Campbell", "Susan Parker", "Jonathan Evans", "Margaret Edwards",
    "Ethan Collins", "Dorothy Stewart", "Christian Sanchez", "Lisa Morris",
    "Austin Rogers", "Nancy Reed", "Kyle Cook", "Karen Morgan",
    "Dylan Bailey", "Betty Cooper", "Jordan Rivera", "Helen Richardson",
    "Cameron Cox", "Sandra Howard", "Connor Ward", "Donna Torres",
    "Hunter Peterson", "Carol Gray", "Angel Ramirez", "Sharon James",
    "Isaiah Watson", "Deborah Brooks", "Caleb Kelly", "Jessica Sanders",
    "Luke Sanders", "Cynthia Price", "Gabriel Bennett", "Kathleen Wood",
    "Henry Ross", "Amy Henderson", "Owen Coleman", "Virginia Jenkins",
    "Wyatt Perry", "Debra Powell", "Jack Long", "Carolyn Patterson",
    "Jackson Hughes", "Frances Flores", "Carter Washington", "Janet Butler",
    "Mason Simmons", "Evelyn Foster", "Logan Gonzales", "Heather Bryant",
    "Lucas Alexander", "Diane Russell", "Isaac Griffin", "Julie Diaz"
];

const reviewTexts = [
    "Absolutely fantastic service! The team went above and beyond to ensure I was satisfied.",
    "I've been a customer for over two years now, and I can't imagine going anywhere else.",
    "Exceptional! From start to finish, everything was perfect.",
    "Very satisfied with my purchase. The product quality is excellent.",
    "Best decision I made this year! The entire experience was seamless.",
    "Outstanding service and attention to detail. Highly recommended!",
    "The staff was incredibly helpful and knowledgeable.",
    "Great quality products and even better customer service.",
    "I'm thoroughly impressed with the level of professionalism.",
    "Definitely worth every penny. Will be back again!",
    "The team really understands customer needs.",
    "Exceeded all my expectations in every way.",
    "Professional, efficient, and friendly service.",
    "I couldn't be happier with my experience here.",
    "Top-notch quality and service. Five stars!",
    "They really care about their customers.",
    "Everything was handled perfectly from start to finish.",
    "The best in the business, hands down!",
    "Remarkable service and great value for money.",
    "I've recommended them to all my friends and family."
];

function generateRandomReview(index) {
    const ratings = [5, 5, 5, 5, 4, 4, 3];
    const rating = ratings[Math.floor(Math.random() * ratings.length)];
    const name = sampleNames[index % sampleNames.length];
    const text = reviewTexts[index % reviewTexts.length];
    
    const today = new Date();
    const sixMonthsAgo = new Date(today);
    sixMonthsAgo.setMonth(today.getMonth() - 6);
    const randomDate = new Date(sixMonthsAgo.getTime() + Math.random() * (today.getTime() - sixMonthsAgo.getTime()));
    
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    const dateString = randomDate.toLocaleDateString('en-US', options);
    
    const nameParts = name.trim().split(' ');
    const initials = nameParts.map(n => n[0]).join('').toUpperCase().substring(0, 2);
    
    const fullStars = '★'.repeat(rating);
    const emptyStars = '☆'.repeat(5 - rating);
    const stars = fullStars + emptyStars;
    
    return { name, initials, date: dateString, rating, stars, text };
}

// Generate reviews efficiently on page load
window.addEventListener('DOMContentLoaded', function() {
    const reviewsGrid = document.getElementById('reviewsGrid');
    
    if (reviewsGrid) {
        const existingReviews = reviewsGrid.querySelectorAll('.review-card').length;
        const totalReviews = 5247;
        
        animateReviewCount(totalReviews);
        
        const reviewsToGenerate = Math.min(95, totalReviews - existingReviews);
        
        for (let i = 0; i < reviewsToGenerate; i++) {
            const review = generateRandomReview(i + existingReviews);
            const card = createReviewCardFromData(review);
            reviewsGrid.appendChild(card);
        }
        
        addDeleteFunctionality();
    }
});

function createReviewCardFromData(review) {
    const card = document.createElement('div');
    card.className = 'review-card';
    card.setAttribute('data-rating', review.rating);
    
    card.innerHTML = `
        <div class="review-header">
            <div class="reviewer-info">
                <div class="avatar">${review.initials}</div>
                <div>
                    <h3>${escapeHtml(review.name)}</h3>
                    <p class="review-date">${review.date}</p>
                </div>
            </div>
            <div class="stars">${review.stars}</div>
        </div>
        <p class="review-text">${escapeHtml(review.text)}</p>
        <div class="review-footer">
            <div class="verified-badge">✓ Verified Purchase</div>
            <button class="delete-btn" title="Delete review">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <polyline points="3 6 5 6 21 6"></polyline>
                    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                    <line x1="10" y1="11" x2="10" y2="17"></line>
                    <line x1="14" y1="11" x2="14" y2="17"></line>
                </svg>
            </button>
        </div>
    `;
    
    return card;
}

// Animate review counter from 0 to 5247
function animateReviewCount(target) {
    const countElement = document.getElementById('totalReviewsCount');
    if (!countElement) return;
    
    const duration = 800;
    const increment = target / (duration / 16);
    let current = 0;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        countElement.textContent = Math.floor(current).toLocaleString();
    }, 16);
}

// Filter reviews by star rating
const filterButtons = document.querySelectorAll('.filter-btn');

filterButtons.forEach(button => {
    button.addEventListener('click', function() {
        filterButtons.forEach(btn => btn.classList.remove('active'));
        this.classList.add('active');
        
        const filterValue = this.getAttribute('data-filter');
        const reviewCards = document.querySelectorAll('.review-card');
        
        reviewCards.forEach(card => {
            if (filterValue === 'all') {
                card.style.display = 'block';
                card.style.animation = 'fadeIn 0.5s';
            } else {
                const cardRating = card.getAttribute('data-rating');
                if (cardRating === filterValue) {
                    card.style.display = 'block';
                    card.style.animation = 'fadeIn 0.5s';
                } else {
                    card.style.display = 'none';
                }
            }
        });
    });
});

// Review modal functionality
const writeReviewBtn = document.getElementById('writeReviewBtn');
const reviewModal = document.getElementById('reviewModal');
const closeModal = document.getElementById('closeModal');
const cancelBtn = document.getElementById('cancelBtn');
const reviewForm = document.getElementById('reviewForm');
const starRating = document.querySelectorAll('.star-rating span');
let selectedRating = 0;

if (writeReviewBtn && reviewModal) {
    writeReviewBtn.addEventListener('click', () => {
        reviewModal.classList.add('show');
        document.body.style.overflow = 'hidden';
    });

    const closeReviewModal = () => {
        reviewModal.classList.remove('show');
        document.body.style.overflow = 'auto';
        if (reviewForm) {
            reviewForm.reset();
        }
        selectedRating = 0;
        updateStarDisplay();
    };

    if (closeModal) {
        closeModal.addEventListener('click', closeReviewModal);
    }
    
    if (cancelBtn) {
        cancelBtn.addEventListener('click', closeReviewModal);
    }

    reviewModal.addEventListener('click', (e) => {
        if (e.target === reviewModal) {
            closeReviewModal();
        }
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && reviewModal.classList.contains('show')) {
            closeReviewModal();
        }
    });

    starRating.forEach((star, index) => {
        star.addEventListener('click', () => {
            selectedRating = index + 1;
            updateStarDisplay();
        });

        star.addEventListener('mouseenter', () => {
            highlightStars(index + 1);
        });
    });

    const starRatingContainer = document.querySelector('.star-rating');
    if (starRatingContainer) {
        starRatingContainer.addEventListener('mouseleave', () => {
            updateStarDisplay();
        });
    }

    function highlightStars(count) {
        starRating.forEach((star, index) => {
            if (index < count) {
                star.textContent = '★';
                star.style.color = '#d9754f';
            } else {
                star.textContent = '☆';
                star.style.color = '#ddd';
            }
        });
    }

    function updateStarDisplay() {
        highlightStars(selectedRating);
    }

    if (reviewForm) {
        reviewForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const name = document.getElementById('reviewerName').value;
            const reviewText = document.getElementById('reviewText').value;

            if (selectedRating === 0) {
                alert('Please select a star rating');
                return;
            }

            if (!name.trim() || !reviewText.trim()) {
                alert('Please fill in all required fields');
                return;
            }

            const reviewsGrid = document.getElementById('reviewsGrid');
            if (reviewsGrid) {
                const newReview = createReviewCard(name, reviewText, selectedRating);
                reviewsGrid.insertBefore(newReview, reviewsGrid.firstChild);

                const countElement = document.getElementById('totalReviewsCount');
                if (countElement) {
                    const currentCount = parseInt(countElement.textContent.replace(/,/g, ''));
                    countElement.textContent = (currentCount + 1).toLocaleString();
                }

                alert('Thank you for your review! It has been submitted successfully.');
                closeReviewModal();

                setTimeout(() => {
                    newReview.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }, 300);
            }
        });
    }

    function createReviewCard(name, text, rating) {
        const card = document.createElement('div');
        card.className = 'review-card';
        card.setAttribute('data-rating', rating);
        card.style.animation = 'fadeIn 0.5s';

        const nameParts = name.trim().split(' ');
        const initials = nameParts.map(n => n[0]).join('').toUpperCase().substring(0, 2);

        const fullStars = '★'.repeat(rating);
        const emptyStars = '☆'.repeat(5 - rating);
        const stars = fullStars + emptyStars;

        const today = new Date();
        const options = { year: 'numeric', month: 'long', day: 'numeric' };
        const dateString = today.toLocaleDateString('en-US', options);

        card.innerHTML = `
            <div class="review-header">
                <div class="reviewer-info">
                    <div class="avatar">${initials}</div>
                    <div>
                        <h3>${escapeHtml(name)}</h3>
                        <p class="review-date">${dateString}</p>
                    </div>
                </div>
                <div class="stars">${stars}</div>
            </div>
            <p class="review-text">${escapeHtml(text)}</p>
            <div class="review-footer">
                <div class="verified-badge">✓ Verified Purchase</div>
                <button class="delete-btn" title="Delete review">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <polyline points="3 6 5 6 21 6"></polyline>
                        <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                        <line x1="10" y1="11" x2="10" y2="17"></line>
                        <line x1="14" y1="11" x2="14" y2="17"></line>
                    </svg>
                </button>
            </div>
        `;

        const deleteBtn = card.querySelector('.delete-btn');
        deleteBtn.addEventListener('click', function() {
            deleteReview(card);
        });

        return card;
    }

    function escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
}

// Delete review with confirmation
function deleteReview(card) {
    if (confirm('Are you sure you want to delete this review?')) {
        card.style.animation = 'fadeOut 0.3s';
        setTimeout(() => {
            card.remove();
            
            const countElement = document.getElementById('totalReviewsCount');
            if (countElement) {
                const currentCount = parseInt(countElement.textContent.replace(/,/g, ''));
                if (currentCount > 0) {
                    countElement.textContent = (currentCount - 1).toLocaleString();
                }
            }
        }, 300);
    }
}

function addDeleteFunctionality() {
    document.querySelectorAll('.review-card').forEach(card => {
        const deleteBtn = card.querySelector('.delete-btn');
        if (deleteBtn && !deleteBtn.hasAttribute('data-listener')) {
            deleteBtn.setAttribute('data-listener', 'true');
            deleteBtn.addEventListener('click', function() {
                deleteReview(card);
            });
        }
    });
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Back to top button
const backToTopBtn = document.getElementById('backToTop');

if (backToTopBtn) {
    backToTopBtn.addEventListener('click', function() {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            backToTopBtn.style.opacity = '1';
        } else {
            backToTopBtn.style.opacity = '0.7';
        }
    });
}

// Terms and conditions acceptance
const acceptTermsBtn = document.getElementById('acceptTerms');

if (acceptTermsBtn) {
    acceptTermsBtn.addEventListener('click', function() {
        localStorage.setItem('termsAccepted', 'true');
        localStorage.setItem('termsAcceptedDate', new Date().toISOString());
        
        this.textContent = '✓ Terms Accepted';
        this.style.backgroundColor = '#28a745';
        this.disabled = true;
        
        setTimeout(() => {
            alert('Thank you for accepting our Terms and Conditions!');
        }, 300);
    });

    if (localStorage.getItem('termsAccepted') === 'true') {
        acceptTermsBtn.textContent = '✓ Terms Previously Accepted';
        acceptTermsBtn.style.backgroundColor = '#28a745';
        acceptTermsBtn.disabled = true;
    }
}

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function validatePhone(phone) {
    const re = /^[\d\s\-\(\)]+$/;
    return re.test(phone) && phone.replace(/\D/g, '').length >= 10;
}

window.addEventListener('load', function() {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.3s';
        document.body.style.opacity = '1';
    }, 10);
});

console.log('%c Welcome to our Website! ', 'background: #d9754f; color: white; font-size: 20px; padding: 10px;');
console.log('%c Developed with ❤️ ', 'background: white; color: #d9754f; font-size: 14px; padding: 5px;');
