// ============================================
// MAIN SCRIPT WITH ALL CATEGORIES FIXED
// ============================================

// पेज लोड होने पर
document.addEventListener('DOMContentLoaded', function() {
    loadCategories();
    loadWorkers();
    loadAllCategories();
    
    // रजिस्टर बटन क्लिक
    const registerBtn = document.querySelector('.btn-register');
    if (registerBtn) {
        registerBtn.addEventListener('click', function(e) {
            e.preventDefault();
            openRegisterModal();
        });
    }
});

// सभी 20 कैटेगरी डेटा
    const allCategories = [
            { id: 1, name: 'Driver', icon: 'fas fa-car', count: 150, description: 'Car, Bike, Truck Driver' },
            { id: 2, name: 'cook', icon: 'fas fa-utensils', count: 200, description: 'House Cook,Hotel safe' },
            { id: 3, name: 'Sweeper', icon: 'fas fa-broom', count: 300, description: 'House, office, washing Car' },
            { id: 4, name: 'Electrician', icon: 'fas fa-bolt', count: 120, description: 'Wiring, Repair, Instalation' },
            { id: 5, name: 'Plumber', icon: 'fas fa-wrench', count: 100, description: 'Pipeline, tank,  Null Repair' },
            { id: 6, name: 'Carpanter', icon: 'fas fa-hammer', count: 80, description: 'Furniture, Gate, Window' },
            { id: 7, name: 'Panter', icon: 'fas fa-paint-roller', count: 90, description: 'wall, Furniture' },
            { id: 8, name: 'AC Machanic', icon: 'fas fa-snowflake', count: 60, description: 'AC Servicing and Repair' },
            { id: 9, name: 'Computer Technician', icon: 'fas fa-laptop', count: 110, description: 'Computer Repair and softwere' },
            { id: 10, name: 'Mobile Repair', icon: 'fas fa-mobile-alt', count: 95, description: 'Mobile Phone Repair' },
            { id: 11, name: 'Gardner', icon: 'fas fa-leaf', count: 70, description: 'Garding , tree and plant care' },
            { id: 12, name: 'Delevery Boy', icon: 'fas fa-shipping-fast', count: 250, description: 'Parcel, Food Delivery' },
            { id: 13, name: 'Security gard', icon: 'fas fa-shield-alt', count: 180, description: 'Security Guard, Watchman' },
            { id: 14, name: 'Tution Teacher', icon: 'fas fa-chalkboard-teacher', count: 150, description: 'Home Tuition, Coaching' },
            { id: 15, name: 'Beautician ', icon: 'fas fa-spa', count: 85, description: 'Beauty Parlour, Makeup Artist' },
            { id: 16, name: 'Tailor', icon: 'fas fa-tshirt', count: 120, description: 'Sewing, stitching, alteration' },
            { id: 17, name: 'Machanic', icon: 'fas fa-tools', count: 130, description: 'bike, car mechanic' },
            { id: 18, name: 'Event manager ', icon: 'fas fa-birthday-cake', count: 65, description: 'Weddings, parties, functions' },
            { id: 19, name: 'Photographer', icon: 'fas fa-camera', count: 75, description: 'Photography, Videography' },
            { id: 20, name: 'data entry', icon: 'fas fa-keyboard', count: 140, description: 'Data Entry, Typing' }
        ];

// सभी कैटेगरी लोड करें (dropdown और registration form में)
function loadAllCategories() {
    // Registration form में categories load करें
    const categorySelect = document.getElementById('wCategory');
    if (categorySelect) {
        // पहले से मौजूद options को clear करें (पहला option छोड़कर)
        while (categorySelect.options.length > 1) {
            categorySelect.remove(1);
        }
        
        // सभी categories add करें
        allCategories.forEach(category => {
            const option = document.createElement('option');
            option.value = category.name;
            option.textContent = category.name;
            categorySelect.appendChild(option);
        });
    }
    
    // Dropdown में categories load करें (अगर dropdown section है)
    const dropdownContent = document.getElementById('categoryDropdown');
    if (dropdownContent) {
        dropdownContent.innerHTML = `
            <div class="category-grid-dropdown">
                ${allCategories.map(cat => `
                    <div class="category-item" onclick="selectCategory('${cat.name}', ${cat.count})">
                        <i class="${cat.icon}"></i>
                        <div style="flex: 1;">
                            <div class="category-name">${cat.name}</div>
                            <div class="category-desc">${cat.description}</div>
                        </div>
                        <span class="category-count">${cat.count}+</span>
                    </div>
                `).join('')}
            </div>
        `;
    }
}

