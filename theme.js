document.addEventListener('DOMContentLoaded', () => {
    // 1. Inject CSS for dark mode
    const style = document.createElement('style');
    style.innerHTML = `
        /* Dark Mode Toggle Button */
        .theme-toggle-btn {
            width: 42px;
            height: 42px;
            border-radius: 50%;
            background: #e2e8f0;
            color: #1e293b;
            border: none;
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 1.2rem;
            transition: all 0.3s ease;
            margin-left: 5px;
        }
        .theme-toggle-btn:hover {
            background: #cbd5e1;
            transform: scale(1.1);
        }
        
        body.dark-mode .theme-toggle-btn {
            background: #334155;
            color: #eab308;
        }
        body.dark-mode .theme-toggle-btn:hover {
            background: #475569;
        }

        /* Dark Mode Overrides */
        body.dark-mode {
            background: linear-gradient(135deg, #0f172a 0%, #1e293b 100%) !important;
            color: #f8fafc !important;
        }
        
        body.dark-mode header {
            background: rgba(15, 23, 42, 0.92) !important;
            border-bottom: 1px solid rgba(255, 255, 255, 0.1) !important;
        }

        body.dark-mode .nav-links a {
            color: #cbd5e1 !important;
        }
        body.dark-mode .nav-links a:hover, body.dark-mode .nav-links a.active {
            color: #60a5fa !important;
        }

        body.dark-mode .search-box {
            background: #1e293b !important;
            border-color: #334155 !important;
        }
        body.dark-mode .search-box input {
            color: #f8fafc !important;
            background: transparent !important;
        }
        body.dark-mode .search-box button {
            color: #94a3b8 !important;
        }

        body.dark-mode .login-btn {
            background: transparent !important;
            color: #f8fafc !important;
            border-color: #334155 !important;
        }
        body.dark-mode .login-btn:hover {
            border-color: #60a5fa !important;
            color: #60a5fa !important;
        }

        body.dark-mode .cart-btn, body.dark-mode .view-btn {
            background: #1e293b !important;
            color: #f8fafc !important;
            border: 1px solid #334155 !important;
        }

        body.dark-mode .cart-dropdown {
            background: #1e293b !important;
            color: #f8fafc !important;
            border: 1px solid #334155 !important;
            box-shadow: 0 15px 40px rgba(0, 0, 0, 0.5) !important;
        }

        body.dark-mode .cart-item:hover {
            background: #334155 !important;
        }

        body.dark-mode .card, body.dark-mode .product-card, body.dark-mode .product-details {
            background: #1e293b !important;
            box-shadow: 0 10px 25px rgba(0,0,0,0.3) !important;
            color: #f8fafc !important;
        }
        
        body.dark-mode .card h3, body.dark-mode .product-card h3, body.dark-mode .product-details h1 {
             color: #f8fafc !important;
        }

        body.dark-mode .price-box, body.dark-mode .price-details {
            background: #0f172a !important;
        }

        body.dark-mode .sale { color: #60a5fa !important; }
        body.dark-mode .rent { color: #f472b6 !important; }

        body.dark-mode footer {
            background: #0f172a !important;
            border-top-color: #334155 !important;
            color: #94a3b8 !important;
        }

        /* General inputs/forms */
        body.dark-mode input, body.dark-mode textarea, body.dark-mode select {
            background: #1e293b !important;
            color: #f8fafc !important;
            border-color: #334155 !important;
        }
        
        body.dark-mode .form-container, body.dark-mode .details-box, body.dark-mode .contact-box {
            background: #1e293b !important;
            box-shadow: 0 10px 25px rgba(0,0,0,0.3) !important;
            color: #f8fafc !important;
        }
        
        body.dark-mode .form-container label, body.dark-mode .contact-box p {
            color: #cbd5e1 !important;
        }

        /* Modals or specific elements */
        body.dark-mode .container, body.dark-mode .main-content {
            background: transparent !important;
            color: #f8fafc !important;
        }
        
        /* Typography specifics */
        body.dark-mode h1, body.dark-mode h2, body.dark-mode h3, body.dark-mode h4 {
            color: #f8fafc !important;
        }
        body.dark-mode p {
            color: #cbd5e1 !important;
        }
        
        /* Links generally */
        body.dark-mode .logo {
            background: linear-gradient(90deg, #60a5fa, #f472b6) !important;
            -webkit-background-clip: text !important;
            background-clip: text !important;
            -webkit-text-fill-color: transparent !important;
        }
    `;
    document.head.appendChild(style);

    // 2. Create the Toggle Button
    const btn = document.createElement('button');
    btn.className = 'theme-toggle-btn';
    btn.innerHTML = '<i class="fas fa-moon"></i>';
    
    const navRight = document.querySelector('.nav-right');
    if (navRight) {
        navRight.appendChild(btn);
    } else {
        // Fallback for pages without navbar
        btn.style.position = 'fixed';
        btn.style.bottom = '30px';
        btn.style.right = '30px';
        btn.style.zIndex = '9999';
        btn.style.boxShadow = '0 4px 15px rgba(0,0,0,0.2)';
        document.body.appendChild(btn);
    }

    // 3. Logic to toggle and persist theme
    const currentTheme = localStorage.getItem('theme');
    if (currentTheme === 'dark') {
        document.body.classList.add('dark-mode');
        btn.innerHTML = '<i class="fas fa-sun"></i>';
    }

    btn.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');
        if (document.body.classList.contains('dark-mode')) {
            localStorage.setItem('theme', 'dark');
            btn.innerHTML = '<i class="fas fa-sun"></i>';
        } else {
            localStorage.setItem('theme', 'light');
            btn.innerHTML = '<i class="fas fa-moon"></i>';
        }
    });
});
