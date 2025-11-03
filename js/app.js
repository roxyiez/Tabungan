// ============ DARK MODE TOGGLE ============
// Load saved theme
const savedTheme = localStorage.getItem('theme') || 'light';
if (savedTheme === 'dark') {
    document.body.classList.add('dark-mode');
}

// Theme toggle functionality
const themeToggle = document.getElementById('themeToggle');
if (themeToggle) {
    // Update icon based on current theme
    updateThemeIcon();
    
    themeToggle.addEventListener('click', function() {
        document.body.classList.toggle('dark-mode');
        
        // Save preference
        const isDark = document.body.classList.contains('dark-mode');
        localStorage.setItem('theme', isDark ? 'dark' : 'light');
        
        // Update icon
        updateThemeIcon();
        
        // Add animation
        this.style.animation = 'none';
        setTimeout(() => {
            this.style.animation = 'spin 0.5s ease';
        }, 10);
    });
}

function updateThemeIcon() {
    const themeIcon = document.querySelector('.theme-icon');
    if (themeIcon) {
        const isDark = document.body.classList.contains('dark-mode');
        themeIcon.textContent = isDark ? '☀️' : '🌙';
    }
}

// Data Storage
let wishlistItems = JSON.parse(localStorage.getItem('wishlistItems')) || [];
let savingsHistory = JSON.parse(localStorage.getItem('savingsHistory')) || [];
let totalSavings = parseFloat(localStorage.getItem('totalSavings')) || 0;

// Format currency
function formatCurrency(amount) {
    return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        minimumFractionDigits: 0
    }).format(amount);
}

// Format date
function formatDate(date) {
    return new Date(date).toLocaleDateString('id-ID', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
}

// ============ WISHLIST PAGE ============
if (document.getElementById('wishlistForm')) {
    // Load existing images from folder
    loadImageOptions();
    
    // Display motivation quote
    displayMotivationQuote();
    
    // Handle wishlist form submission
    document.getElementById('wishlistForm').addEventListener('submit', async function(e) {
        e.preventDefault();
        
        const itemName = document.getElementById('itemName').value;
        const itemPrice = parseFloat(document.getElementById('itemPrice').value);
        const imageFile = document.getElementById('itemImage').files[0];
        const existingImage = document.getElementById('existingImage').value;
        
        let imageUrl = '../image/default.jpg';
        
        // Handle image upload or selection
        if (imageFile) {
            imageUrl = await readFileAsDataURL(imageFile);
        } else if (existingImage) {
            imageUrl = existingImage;
        }
        
        const newItem = {
            id: Date.now(),
            name: itemName,
            targetPrice: itemPrice,
            currentSavings: 0,
            image: imageUrl,
            createdAt: new Date().toISOString()
        };
        
        wishlistItems.push(newItem);
        saveWishlistData();
        displayWishlistItems();
        displayMotivationQuote();
        
        // Reset form
        this.reset();
        alert('Item berhasil ditambahkan ke wishlist!');
    });
    
    // Display wishlist items on page load
    displayWishlistItems();
}

// Load image options from folder
function loadImageOptions() {
    const select = document.getElementById('existingImage');
    if (!select) return;
    
    // Common image filenames that might be in the image folder
    const commonImages = [
        'laptop.jpg', 'laptop.png',
        'phone.jpg', 'phone.png', 'smartphone.jpg',
        'camera.jpg', 'camera.png',
        'watch.jpg', 'watch.png',
        'bag.jpg', 'bag.png', 'tas.jpg',
        'shoes.jpg', 'shoes.png', 'sepatu.jpg',
        'bike.jpg', 'bike.png', 'sepeda.jpg',
        'tv.jpg', 'tv.png',
        'headphone.jpg', 'headphone.png',
        'console.jpg', 'console.png', 'ps5.jpg', 'xbox.jpg'
    ];
    
    commonImages.forEach(img => {
        const option = document.createElement('option');
        option.value = `../image/${img}`;
        option.textContent = img;
        select.appendChild(option);
    });
}

// Read file as data URL
function readFileAsDataURL(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = (e) => resolve(e.target.result);
        reader.onerror = reject;
        reader.readAsDataURL(file);
    });
}