// Popular categories लोड करें (सिर्फ 6 दिखाएगा)
function loadCategories() {
    const popularCategories = allCategories.slice(0, 6);
    
    const container = document.getElementById('categoriesContainer');
    if (container) {
        container.innerHTML = popularCategories.map(cat => `
            <div class="category-card" onclick="searchCategory('${cat.name}')">
                <i class="${cat.icon}" style="color: ${getCategoryColor(cat.id)}"></i>
                <h3>${cat.name}</h3>
                <p>${cat.count} वर्कर उपलब्ध</p>
                <div class="category-stats">व्यू करें →</div>
            </div>
        `).join('');
    }
}

// Category colors
function getCategoryColor(id) {
    const colors = [
        '#3498db', '#e74c3c', '#2ecc71', '#f1c40f', 
        '#9b59b6', '#1abc9c', '#e67e22', '#34495e',
        '#16a085', '#8e44ad', '#27ae60', '#d35400',
        '#c0392b', '#2980b9', '#f39c12', '#7f8c8d',
        '#2c3e50', '#e84393', '#00b894', '#6c5ce7'
    ];
    return colors[id % colors.length];
}

// वर्कर लोड करें
function loadWorkers() {
    const workers = [
        { name: 'रमेश कुमार', category: 'ड्राइवर', rating: 4.8, rate: 200, jobs: 45 },
        { name: 'सुरेश शर्मा', category: 'कुक', rating: 4.9, rate: 300, jobs: 120 },
        { name: 'मोहन लाल', category: 'सफाईकर्मी', rating: 4.7, rate: 150, jobs: 200 },
        { name: 'विकास गुप्ता', category: 'इलेक्ट्रीशियन', rating: 4.6, rate: 250, jobs: 85 }
    ];
    
    const container = document.getElementById('workersContainer');
    if (container) {
        container.innerHTML = workers.map(worker => `
            <div class="worker-card">
                <div class="worker-img">
                    <i class="fas fa-user-circle"></i>
                </div>
                <div class="worker-info">
                    <h3>${worker.name}</h3>
                    <div class="worker-category">${worker.category}</div>
                    <div class="worker-rating">
                        ${getStarRating(worker.rating)}
                        <span>(${worker.rating})</span>
                    </div>
                    <div class="worker-rate">₹${worker.rate}<span>/घंटा</span></div>
                    <div style="margin-bottom: 15px; color: #777; font-size: 14px;">
                        ${worker.jobs} जॉब्स कम्पलीट
                    </div>
                    <button class="btn-hire" onclick="hireWorker('${worker.name}')">
                        हायर करें
                    </button>
                </div>
            </div>
        `).join('');
    }
}

// स्टार रेटिंग दिखाएं
function getStarRating(rating) {
    let stars = '';
    for (let i = 1; i <= 5; i++) {
        if (i <= Math.floor(rating)) {
            stars += '<i class="fas fa-star"></i>';
        } else if (i - 0.5 <= rating) {
            stars += '<i class="fas fa-star-half-alt"></i>';
        } else {
            stars += '<i class="far fa-star"></i>';
        }
    }
    return stars;
}

// सर्च फंक्शन
function searchWorkers() {
    const searchInput = document.getElementById('searchInput').value;
    const locationInput = document.getElementById('locationInput').value;
    
    if (!searchInput && !locationInput) {
        alert('कृपया सर्च टर्म या लोकेशन दर्ज करें');
        return;
    }
    
    // Show loading animation
    showLoading('search');
    
    // यहां API कॉल करें
    fetch(`api/search.php?category=${encodeURIComponent(searchInput)}&location=${encodeURIComponent(locationInput)}`)
        .then(response => response.json())
        .then(data => {
            hideLoading('search');
            if (data.success) {
                displaySearchResults(data.workers);
            } else {
                alert(data.message);
            }
        })
        .catch(error => {
            hideLoading('search');
            console.error('Error:', error);
            alert('Server error. Please try again.');
        });
}

