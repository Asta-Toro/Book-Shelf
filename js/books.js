// books.js - Book data and related functions

// Book data - simulating a database
const books = [
    {
        id: 1,
        title: "The Mysteries of Udolpho",
        author: "Amanda Richardson",
        category: "Mystery",
        description: "A detective uncovers dark secrets in a small coastal town while investigating a missing person case.",
        cover: "https://manybooks.net/sites/default/files/styles/220x330sc/public/old-covers/cover-orig-5803.jpg?itok=GuYNE1QP",
        pages: 320,
        year: 2022,
        rating: 4.5,
        downloads: 12450,
        formats: ["PDF", "EPUB", "MOBI"]
    },
    {
        id: 2,
        title: "Sister Witches",
        author: "Marcus Chen",
        category: "Science Fiction",
        description: "Humanity's first contact with an alien species leads to unexpected technological and social revolutions.",
        cover: "https://manybooks.net/sites/default/files/styles/220x330sc/public/2025-07/71vkwDJ4xLL._SL1500_.jpg?itok=PQ7zosPp",
        pages: 412,
        year: 2023,
        rating: 4.8,
        downloads: 18720,
        formats: ["PDF", "EPUB"]
    },
    {
        id: 3,
        title: "We Are Voulhire",
        author: "Eleanor Vance",
        category: "Fantasy",
        description: "A young woman discovers she's the heir to a magical kingdom and must reclaim her throne from dark forces.",
        cover: "https://manybooks.net/sites/default/files/styles/220x330sc/public/2025-04/718FDOkkAOL._SY522_.jpg?itok=t1LRfamf",
        pages: 389,
        year: 2021,
        rating: 4.3,
        downloads: 9560,
        formats: ["PDF", "EPUB", "MOBI"]
    },
    {
        id: 4,
        title: "Heir To Magic",
        author: "Robert Fitzgerald",
        category: "Historical Fiction",
        description: "A multi-generational saga following a family through the rise and fall of a colonial empire.",
        cover: "https://manybooks.net/sites/default/files/styles/220x330sc/public/2024-07/816llyMY73L._SL1500_.jpg?itok=4pk8B18Y",
        pages: 512,
        year: 2020,
        rating: 4.6,
        downloads: 23100,
        formats: ["PDF", "EPUB"]
    },
    {
        id: 5,
        title: "The Killing Complex",
        author: "Dr. Sarah Klein",
        category: "Non-Fiction",
        description: "Exploring the intersection of neuroscience and artificial intelligence in understanding human consciousness.",
        cover: "https://manybooks.net/sites/default/files/styles/220x330sc/public/2025-03/91b2tyoB0tL._SL1500_.jpg?itok=kC5jxMVm",
        pages: 278,
        year: 2023,
        rating: 4.7,
        downloads: 15200,
        formats: ["PDF", "EPUB", "MOBI"]
    },
    {
        id: 6,
        title: "Beneath the Surface",
        author: "Claire Donovan",
        category: "Thriller",
        description: "A journalist investigating corporate corruption uncovers a conspiracy that reaches the highest levels of government.",
        cover: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
        pages: 345,
        year: 2022,
        rating: 4.4,
        downloads: 13400,
        formats: ["PDF", "EPUB"]
    },
    {
        id: 7,
        title: "The Reaper of Washington County",
        author: "Miguel Rodriguez",
        category: "Horror",
        description: "Traditional recipes from around the world with modern twists and detailed historical context.",
        cover: "https://manybooks.net/sites/default/files/styles/220x330sc/public/2024-06/91l6RAz9eyL._SL1500_.jpg?itok=G2DESiVc",
        pages: 420,
        year: 2021,
        rating: 4.9,
        downloads: 28700,
        formats: ["PDF", "EPUB"]
    },
    {
        id: 8,
        title: "Fosgate's Game",
        author: "Julian Pierce",
        category: "Romance",
        description: "Two musicians from different worlds find love and inspiration while competing in an international competition.",
        cover: "https://manybooks.net/sites/default/files/styles/220x330sc/public/2021-08/51Kz3Z%2B2Q6L.jpeg?itok=cRWJQ4Hw",
        pages: 312,
        year: 2023,
        rating: 4.2,
        downloads: 9800,
        formats: ["PDF", "EPUB", "MOBI"]
    },
    {
        id: 9,
        title: "The Trojan Treasure Conspiracy",
        author: "Marcus Chen",
        category: "Science Fiction",
        description: "A space exploration mission goes awry when the crew discovers a mysterious artifact on a distant planet.",
        cover: "https://manybooks.net/sites/default/files/styles/220x330sc/public/2026-01/81BKM4odRLL._SL1500_.jpg?itok=A_E8qVUE",
        pages: 380,
        year: 2022,
        rating: 4.6,
        downloads: 15600,
        formats: ["PDF", "MOBI"]
    },
    {
        id: 10,
        title: "the moment we met was a lie - Volume 1",
        author: "Amanda Richardson",
        category: "Mystery",
        description: "The sole survivor of a tragic event must piece together what happened before the killer returns.",
        cover: "https://manybooks.net/sites/default/files/styles/220x330sc/public/2026-01/71i5Q9aL07L._SL1500_.jpg?itok=kUOg9sOd",
        pages: 295,
        year: 2023,
        rating: 4.4,
        downloads: 11200,
        formats: ["PDF", "EPUB"]
    }
];

