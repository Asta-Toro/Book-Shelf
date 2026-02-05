// auth.js - Authentication functions for Book-Shelf website

// Initialize authentication when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    const loginBtn = document.getElementById('loginBtn');
    const signupBtn = document.getElementById('signupBtn');
    const loginModal = document.getElementById('loginModal') ? new bootstrap.Modal(document.getElementById('loginModal')) : null;
    const signupModal = document.getElementById('signupModal') ? new bootstrap.Modal(document.getElementById('signupModal')) : null;
    
    // Check if user is already logged in (in a real app, this would check localStorage or cookies)
    const isLoggedIn = localStorage.getItem('bookShelfLoggedIn') === 'true';
    const userName = localStorage.getItem('bookShelfUserName');
    
    // Update UI based on login status
    if (isLoggedIn && loginBtn) {
        loginBtn.textContent = userName ? `Hi, ${userName}` : 'My Account';
        loginBtn.classList.remove('btn-outline-primary');
        loginBtn.classList.add('btn-primary');
        
        if (signupBtn) {
            signupBtn.style.display = 'none';
        }
        
        // Change login button behavior to account management
        loginBtn.addEventListener('click', function() {
            showNotification('You are already logged in. Account management coming soon!');
        });
    } else {
        // Set up login button to open modal
        if (loginBtn && loginModal) {
            loginBtn.addEventListener('click', function() {
                loginModal.show();
            });
        }
        
        // Set up signup button to open modal
        if (signupBtn && signupModal) {
            signupBtn.addEventListener('click', function() {
                signupModal.show();
            });
        }
    }
    
    // Set up login form
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const email = document.getElementById('loginEmail').value;
            const password = document.getElementById('loginPassword').value;
            
            // Simple validation
            if (!email || !password) {
                showNotification('Please enter both email and password.');
                return;
            }
            
            if (!validateEmail(email)) {
                showNotification('Please enter a valid email address.');
                return;
            }
            
            // Simulate login process
            showLoader();
            setTimeout(() => {
                hideLoader();
                
                // In a real app, this would be a server call
                // For demo purposes, we'll simulate successful login
                const userName = email.split('@')[0];
                
                // Store login state
                localStorage.setItem('bookShelfLoggedIn', 'true');
                localStorage.setItem('bookShelfUserName', userName);
                localStorage.setItem('bookShelfUserEmail', email);
                
                // Close modal
                if (loginModal) loginModal.hide();
                
                // Update UI
                if (loginBtn) {
                    loginBtn.textContent = `Hi, ${userName}`;
                    loginBtn.classList.remove('btn-outline-primary');
                    loginBtn.classList.add('btn-primary');
                    
                    // Change behavior to account management
                    loginBtn.removeEventListener('click', function() {});
                    loginBtn.addEventListener('click', function() {
                        showNotification('Account management coming soon!');
                    });
                }
                
                if (signupBtn) {
                    signupBtn.style.display = 'none';
                }
                
                showNotification('Login successful! Welcome to Book-Shelf.');
                loginForm.reset();
            }, 1500);
        });
    }
    
    // Set up signup form
    const signupForm = document.getElementById('signupForm');
    if (signupForm) {
        signupForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const name = document.getElementById('signupName').value;
            const email = document.getElementById('signupEmail').value;
            const password = document.getElementById('signupPassword').value;
            const confirmPassword = document.getElementById('confirmPassword').value;
            
            // Validation
            if (!name || !email || !password || !confirmPassword) {
                showNotification('Please fill in all fields.');
                return;
            }
            
            if (!validateEmail(email)) {
                showNotification('Please enter a valid email address.');
                return;
            }
            
            if (password.length < 6) {
                showNotification('Password must be at least 6 characters long.');
                return;
            }
            
            if (password !== confirmPassword) {
                showNotification('Passwords do not match.');
                return;
            }
            
            if (!document.getElementById('agreeTerms').checked) {
                showNotification('Please agree to the Terms of Service and Privacy Policy.');
                return;
            }
            
            // Simulate signup process
            showLoader();
            setTimeout(() => {
                hideLoader();
                
                // In a real app, this would be a server call
                // For demo purposes, we'll simulate successful signup
                
                // Store login state
                localStorage.setItem('bookShelfLoggedIn', 'true');
                localStorage.setItem('bookShelfUserName', name);
                localStorage.setItem('bookShelfUserEmail', email);
                
                // Close modal
                if (signupModal) signupModal.hide();
                
                // Update UI
                if (loginBtn) {
                    loginBtn.textContent = `Hi, ${name}`;
                    loginBtn.classList.remove('btn-outline-primary');
                    loginBtn.classList.add('btn-primary');
                    
                    // Change behavior to account management
                    loginBtn.removeEventListener('click', function() {});
                    loginBtn.addEventListener('click', function() {
                        showNotification('Account management coming soon!');
                    });
                }
                
                if (signupBtn) {
                    signupBtn.style.display = 'none';
                }
                
                showNotification(`Welcome to Book-Shelf, ${name}! Your account has been created.`);
                signupForm.reset();
            }, 1500);
        });
    }
    
    // Email validation helper function
    function validateEmail(email) {
        const re = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
        return re.test(String(email).toLowerCase());
    }
});