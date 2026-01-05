// Global variables
let menuToggle, navLinks;

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM loaded - initializing menu');
    
    // Initialize menu
    initMenu();
    
    // Load sample assets
    loadSampleAssets();
    
    // Set up other features
    setupColorPickers();
    setupFontSelectors();
    
    // Load profile if on profile page
    if (document.querySelector('.profile-container')) {
        loadProfile();
    }
    
    // Load cart if on cart page
    if (document.querySelector('.cart-container')) {
        if (typeof loadCart === 'function') {
            loadCart();
        }
    }
});

// Menu Functions
function initMenu() {
    menuToggle = document.querySelector('.menu-toggle');
    navLinks = document.querySelector('.nav-links');
    
    console.log('Menu elements found:', { menuToggle, navLinks });
    
    if (menuToggle && navLinks) {
        // Click handler for menu toggle
        menuToggle.addEventListener('click', function(e) {
            console.log('Menu button clicked');
            e.stopPropagation(); // Prevent event from bubbling up
            navLinks.classList.toggle('active');
            
            // Change icon based on state
            const icon = menuToggle.querySelector('i');
            if (navLinks.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
        
        // Close menu when clicking outside
        document.addEventListener('click', function(e) {
            if (!e.target.closest('.nav-container') && navLinks.classList.contains('active')) {
                navLinks.classList.remove('active');
                const icon = menuToggle.querySelector('i');
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
        
        // Close menu when clicking a link
        const navLinksItems = navLinks.querySelectorAll('a');
        navLinksItems.forEach(link => {
            link.addEventListener('click', function() {
                navLinks.classList.remove('active');
                const icon = menuToggle.querySelector('i');
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            });
        });
        
        // Close menu on window resize (for when switching to desktop)
        window.addEventListener('resize', function() {
            if (window.innerWidth >= 768) {
                navLinks.classList.remove('active');
                const icon = menuToggle.querySelector('i');
                if (icon) {
                    icon.classList.remove('fa-times');
                    icon.classList.add('fa-bars');
                }
            }
        });
    } else {
        console.error('Menu elements not found!');
    }
}

// Asset Functions
const sampleAssets = [
    {
        id: 1,
        title: "Jump Sound Pack",
        description: "10 high-quality jump sounds for platformers",
        price: "$4.99",
        category: "Sound Effects",
        preview: "https://picsum.photos/300/180?random=1"
    },
    {
        id: 2,
        title: "Pixel UI Kit",
        description: "Complete pixel art UI elements",
        price: "$9.99",
        category: "UI Kits",
        preview: "https://picsum.photos/300/180?random=2"
    },
    {
        id: 3,
        title: "Fantasy Characters",
        description: "8 fantasy RPG character sprites",
        price: "$14.99",
        category: "2D Sprites",
        preview: "https://picsum.photos/300/180?random=3"
    }
];

function loadSampleAssets() {
    const assetGrid = document.querySelector('.asset-grid');
    if (!assetGrid) return;
    
    // Get all assets from localStorage or use sample
    const allAssets = JSON.parse(localStorage.getItem('allAssets')) || sampleAssets;
    
    assetGrid.innerHTML = allAssets.map(asset => `
        <div class="asset-card">
            <div class="asset-image" style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); height: 180px; display: flex; align-items: center; justify-content: center; color: white; font-size: 2rem;">
                <i class="fas fa-file-archive"></i>
            </div>
            <div class="asset-info">
                <h3>${asset.title}</h3>
                <p>${asset.description || 'No description'}</p>
                <div class="asset-meta">
                    <span class="asset-category">${asset.category}</span>
                    <span class="asset-price">${asset.price}</span>
                </div>
                <div style="display: flex; gap: 0.5rem; margin-top: 0.5rem;">
                    <button class="btn" onclick="viewAsset('${asset.id}')">View</button>
                    <button class="btn" onclick="addToCart('${asset.id}')" style="background: #10b981;">Add to Cart</button>
                </div>
            </div>
        </div>
    `).join('');
}

function addToCart(assetId) {
    const allAssets = JSON.parse(localStorage.getItem('allAssets')) || sampleAssets;
    const asset = allAssets.find(a => a.id == assetId);
    
    if (!asset) {
        console.error('Asset not found:', assetId);
        return;
    }
    
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    
    // Check if already in cart
    if (!cart.find(item => item.id == assetId)) {
        cart.push(asset);
        localStorage.setItem('cart', JSON.stringify(cart));
        alert(`${asset.title} added to cart!`);
        
        // Update cart count if exists
        updateCartCount();
    } else {
        alert('This item is already in your cart');
    }
}

function updateCartCount() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const cartCount = document.querySelector('.cart-count');
    if (cartCount) {
        cartCount.textContent = `(${cart.length})`;
    }
}

function viewAsset(id) {
    alert(`Viewing asset #${id}\nIn a real app, this would show the asset page with customization options.`);
}

// Customization Functions
function setupColorPickers() {
    const colorOptions = document.querySelectorAll('.color-option');
    colorOptions.forEach(option => {
        option.addEventListener('click', function() {
            // Remove active class from all options
            colorOptions.forEach(opt => opt.classList.remove('active'));
            // Add active class to clicked option
            this.classList.add('active');
            
            // Apply color to preview (if on upload page)
            if (document.querySelector('.page-preview')) {
                const color = this.style.backgroundColor;
                document.querySelector('.page-preview').style.backgroundColor = color;
            }
        });
    });
}

function setupFontSelectors() {
    const fontSelect = document.getElementById('font-select');
    if (fontSelect) {
        fontSelect.addEventListener('change', function() {
            const selectedFont = this.value;
            if (document.querySelector('.page-preview')) {
                document.querySelector('.page-preview').style.fontFamily = selectedFont;
            }
        });
    }
}

// File Upload Preview
function previewImage(event) {
    const preview = document.getElementById('image-preview');
    const file = event.target.files[0];
    
    if (file) {
        const reader = new FileReader();
        reader.onload = function(e) {
            preview.innerHTML = `<img src="${e.target.result}" alt="Preview" style="max-width:100%; border-radius:8px;">`;
        }
        reader.readAsDataURL(file);
    }
}

// Save Page Customization
function saveCustomization() {
    const color = document.querySelector('.color-option.active')?.style.backgroundColor;
    const font = document.getElementById('font-select')?.value;
    
    const customization = {
        primaryColor: color || '#3b82f6',
        fontFamily: font || 'Inter'
    };
    
    localStorage.setItem('pageCustomization', JSON.stringify(customization));
    alert('Customization saved! This would apply to your asset page.');
}

// Upload Asset Function
function uploadAsset() {
    const title = document.getElementById('asset-title')?.value;
    const price = document.getElementById('asset-price')?.value;
    const description = document.getElementById('asset-desc')?.value;
    
    if (!title || !price) {
        alert('Please fill in all required fields');
        return;
    }
    
    // Get existing assets
    const assets = JSON.parse(localStorage.getItem('myAssets')) || [];
    
    // Create new asset
    const newAsset = {
        id: 'asset_' + Date.now(),
        title: title,
        description: description,
        price: '$' + parseFloat(price).toFixed(2),
        category: 'Uncategorized',
        downloads: 0,
        date: new Date().toISOString()
    };
    
    // Save customization
    const color = document.querySelector('.color-option.active')?.style.backgroundColor || '#3b82f6';
    const font = document.getElementById('font-select')?.value || "'Inter', sans-serif";
    
    localStorage.setItem(`pageCustomization_${newAsset.id}`, JSON.stringify({
        primaryColor: color,
        fontFamily: font
    }));
    
    // Add to assets
    assets.push(newAsset);
    localStorage.setItem('myAssets', JSON.stringify(assets));
    
    // Update homepage assets
    updateHomepageAssets(newAsset);
    
    alert(`Asset "${title}" uploaded successfully!\nPrice: $${price}\n\nYour asset is now in the marketplace!`);
    
    // Redirect to profile
    window.location.href = 'profile.html';
}

function updateHomepageAssets(newAsset) {
    // Add to sample assets for display on homepage
    const sampleAssets = JSON.parse(localStorage.getItem('allAssets')) || [
        {
            id: 1,
            title: "Jump Sound Pack",
            description: "10 high-quality jump sounds for platformers",
            price: "$4.99",
            category: "Sound Effects"
        },
        {
            id: 2,
            title: "Pixel UI Kit",
            description: "Complete pixel art UI elements",
            price: "$9.99",
            category: "UI Kits"
        }
    ];
    
    sampleAssets.push({
        id: newAsset.id,
        title: newAsset.title,
        description: newAsset.description,
        price: newAsset.price,
        category: newAsset.category
    });
    
    localStorage.setItem('allAssets', JSON.stringify(sampleAssets));
}

// Profile Functions (Keep these as before)
function loadProfile() {
    const userData = JSON.parse(localStorage.getItem('userData')) || {
        name: 'Your Name',
        email: 'youremail@example.com'
    };
    
    const assets = JSON.parse(localStorage.getItem('myAssets')) || [];
    
    // Update profile info
    document.getElementById('username').textContent = userData.name;
    document.getElementById('user-email').textContent = userData.email;
    
    // Update stats
    document.getElementById('total-assets').textContent = assets.length;
    
    const totalSales = assets.reduce((sum, asset) => {
        const price = parseFloat(asset.price.replace('$', '')) || 0;
        const sales = asset.downloads || 0;
        return sum + (price * sales);
    }, 0);
    
    document.getElementById('total-sales').textContent = `$${totalSales.toFixed(2)}`;
    
    const totalDownloads = assets.reduce((sum, asset) => sum + (asset.downloads || 0), 0);
    document.getElementById('total-downloads').textContent = totalDownloads;
    
    // Load my assets
    const assetList = document.getElementById('my-assets-list');
    if (assetList) {
        if (assets.length === 0) {
            assetList.innerHTML = '<p class="empty-state">No assets uploaded yet. <a href="upload.html">Upload your first asset!</a></p>';
        } else {
            assetList.innerHTML = assets.map(asset => `
                <div class="asset-item">
                    <div>
                        <h4>${asset.title}</h4>
                        <p>${asset.price} • ${asset.downloads || 0} downloads</p>
                    </div>
                    <div class="asset-actions">
                        <button class="btn" onclick="editAsset('${asset.id}')">
                            <i class="fas fa-edit"></i>
                        </button>
                        <button class="btn" onclick="deleteAsset('${asset.id}')" style="background: #ef4444;">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </div>
            `).join('');
        }
    }
}

function editProfile() {
    const userData = JSON.parse(localStorage.getItem('userData')) || {
        name: 'Your Name',
        email: 'youremail@example.com'
    };
    
    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.innerHTML = `
        <div class="modal-content">
            <span class="close-modal" onclick="this.parentElement.parentElement.remove()">&times;</span>
            <h2>Edit Profile</h2>
            <div class="form-group">
                <label>Display Name</label>
                <input type="text" id="edit-name" value="${userData.name}">
            </div>
            <div class="form-group">
                <label>Email</label>
                <input type="email" id="edit-email" value="${userData.email}">
            </div>
            <div class="form-group">
                <label>Bio</label>
                <textarea id="edit-bio" rows="3">${userData.bio || ''}</textarea>
            </div>
            <div class="form-row">
                <div class="form-group">
                    <label>Location</label>
                    <input type="text" id="edit-location" value="${userData.location || 'Nigeria'}">
                </div>
                <div class="form-group">
                    <label>Website</label>
                    <input type="url" id="edit-website" value="${userData.website || ''}">
                </div>
            </div>
            <button class="btn btn-success" onclick="saveProfile()">
                <i class="fas fa-save"></i> Save Changes
            </button>
        </div>
    `;
    
    document.body.appendChild(modal);
    modal.style.display = 'flex';
    
    // Close modal when clicking outside
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            modal.remove();
        }
    });
}

function saveProfile() {
    const userData = {
        name: document.getElementById('edit-name').value,
        email: document.getElementById('edit-email').value,
        bio: document.getElementById('edit-bio').value,
        location: document.getElementById('edit-location').value,
        website: document.getElementById('edit-website').value
    };
    
    localStorage.setItem('userData', JSON.stringify(userData));
    alert('Profile updated successfully!');
    
    // Close modal and reload
    document.querySelector('.modal').remove();
    loadProfile();
}

function savePaymentSettings() {
    const paymentMethods = [];
    document.querySelectorAll('.payment-options input:checked').forEach(input => {
        paymentMethods.push(input.parentElement.textContent.trim());
    });
    
    localStorage.setItem('paymentMethods', JSON.stringify(paymentMethods));
    alert('Payment settings saved!');
}

function editAsset(assetId) {
    alert(`Editing asset ${assetId} - This would open an edit form in a real app`);
}

function deleteAsset(assetId) {
    if (confirm('Are you sure you want to delete this asset?')) {
        let assets = JSON.parse(localStorage.getItem('myAssets')) || [];
        assets = assets.filter(asset => asset.id !== assetId);
        localStorage.setItem('myAssets', JSON.stringify(assets));
        
        // Update homepage assets too
        let allAssets = JSON.parse(localStorage.getItem('allAssets')) || [];
        allAssets = allAssets.filter(asset => asset.id !== assetId);
        localStorage.setItem('allAssets', JSON.stringify(allAssets));
        
        loadProfile();
        alert('Asset deleted successfully');
    }
}
// Search and Filter Functions
function searchAssets() {
    const searchTerm = document.getElementById('search-input')?.value.toLowerCase();
    if (!searchTerm) {
        loadSampleAssets();
        return;
    }
    
    const allAssets = JSON.parse(localStorage.getItem('allAssets')) || sampleAssets;
    const filtered = allAssets.filter(asset => 
        asset.title.toLowerCase().includes(searchTerm) ||
        asset.description.toLowerCase().includes(searchTerm) ||
        asset.category.toLowerCase().includes(searchTerm)
    );
    
    displayAssets(filtered);
}

function filterAssets(category) {
    // Update active filter button
    document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
    
    const allAssets = JSON.parse(localStorage.getItem('allAssets')) || sampleAssets;
    let filtered = allAssets;
    
    if (category !== 'all') {
        const categoryMap = {
            'sound': 'Sound Effects',
            '2d': '2D Sprites',
            '3d': '3D Models',
            'ui': 'UI Kits'
        };
        
        filtered = allAssets.filter(asset => 
            asset.category === categoryMap[category]
        );
    }
    
    displayAssets(filtered);
}

function sortAssets() {
    const sortBy = document.getElementById('sort-select').value;
    const allAssets = JSON.parse(localStorage.getItem('allAssets')) || sampleAssets;
    
    let sorted = [...allAssets];
    
    switch(sortBy) {
        case 'newest':
            sorted.sort((a, b) => new Date(b.date || 0) - new Date(a.date || 0));
            break;
        case 'popular':
            sorted.sort((a, b) => (b.downloads || 0) - (a.downloads || 0));
            break;
        case 'price-low':
            sorted.sort((a, b) => {
                const priceA = parseFloat(a.price.replace('$', '')) || 0;
                const priceB = parseFloat(b.price.replace('$', '')) || 0;
                return priceA - priceB;
            });
            break;
        case 'price-high':
            sorted.sort((a, b) => {
                const priceA = parseFloat(a.price.replace('$', '')) || 0;
                const priceB = parseFloat(b.price.replace('$', '')) || 0;
                return priceB - priceA;
            });
            break;
    }
    
    displayAssets(sorted);
}

function displayAssets(assets) {
    const assetGrid = document.querySelector('.asset-grid');
    if (!assetGrid) return;
    
    if (assets.length === 0) {
        assetGrid.innerHTML = '<div class="no-results"><i class="fas fa-search"></i><p>No assets found. Try a different search.</p></div>';
        return;
    }
    
    assetGrid.innerHTML = assets.map(asset => `
        <div class="asset-card">
            <div class="asset-image" style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); height: 180px; display: flex; align-items: center; justify-content: center; color: white; font-size: 2rem;">
                <i class="${getAssetIcon(asset.category)}"></i>
            </div>
            <div class="asset-info">
                <h3>${asset.title}</h3>
                <p>${asset.description || 'No description'}</p>
                <div class="asset-meta">
                    <span class="asset-category">${asset.category}</span>
                    <span class="asset-price">${asset.price}</span>
                </div>
                <div class="asset-stats">
                    <span><i class="fas fa-download"></i> ${asset.downloads || 0}</span>
                    <span><i class="fas fa-calendar"></i> ${formatDate(asset.date)}</span>
                </div>
                <div style="display: flex; gap: 0.5rem; margin-top: 0.5rem;">
                    <button class="btn" onclick="viewAsset('${asset.id}')">View</button>
                    <button class="btn" onclick="addToCart('${asset.id}')" style="background: #10b981;">Add to Cart</button>
                </div>
            </div>
        </div>
    `).join('');
}

function getAssetIcon(category) {
    const icons = {
        'Sound Effects': 'fas fa-volume-up',
        '2D Sprites': 'fas fa-image',
        '3D Models': 'fas fa-cube',
        'UI Kits': 'fas fa-palette',
        'Uncategorized': 'fas fa-file-archive'
    };
    return icons[category] || 'fas fa-file-archive';
}

function formatDate(dateString) {
    if (!dateString) return 'Recently';
    const date = new Date(dateString);
    const now = new Date();
    const diffDays = Math.floor((now - date) / (1000 * 60 * 60 * 24));
    
    if (diffDays === 0) return 'Today';
    if (diffDays === 1) return 'Yesterday';
    if (diffDays < 7) return `${diffDays} days ago`;
    if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`;
    return date.toLocaleDateString();
}