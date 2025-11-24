// User state
let isLoggedIn = false;
let currentUser = null;

// Movie database for search
const movieDatabase = [
    { title: "Stranger Things", year: "2016", type: "TV Show", genre: "Sci-Fi, Horror", image: "https://image.tmdb.org/t/p/w300/49WJfeN0moxb9IPfGn8AIqMGskD.jpg" },
    { title: "The Dark Knight", year: "2008", type: "Movie", genre: "Action, Crime", image: "https://image.tmdb.org/t/p/w300/qJ2tW6WMUDux911r6m7haRef0WH.jpg" },
    { title: "Inception", year: "2010", type: "Movie", genre: "Action, Sci-Fi", image: "https://image.tmdb.org/t/p/w300/9gk7adHYeDvHkCSEqAvQNLV5Uge.jpg" },
    { title: "Avengers: Endgame", year: "2019", type: "Movie", genre: "Action, Adventure", image: "https://image.tmdb.org/t/p/w300/or06FN3Dka5tukK1e9sl16pB3iy.jpg" },
    { title: "Spider-Man: No Way Home", year: "2021", type: "Movie", genre: "Action, Adventure", image: "https://image.tmdb.org/t/p/w300/1g0dhYtq4irTY1GPXvft6k4YLjm.jpg" },
    { title: "The Witcher", year: "2019", type: "TV Show", genre: "Fantasy, Adventure", image: "https://image.tmdb.org/t/p/w300/7vjaCdMw15FEbXyLQTVa04URsPm.jpg" },
    { title: "Guardians of the Galaxy Vol. 3", year: "2023", type: "Movie", genre: "Action, Comedy", image: "https://image.tmdb.org/t/p/w300/nAbpLidFdbbi3efFQKMPQJkaZ1r.jpg" },
    { title: "John Wick: Chapter 4", year: "2023", type: "Movie", genre: "Action, Thriller", image: "https://image.tmdb.org/t/p/w300/vZloFAK7NmvMGKE7VkF5UHaz0I.jpg" },
    { title: "The Super Mario Bros. Movie", year: "2023", type: "Movie", genre: "Animation, Adventure", image: "https://image.tmdb.org/t/p/w300/qNBAXBIQlnOThrVvA6mA2B5ggV6.jpg" },
    { title: "The Last of Us", year: "2023", type: "TV Show", genre: "Drama, Horror", image: "https://image.tmdb.org/t/p/w300/uKvVjHNqB5VmOrdxqAt2F7J78ED.jpg" },
    { title: "Wednesday", year: "2022", type: "TV Show", genre: "Comedy, Fantasy", image: "https://image.tmdb.org/t/p/w300/jeGtaNrGXK0C8R9RZ7AXkZR1gUW.jpg" },
    { title: "Breaking Bad", year: "2008", type: "TV Show", genre: "Crime, Drama", image: "https://image.tmdb.org/t/p/w300/ggFHVNu6YYI5L9pCfOacjizRGt.jpg" },
    { title: "Interstellar", year: "2014", type: "Movie", genre: "Adventure, Drama", image: "https://image.tmdb.org/t/p/w300/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg" },
    { title: "Game of Thrones", year: "2011", type: "TV Show", genre: "Fantasy, Drama", image: "https://image.tmdb.org/t/p/w300/u3bZgnGQ9T01sWNhyveQz0wH0Hl.jpg" },
    { title: "The Shawshank Redemption", year: "1994", type: "Movie", genre: "Drama", image: "https://image.tmdb.org/t/p/w300/q6y0Go1tsGEsmtFryDOJo3dEmqu.jpg" }
];

// DOM Elements
const header = document.getElementById('header');
const searchContainer = document.getElementById('search-container');
const searchBar = document.getElementById('search-bar');
const searchResults = document.getElementById('search-results');
const searchBtn = document.getElementById('search-btn');
const notificationBtn = document.getElementById('notification-btn');
const notificationsDropdown = document.getElementById('notifications-dropdown');
const profileBtn = document.getElementById('profile-btn');
const profileDropdown = document.getElementById('profile-dropdown');
const loginModal = document.getElementById('login-modal');
const loginModalClose = document.getElementById('login-modal-close');
const loginForm = document.getElementById('login-form');
const signoutLink = document.getElementById('signout-link');
const signupLink = document.getElementById('signup-link');
const movieModal = document.getElementById('movie-modal');
const movieModalClose = document.getElementById('movie-modal-close');
const modalTitle = document.getElementById('modal-title');
const modalDescription = document.getElementById('modal-description');
const modalHeader = document.getElementById('modal-header');
const modalYear = document.getElementById('modal-year');
const modalRating = document.getElementById('modal-rating');
const modalDuration = document.getElementById('modal-duration');
const modalCast = document.getElementById('modal-cast');
const modalPlayBtn = document.getElementById('modal-play-btn');
const modalAddBtn = document.getElementById('modal-add-btn');