// Load featured books on home page
function loadFeaturedBooks() {
    const featuredBooksContainer = document.getElementById('featured-books');
    if (featuredBooksContainer) {
        // Show first 4 books as featured
        const featuredBooks = books.slice(0, 4);
        featuredBooksContainer.innerHTML = '';
        
        featuredBooks.forEach(book => {
            const bookElement = createBookCard(book);
            featuredBooksContainer.appendChild(bookElement);
        });
    }
}

// Load books for browse page
function loadBrowseBooks() {
    const browseContainer = document.getElementById('browse-books');
    if (!browseContainer) return;
    
    // Clear existing content
    browseContainer.innerHTML = '';
    
    // Display all books
    books.forEach(book => {
        const bookElement = createBookCard(book);
        browseContainer.appendChild(bookElement);
    });
    
    // Update book count
    const bookCount = document.getElementById('bookCount');
    if (bookCount) {
        bookCount.textContent = `Showing ${books.length} books`;
    }
}

// Create book card element
function createBookCard(book) {
    const col = document.createElement('div');
    col.className = 'col-md-3 col-sm-6 mb-4';
    
    col.innerHTML = `
        <div class="card book-card">
            <img src="${book.cover}" class="card-img-top" alt="${book.title}">
            <div class="card-body">
                <div class="book-category">${book.category}</div>
                <h5 class="card-title">${book.title}</h5>
                <p class="card-text">${book.description.substring(0, 100)}...</p>
                <div class="d-flex justify-content-between align-items-center">
                    <small class="text-muted">By ${book.author}</small>
                    <button class="btn btn-sm btn-download" data-book-id="${book.id}">Download</button>
                </div>
            </div>
        </div>
    `;
    
    // Add download event listener
    const downloadBtn = col.querySelector('.btn-download');
    downloadBtn.addEventListener('click', function() {
        downloadBook(book.id);
    });
    
    return col;
}

// Download book function
function downloadBook(bookId) {
    const book = books.find(b => b.id === bookId);
    if (!book) return;
    
    // Show loading
    showLoader();
    
    // Simulate download process
    setTimeout(() => {
        hideLoader();
        showNotification(`"${book.title}" has been added to your downloads. Check your download folder.`);
        
        // Increment download count (in a real app, this would be sent to server)
        book.downloads += 1;
    }, 1500);
}