// Category select करने पर
function selectCategory(categoryName, workerCount) {
    // Update search input
    document.getElementById('searchInput').value = categoryName;
    
    // Update current category display
    const currentCatElement = document.getElementById('currentCategory');
    if (currentCatElement) {
        currentCatElement.innerHTML = `<span style="color: #3498db">${categoryName}</span> (${workerCount}+ वर्कर्स)`;
    }
    
    // Close dropdown if exists
    const dropdown = document.getElementById('categoryDropdown');
    if (dropdown) {
        dropdown.classList.remove('show');
    }
    
    // Search for workers
    searchWorkers();
}

// कैटेगरी सर्च
function searchCategory(category) {
    document.getElementById('searchInput').value = category;
    searchWorkers();
}

// सभी वर्कर्स देखें
function viewAllWorkers() {
    window.location.href = 'dashboard.html?view=workers';
}

// वर्कर हायर करें
function hireWorker(workerName) {
    if (!localStorage.getItem('user')) {
        openRegisterModal();
        return;
    }
    
    // Show hiring modal
    showHireModal(workerName);
}

// मॉडल फंक्शन
function openRegisterModal() {
    const modal = document.getElementById('registerModal');
    modal.style.display = 'flex';
    
    // Reset forms
    document.getElementById('customerForm').reset();
    document.getElementById('workerForm').reset();
    
    // Set first tab active
    openTab('customer');
}

function closeModal() {
    document.getElementById('registerModal').style.display = 'none';
}

// टैब फंक्शन
function openTab(tabName) {
    // सभी टैब्स हाइड करें
    document.querySelectorAll('.tab-content').forEach(tab => {
        tab.classList.remove('active');
    });
    
    // सभी बटन्स डिएक्टिवेट करें
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    
    // सिलेक्टेड टैब और बटन एक्टिवेट करें
    if (tabName === 'customer') {
        document.getElementById('customerForm').classList.add('active');
        document.querySelectorAll('.tab-btn')[0].classList.add('active');
    } else {
        document.getElementById('workerForm').classList.add('active');
        document.querySelectorAll('.tab-btn')[1].classList.add('active');
    }
}

// कस्टमर रजिस्ट्रेशन
function registerCustomer(event) {
    event.preventDefault();
    
    const name = document.getElementById('cName').value;
    const email = document.getElementById('cEmail').value;
    const phone = document.getElementById('cPhone').value;
    const password = document.getElementById('cPassword').value;
    
    // Validation
    if (!name || !email || !phone || !password) {
        alert('कृपया सभी फील्ड भरें');
        return;
    }
    
    const customerData = {
        name: name,
        email: email,
        phone: phone,
        password: password,
        type: 'customer'
    };
    
    // Show loading
    showLoading('customer-register');
    
    // API कॉल करें
    fetch('api/register.php', {
        method: 'POST',
        headers: { 
            'Content-Type': 'application/json',
            'Accept': 'application/json'
        },
        body: JSON.stringify(customerData)
    })
    .then(response => {
        hideLoading('customer-register');
        return response.json();
    })
    .then(data => {
        if (data.success) {
            alert('रजिस्ट्रेशन सफल! लॉगिन करें');
            closeModal();
            window.location.href = 'login.html';
        } else {
            alert('Error: ' + data.message);
        }
    })
    .catch(error => {
        hideLoading('customer-register');
        console.error('Error:', error);
        alert('Server error. Please try again.');
    });
}

// वर्कर रजिस्ट्रेशन
function registerWorker(event) {
    event.preventDefault();
    
    const name = document.getElementById('wName').value;
    const email = document.getElementById('wEmail').value;
    const phone = document.getElementById('wPhone').value;
    const password = document.getElementById('wPassword').value;
    const category = document.getElementById('wCategory').value;
    const rate = document.getElementById('wRate').value;
    
    // Validation
    if (!name || !email || !phone || !password || !category || !rate) {
        alert('कृपया सभी फील्ड भरें');
        return;
    }
    
    const workerData = {
        name: name,
        email: email,
        phone: phone,
        password: password,
        category: category,
        rate: parseFloat(rate),
        type: 'worker'
    };
    
    // Show loading
    showLoading('worker-register');
    
    // API कॉल करें
    fetch('api/register.php', {
        method: 'POST',
        headers: { 
            'Content-Type': 'application/json',
            'Accept': 'application/json'
        },
        body: JSON.stringify(workerData)
    })
    .then(response => {
        hideLoading('worker-register');
        return response.json();
    })
    .then(data => {
        if (data.success) {
            alert('वर्कर रजिस्ट्रेशन सफल!');
            closeModal();
            window.location.href = 'login.html';
        } else {
            alert('Error: ' + data.message);
        }
    })
    .catch(error => {
        hideLoading('worker-register');
        console.error('Error:', error);
        alert('Server error. Please try again.');
    });
}