// Display motivation quote
function displayMotivationQuote() {
    const motivationSection = document.getElementById('motivationSection');
    if (!motivationSection) return;
    
    if (wishlistItems.length === 0) {
        motivationSection.style.display = 'none';
        return;
    }
    
    motivationSection.style.display = 'block';
    
    // Get random item from wishlist
    const randomItem = wishlistItems[Math.floor(Math.random() * wishlistItems.length)];
    const progress = (randomItem.currentSavings / randomItem.targetPrice) * 100;
    
    // Motivation templates
    const motivationTemplates = [
        `💪 Semangat! ${randomItem.name} impianmu sudah ${progress.toFixed(0)}% terkumpul!`,
        `🌟 Setiap rupiah membawamu lebih dekat dengan ${randomItem.name}!`,
        `🚀 Jangan menyerah! ${randomItem.name} menunggumu!`,
        `✨ Konsisten menabung hari ini, nikmati ${randomItem.name} besok!`,
        `🎯 Target ${formatCurrency(randomItem.targetPrice)} untuk ${randomItem.name} pasti tercapai!`,
        `💎 ${randomItem.name} akan terasa lebih berharga karena hasil tabunganmu sendiri!`,
        `🔥 Kamu sudah mengumpulkan ${formatCurrency(randomItem.currentSavings)} untuk ${randomItem.name}. Lanjutkan!`,
        `⭐ Impian memiliki ${randomItem.name} bukan hanya mimpi, tapi rencana yang sedang berjalan!`,
        `🎊 Bayangkan saat kamu akhirnya bisa membeli ${randomItem.name} dengan uang tabunganmu!`,
        `💰 Nabung hari ini = ${randomItem.name} di tanganmu nanti!`,
        `🌈 Setiap tabungan adalah langkah kecil menuju ${randomItem.name} impianmu!`,
        `🏆 Kamu hebat! Sudah ${progress.toFixed(0)}% menuju ${randomItem.name}!`,
        `🎁 ${randomItem.name} adalah hadiah terbaik untuk dirimu sendiri. Keep going!`,
        `💫 Jangan biarkan ${randomItem.name} hanya jadi wishlist. Wujudkan sekarang!`,
        `🌸 Tabungan kecil hari ini, ${randomItem.name} besar besok!`
    ];
    
    // Select random motivation
    const randomMotivation = motivationTemplates[Math.floor(Math.random() * motivationTemplates.length)];
    
    motivationSection.innerHTML = `
        <div class="motivation-card">
            <p class="motivation-text">${randomMotivation}</p>
            <button onclick="displayMotivationQuote()" class="btn-refresh" title="Motivasi lain">🔄</button>
        </div>
    `;
}