// Set up book filters for browse page
function setupBookFilters() {
    const filterAll = document.getElementById('filterAll');
    const categoryFilters = document.querySelectorAll('.category-filter');
    const formatFilters = document.querySelectorAll('.format-filter');
    const searchInput = document.getElementById('searchBooks');
    const searchButton = document.getElementById('searchButton');
    const sortSelect = document.getElementById('sortBooks');
    
    if (filterAll) {
        filterAll.addEventListener('change', function() {
            if (this.checked) {
                categoryFilters.forEach(filter => {
                    filter.checked = false;
                });
                filterBooks();
            }
        });
    }
    
    categoryFilters.forEach(filter => {
        filter.addEventListener('change', function() {
            if (this.checked) {
                if (filterAll) filterAll.checked = false;
            }
            filterBooks();
        });
    });
    
    if (formatFilters.length > 0) {
        formatFilters.forEach(filter => {
            filter.addEventListener('change', filterBooks);
        });
    }
    
    if (searchInput) {
        searchInput.addEventListener('input', filterBooks);
    }
    
    if (searchButton) {
        searchButton.addEventListener('click', filterBooks);
    }
    
    if (sortSelect) {
        sortSelect.addEventListener('change', filterBooks);
    }
}

// Filter and sort books
function filterBooks() {
    const selectedCategories = Array.from(document.querySelectorAll('.category-filter:checked')).map(cb => cb.value);
    const selectedFormats = Array.from(document.querySelectorAll('.format-filter:checked')).map(cb => cb.value);
    const searchTerm = document.getElementById('searchBooks') ? document.getElementById('searchBooks').value.toLowerCase() : '';
    const sortBy = document.getElementById('sortBooks') ? document.getElementById('sortBooks').value : 'title';
    const filterAll = document.getElementById('filterAll');
    
    let filteredBooks = [...books];
    
    // Filter by category if any selected
    if (selectedCategories.length > 0) {
        filteredBooks = filteredBooks.filter(book => selectedCategories.includes(book.category));
    }
    
    // Filter by format if any selected
    if (selectedFormats.length > 0) {
        filteredBooks = filteredBooks.filter(book => {
            return selectedFormats.some(format => book.formats.includes(format));
        });
    }
    
    // Filter by search term
    if (searchTerm) {
        filteredBooks = filteredBooks.filter(book => 
            book.title.toLowerCase().includes(searchTerm) || 
            book.author.toLowerCase().includes(searchTerm) ||
            book.category.toLowerCase().includes(searchTerm) ||
            book.description.toLowerCase().includes(searchTerm)
        );
    }
    
    // Sort books
    filteredBooks.sort((a, b) => {
        if (sortBy === 'title') {
            return a.title.localeCompare(b.title);
        } else if (sortBy === 'author') {
            return a.author.localeCompare(b.author);
        } else if (sortBy === 'year') {
            return b.year - a.year;
        } else if (sortBy === 'downloads') {
            return b.downloads - a.downloads;
        } else if (sortBy === 'rating') {
            return b.rating - a.rating;
        }
        return 0;
    });
    
    // Update display
    const browseContainer = document.getElementById('browse-books');
    if (browseContainer) {
        browseContainer.innerHTML = '';
        
        filteredBooks.forEach(book => {
            const bookElement = createBookCard(book);
            browseContainer.appendChild(bookElement);
        });
        
        // Update book count
        const bookCount = document.getElementById('bookCount');
        if (bookCount) {
            const showingText = filteredBooks.length === books.length ? 
                `Showing ${books.length} books` : 
                `Showing ${filteredBooks.length} of ${books.length} books`;
            bookCount.textContent = showingText;
        }
    }
}

// Initialize books functionality when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Load featured books on home page
    if (document.getElementById('featured-books')) {
        loadFeaturedBooks();
    }
    
    // Set up book filters if on browse page
    if (document.getElementById('filterAll')) {
        setupBookFilters();
    }
});