// Toggle Dropdown
function toggleDropdown() {
    const dropdown = document.getElementById('categoryDropdown');
    if (dropdown) {
        dropdown.classList.toggle('show');
        
        // Change chevron icon
        const chevron = document.querySelector('.dropdown-btn i.fa-chevron-down');
        if (chevron) {
            if (dropdown.classList.contains('show')) {
                chevron.classList.replace('fa-chevron-down', 'fa-chevron-up');
            } else {
                chevron.classList.replace('fa-chevron-up', 'fa-chevron-down');
            }
        }
    }
}

// Close dropdown when clicking outside
document.addEventListener('click', function(event) {
    const dropdown = document.getElementById('categoryDropdown');
    const dropdownBtn = document.querySelector('.dropdown-btn');
    
    if (dropdown && dropdownBtn && 
        !dropdown.contains(event.target) && 
        !dropdownBtn.contains(event.target)) {
        dropdown.classList.remove('show');
        
        // Change chevron back to down
        const chevron = document.querySelector('.dropdown-btn i.fa-chevron-up');
        if (chevron) {
            chevron.classList.replace('fa-chevron-up', 'fa-chevron-down');
        }
    }
});

// मॉडल बाहर क्लिक करने पर बंद हो
window.onclick = function(event) {
    const modal = document.getElementById('registerModal');
    if (event.target == modal) {
        closeModal();
    }
}

// Utility Functions
function showLoading(type) {
    let button;
    if (type === 'customer-register') {
        button = document.querySelector('#customerForm .btn-submit');
    } else if (type === 'worker-register') {
        button = document.querySelector('#workerForm .btn-submit');
    } else if (type === 'search') {
        button = document.querySelector('.btn-search');
    }
    
    if (button) {
        const originalText = button.innerHTML;
        button.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Loading...';
        button.disabled = true;
        button.setAttribute('data-original-text', originalText);
    }
}

function hideLoading(type) {
    let button;
    if (type === 'customer-register') {
        button = document.querySelector('#customerForm .btn-submit');
    } else if (type === 'worker-register') {
        button = document.querySelector('#workerForm .btn-submit');
    } else if (type === 'search') {
        button = document.querySelector('.btn-search');
    }
    
    if (button) {
        const originalText = button.getAttribute('data-original-text');
        if (originalText) {
            button.innerHTML = originalText;
        }
        button.disabled = false;
    }
}

function showHireModal(workerName) {
    // Create modal HTML
    const modalHTML = `
        <div class="modal" id="hireModal">
            <div class="modal-content">
                <span class="close-modal" onclick="closeHireModal()">&times;</span>
                <h2>${workerName} को हायर करें</h2>
                <form onsubmit="submitHireRequest(event)">
                    <input type="hidden" id="workerName" value="${workerName}">
                    <div class="form-group">
                        <label>तारीख चुनें *</label>
                        <input type="date" id="hireDate" required>
                    </div>
                    <div class="form-group">
                        <label>समय चुनें *</label>
                        <input type="time" id="hireTime" required>
                    </div>
                    <div class="form-group">
                        <label>घंटे *</label>
                        <input type="number" id="hireHours" min="1" max="8" value="2" required>
                    </div>
                    <div class="form-group">
                        <label>स्थान *</label>
                        <input type="text" id="hireLocation" required>
                    </div>
                    <button type="submit" class="btn-submit">हायर करें</button>
                </form>
            </div>
        </div>
    `;
    
    // Add modal to body
    document.body.insertAdjacentHTML('beforeend', modalHTML);
    
    // Show modal
    document.getElementById('hireModal').style.display = 'flex';
}

function closeHireModal() {
    const modal = document.getElementById('hireModal');
    if (modal) {
        modal.remove();
    }
}

function submitHireRequest(event) {
    event.preventDefault();
    const workerName = document.getElementById('workerName').value;
    alert(`${workerName} को हायर करने का रिक्वेस्ट भेज दिया गया है!`);
    closeHireModal();
}

// Initialize everything
function initializeApp() {
    console.log('App initialized with', allCategories.length, 'categories');
}

// Call initialization
initializeApp();