// Display wishlist items
function displayWishlistItems() {
    const container = document.getElementById('wishlistContainer');
    if (!container) return;
    
    if (wishlistItems.length === 0) {
        container.innerHTML = '<p class="empty-message">Belum ada item di wishlist. Tambahkan item pertama Anda!</p>';
        displayMotivationQuote();
        return;
    }
    
    container.innerHTML = wishlistItems.map(item => {
        const progress = (item.currentSavings / item.targetPrice) * 100;
        const remaining = item.targetPrice - item.currentSavings;
        
        return `
            <div class="wishlist-card">
                <div class="item-image">
                    <img src="${item.image}" alt="${item.name}" onerror="this.src='../image/default.jpg'">
                </div>
                <div class="item-details">
                    <h3>${item.name}</h3>
                    <p class="target-price">Target: ${formatCurrency(item.targetPrice)}</p>
                    <p class="current-savings">Terkumpul: ${formatCurrency(item.currentSavings)}</p>
                    <p class="remaining">Kurang: ${formatCurrency(remaining)}</p>
                    
                    <div class="progress-bar">
                        <div class="progress-fill" style="width: ${Math.min(progress, 100)}%"></div>
                    </div>
                    <p class="progress-text">${progress.toFixed(1)}%</p>
                    
                    <div class="item-actions">
                        <button onclick="addSavingsToItem(${item.id})" class="btn btn-small btn-success">➕ Tambah</button>
                        <button onclick="subtractSavingsFromItem(${item.id})" class="btn btn-small btn-warning">➖ Kurangi</button>
                        <button onclick="deleteWishlistItem(${item.id})" class="btn btn-small btn-danger">🗑️ Hapus</button>
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

// Add savings to specific wishlist item
function addSavingsToItem(itemId) {
    const amount = prompt('Masukkan jumlah tabungan yang ingin ditambahkan (Rp):');
    if (!amount || isNaN(amount) || parseFloat(amount) <= 0) {
        alert('Jumlah tidak valid!');
        return;
    }
    
    const item = wishlistItems.find(i => i.id === itemId);
    if (item) {
        item.currentSavings += parseFloat(amount);
        
        // Check if goal reached
        if (item.currentSavings >= item.targetPrice) {
            alert(`🎉 Selamat! Anda telah mencapai target untuk ${item.name}!`);
        }
        
        saveWishlistData();
        displayWishlistItems();
        displayMotivationQuote();
    }
}

// Subtract savings from specific wishlist item
function subtractSavingsFromItem(itemId) {
    const item = wishlistItems.find(i => i.id === itemId);
    if (!item) return;
    
    if (item.currentSavings <= 0) {
        alert('Tidak ada tabungan untuk dikurangi!');
        return;
    }
    
    const amount = prompt(`Masukkan jumlah yang ingin dikurangi (Rp):\nTabungan saat ini: ${formatCurrency(item.currentSavings)}`);
    if (!amount || isNaN(amount) || parseFloat(amount) <= 0) {
        alert('Jumlah tidak valid!');
        return;
    }
    
    const amountToSubtract = parseFloat(amount);
    
    if (amountToSubtract > item.currentSavings) {
        alert(`Jumlah pengurangan melebihi tabungan yang tersedia!\nTabungan tersedia: ${formatCurrency(item.currentSavings)}`);
        return;
    }
    
    item.currentSavings -= amountToSubtract;
    
    saveWishlistData();
    displayWishlistItems();
    displayMotivationQuote();
    alert(`Berhasil mengurangi ${formatCurrency(amountToSubtract)} dari ${item.name}`);
}

// Delete wishlist item
function deleteWishlistItem(itemId) {
    if (!confirm('Apakah Anda yakin ingin menghapus item ini?')) return;
    
    wishlistItems = wishlistItems.filter(i => i.id !== itemId);
    saveWishlistData();
    displayWishlistItems();
    displayMotivationQuote();
}

// Save wishlist data to localStorage
function saveWishlistData() {
    localStorage.setItem('wishlistItems', JSON.stringify(wishlistItems));
}

// ============ TABUNGAN BIASA PAGE ============
if (document.getElementById('savingsForm')) {
    // Display total savings
    updateTotalSavingsDisplay();
    
    // Update button text when transaction type changes
    const radioButtons = document.querySelectorAll('input[name="transactionType"]');
    const submitBtn = document.getElementById('submitBtn');
    
    radioButtons.forEach(radio => {
        radio.addEventListener('change', function() {
            if (this.value === 'add') {
                submitBtn.textContent = 'Tambah Tabungan';
                submitBtn.className = 'btn btn-primary';
            } else {
                submitBtn.textContent = 'Kurangi Tabungan';
                submitBtn.className = 'btn btn-danger';
            }
        });
    });
    
    // Handle savings form submission
    document.getElementById('savingsForm').addEventListener('submit', function(e) {
        e.preventDefault();
        
        const amount = parseFloat(document.getElementById('savingsAmount').value);
        const note = document.getElementById('savingsNote').value;
        const transactionType = document.querySelector('input[name="transactionType"]:checked').value;
        
        // Validate for subtraction
        if (transactionType === 'subtract') {
            if (amount > totalSavings) {
                alert('Jumlah pengurangan melebihi total tabungan!\nTotal tabungan: ' + formatCurrency(totalSavings));
                return;
            }
        }
        
        const isAddition = transactionType === 'add';
        const finalAmount = isAddition ? amount : -amount;
        const defaultNote = isAddition ? 'Tabungan' : 'Pengeluaran';
        
        const newSaving = {
            id: Date.now(),
            amount: finalAmount,
            note: note || defaultNote,
            date: new Date().toISOString(),
            type: transactionType
        };
        
        savingsHistory.unshift(newSaving);
        totalSavings += finalAmount;
        
        saveSavingsData();
        updateTotalSavingsDisplay();
        displaySavingsHistory();
        
        // Reset form
        this.reset();
        // Reset to default (add)
        document.querySelector('input[name="transactionType"][value="add"]').checked = true;
        submitBtn.textContent = 'Tambah Tabungan';
        submitBtn.className = 'btn btn-primary';
        
        const message = isAddition ? 'Tabungan berhasil ditambahkan!' : 'Tabungan berhasil dikurangi!';
        alert(message);
    });
    
    // Display savings history on page load
    displaySavingsHistory();
}

// Update total savings display
function updateTotalSavingsDisplay() {
    const totalElement = document.getElementById('totalSavings');
    if (totalElement) {
        totalElement.textContent = formatCurrency(totalSavings);
    }
}

// Display savings history
function displaySavingsHistory() {
    const container = document.getElementById('savingsHistoryContainer');
    if (!container) return;
    
    if (savingsHistory.length === 0) {
        container.innerHTML = '<p class="empty-message">Belum ada riwayat tabungan. Mulai menabung sekarang!</p>';
        return;
    }
    
    container.innerHTML = savingsHistory.map(saving => `
        <div class="history-item">
            <div class="history-info">
                <p class="history-note">${saving.note}</p>
                <p class="history-date">${formatDate(saving.date)}</p>
            </div>
            <div class="history-amount">
                <p class="amount-text">${formatCurrency(saving.amount)}</p>
                <button onclick="deleteSaving(${saving.id})" class="btn-delete">✕</button>
            </div>
        </div>
    `).join('');
}

// Delete saving entry
function deleteSaving(savingId) {
    if (!confirm('Apakah Anda yakin ingin menghapus entri ini?')) return;
    
    const saving = savingsHistory.find(s => s.id === savingId);
    if (saving) {
        totalSavings -= saving.amount;
        savingsHistory = savingsHistory.filter(s => s.id !== savingId);
        
        saveSavingsData();
        updateTotalSavingsDisplay();
        displaySavingsHistory();
    }
}

// Save savings data to localStorage
function saveSavingsData() {
    localStorage.setItem('savingsHistory', JSON.stringify(savingsHistory));
    localStorage.setItem('totalSavings', totalSavings.toString());
}