// Header background on scroll
window.addEventListener('scroll', function() {
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// Search functionality
searchBtn.addEventListener('click', function() {
    searchContainer.style.display = searchContainer.style.display === 'block' ? 'none' : 'block';
    if (searchContainer.style.display === 'block') {
        searchBar.focus();
    }
});

searchBar.addEventListener('input', function() {
    const query = this.value.toLowerCase();
    if (query.length > 0) {
        const results = movieDatabase.filter(movie => 
            movie.title.toLowerCase().includes(query) || 
            movie.genre.toLowerCase().includes(query)
        );
        
        displaySearchResults(results);
        searchResults.style.display = 'block';
    } else {
        searchResults.style.display = 'none';
    }
});

function displaySearchResults(results) {
    searchResults.innerHTML = '';
    
    if (results.length === 0) {
        searchResults.innerHTML = '<div class="search-result-item">No results found</div>';
        return;
    }
    
    results.forEach(movie => {
        const resultItem = document.createElement('div');
        resultItem.className = 'search-result-item';
        resultItem.innerHTML = `
            <img src="${movie.image}" alt="${movie.title}">
            <div>
                <div>${movie.title}</div>
                <div style="font-size: 12px; color: #b3b3b3;">${movie.year} • ${movie.type}</div>
            </div>
        `;
        resultItem.addEventListener('click', function() {
            // Find the movie data from the content cards
            const movieCard = document.querySelector(`.content-card[data-title="${movie.title}"]`);
            if (movieCard) {
                const title = movieCard.getAttribute('data-title');
                const description = movieCard.getAttribute('data-description');
                const image = movieCard.getAttribute('data-image');
                const actors = movieCard.getAttribute('data-actors');
                const year = movieCard.getAttribute('data-year');
                const rating = movieCard.getAttribute('data-rating');
                const duration = movieCard.getAttribute('data-duration');
                
                openMovieModal(title, description, image, actors, year, rating, duration);
            }
            searchContainer.style.display = 'none';
            searchBar.value = '';
            searchResults.style.display = 'none';
        });
        searchResults.appendChild(resultItem);
    });
}

// Close search when clicking outside
document.addEventListener('click', function(event) {
    if (!searchContainer.contains(event.target) && event.target !== searchBtn) {
        searchContainer.style.display = 'none';
        searchResults.style.display = 'none';
    }
});

// Notifications functionality
notificationBtn.addEventListener('click', function(event) {
    event.stopPropagation();
    notificationsDropdown.style.display = notificationsDropdown.style.display === 'block' ? 'none' : 'block';
});

// Close notifications when clicking outside
document.addEventListener('click', function() {
    notificationsDropdown.style.display = 'none';
});

// Profile dropdown
profileBtn.addEventListener('click', function(event) {
    event.stopPropagation();
    if (!isLoggedIn) {
        loginModal.style.display = 'flex';
        document.body.style.overflow = 'hidden';
    } else {
        profileDropdown.style.display = profileDropdown.style.display === 'block' ? 'none' : 'block';
    }
});

// Close profile dropdown when clicking outside
document.addEventListener('click', function() {
    profileDropdown.style.display = 'none';
});

// Login functionality
loginForm.addEventListener('submit', function(e) {
    e.preventDefault();
    const email = document.getElementById('login-email').value;
    const password = document.getElementById('login-password').value;
    
    // Simple validation
    if (email && password) {
        isLoggedIn = true;
        currentUser = email;
        loginModal.style.display = 'none';
        document.body.style.overflow = 'auto';
        alert(`Welcome to My Flix, ${email.split('@')[0]}!`);
    } else {
        alert('Please enter both email and password.');
    }
});

// Sign out functionality
signoutLink.addEventListener('click', function(e) {
    e.preventDefault();
    isLoggedIn = false;
    currentUser = null;
    profileDropdown.style.display = 'none';
    alert('You have been signed out.');
});

// Sign up link
signupLink.addEventListener('click', function(e) {
    e.preventDefault();
    alert('Sign up functionality would be implemented here!');
});

// Close modals
loginModalClose.addEventListener('click', function() {
    loginModal.style.display = 'none';
    document.body.style.overflow = 'auto';
});

movieModalClose.addEventListener('click', function() {
    movieModal.style.display = 'none';
    document.body.style.overflow = 'auto';
});

// Close modals when clicking outside
window.addEventListener('click', function(event) {
    if (event.target === loginModal) {
        loginModal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
    if (event.target === movieModal) {
        movieModal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
});

// Hero Slider Functionality
const heroSlider = document.getElementById('hero-slider');
const slides = document.querySelectorAll('.hero-slide');
const dots = document.querySelectorAll('.slider-dot');
let currentSlide = 0;
const slideCount = slides.length;

// Function to show a specific slide
function showSlide(index) {
    if (index < 0) index = slideCount - 1;
    if (index >= slideCount) index = 0;
    
    heroSlider.style.transform = `translateX(-${index * 25}%)`;
    
    // Update active classes
    slides.forEach(slide => slide.classList.remove('active'));
    slides[index].classList.add('active');
    
    dots.forEach(dot => dot.classList.remove('active'));
    dots[index].classList.add('active');
    
    currentSlide = index;
}

// Auto slide every 5 seconds
setInterval(() => {
    showSlide(currentSlide + 1);
}, 5000);

// Dot click events
dots.forEach(dot => {
    dot.addEventListener('click', function() {
        const slideIndex = parseInt(this.getAttribute('data-slide'));
        showSlide(slideIndex);
    });
});

// Movie modal functionality
function openMovieModal(title, description, image, actors, year, rating, duration) {
    modalTitle.textContent = title;
    modalDescription.textContent = description;
    modalHeader.style.backgroundImage = `url('${image}')`;
    modalYear.textContent = year;
    modalRating.textContent = rating + ' Match';
    modalDuration.textContent = duration;
    
    // Populate cast
    modalCast.innerHTML = '';
    if (actors) {
        const actorList = actors.split(', ');
        actorList.forEach(actor => {
            const castMember = document.createElement('div');
            castMember.className = 'cast-member';
            castMember.innerHTML = `
                <div class="cast-photo" style="background-color: #333; display: flex; align-items: center; justify-content: center; color: #b3b3b3; font-size: 12px;">
                    <i class="fas fa-user"></i>
                </div>
                <div>${actor}</div>
            `;
            modalCast.appendChild(castMember);
        });
    }
    
    movieModal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
}

// Open modal when clicking on content cards
document.querySelectorAll('.content-card').forEach(card => {
    card.addEventListener('click', function() {
        const title = this.getAttribute('data-title');
        const description = this.getAttribute('data-description');
        const image = this.getAttribute('data-image');
        const actors = this.getAttribute('data-actors');
        const year = this.getAttribute('data-year');
        const rating = this.getAttribute('data-rating');
        const duration = this.getAttribute('data-duration');
        
        openMovieModal(title, description, image, actors, year, rating, duration);
    });
});

// Open modal when clicking "More Info" buttons in hero section
document.querySelectorAll('.btn-info').forEach(button => {
    button.addEventListener('click', function() {
        const title = this.getAttribute('data-title');
        
        // Find the corresponding content card
        const card = document.querySelector(`.content-card[data-title="${title}"]`);
        if (card) {
            const description = card.getAttribute('data-description');
            const image = card.getAttribute('data-image');
            const actors = card.getAttribute('data-actors');
            const year = card.getAttribute('data-year');
            const rating = card.getAttribute('data-rating');
            const duration = card.getAttribute('data-duration');
            
            openMovieModal(title, description, image, actors, year, rating, duration);
        }
    });
});

// Play button functionality
document.querySelectorAll('.btn-play').forEach(button => {
    button.addEventListener('click', function(e) {
        e.stopPropagation();
        const title = this.getAttribute('data-title');
        alert(`Now playing: ${title}`);
    });
});

modalPlayBtn.addEventListener('click', function() {
    const title = modalTitle.textContent;
    alert(`Now playing: ${title}`);
});

// Add to My List functionality
modalAddBtn.addEventListener('click', function() {
    if (!isLoggedIn) {
        alert('Please sign in to add titles to your list.');
        loginModal.style.display = 'flex';
        document.body.style.overflow = 'hidden';
        movieModal.style.display = 'none';
    } else {
        const title = modalTitle.textContent;
        alert(`"${title}" has been added to your list!`);
    }
});

// Navigation links
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
        this.classList.add('active');
        
        // Scroll to appropriate section
        const sectionId = this.textContent.toLowerCase().replace(' & ', '-').replace(' ', '-');
        const section = document.getElementById(sectionId + '-section');
        if (section) {
            section.scrollIntoView({ behavior: 'smooth' });
        } else {
            // For sections that don't exist, just show an alert
            alert(`Navigating to: ${this.textContent}`);
        }
    });
});