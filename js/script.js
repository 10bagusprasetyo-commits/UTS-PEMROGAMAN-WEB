// ===================================
// DATA GLOBAL UNTUK DASHBOARD DAN PRODUK
// ===================================

// Data Dummy Dashboard
const summary = {
    totalProducts: 120, 
    totalSales: 85, 
    totalRevenue: 12500000 
};

// Data Produk (Dibuat 'let' agar bisa dimanipulasi/dihapus)
let products = [
    { id: 1, name: "Kopi Gayo", price: 25000, stock: 50 },
    { id: 2, name: "Teh Hitam", price: 18000, stock: 30 },
    { id: 3, name: "Coklat Aceh", price: 30000, stock: 20}
];
let nextId = 4; // ID awal untuk produk baru

// ===================================
// 1. LOGIKA HALAMAN LOGIN (index.html)
// ===================================

if (document.getElementById('loginForm')) {
    document.getElementById('loginForm').addEventListener('submit', function(event) {
        event.preventDefault();

        const email = document.getElementById('email').value.trim();
        const password = document.getElementById('password').value.trim();
        const errorMessage = document.getElementById('errorMessage');
        
        errorMessage.style.display = 'none';

        // Validasi Input Kosong
        if (email === "" || password === "") {
            errorMessage.textContent = "Email dan Password tidak boleh kosong.";
            errorMessage.style.display = 'block';
            return;
        }

        // VALIDASI BARU: Memastikan Password (NIM) adalah angka (numerik)
        // Menggunakan regex /^\d+$/ untuk memastikan input HANYA angka, tanpa spasi, dll.
        if (!/^\d+$/.test(password)) {
            errorMessage.textContent = "Password harus berupa NIM (hanya angka).";
            errorMessage.style.display = 'block';
            return;
        }

        // Logika login BERHASIL jika email terisi dan password/nim berupa angka
        alert("Login berhasil! Selamat datang.");
        window.location.href = "dashboard.html"; 
    });
}

// ===================================
// 2. LOGIKA HALAMAN DASHBOARD (dashboard.html)
// ===================================

if (document.getElementById('totalProductsCard')) {
    
    function renderDashboardSummary() {
        // Formatting Rupiah
        const formattedRevenue = new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            minimumFractionDigits: 0
        }).format(summary.totalRevenue);

        document.querySelector('#totalProductsCard .data-value').textContent = summary.totalProducts;
        document.querySelector('#totalSalesCard .data-value').textContent = summary.totalSales;
        document.querySelector('#totalRevenueCard .data-value').textContent = formattedRevenue;

        // Event listener untuk tombol navigasi
        document.getElementById('viewProductsButton').addEventListener('click', function() {
            window.location.href = "products.html";
        });
    }

    renderDashboardSummary();
}

// ===================================
// 3. LOGIKA HALAMAN PRODUK (products.html)
// ===================================

if (document.getElementById('productTableBody')) {
    const tableBody = document.getElementById('productTableBody');
    const addProductButton = document.getElementById('addProductButton');

    function renderProducts() {
        tableBody.innerHTML = ''; 

        // Menggunakan forEach untuk iterasi data
        products.forEach((product, index) => {
            const row = tableBody.insertRow();
            row.dataset.productId = product.id; // Data ID untuk mempermudah penghapusan DOM
            
            row.insertCell().textContent = index + 1;
            row.insertCell().textContent = product.name;
            // Format Harga
            row.insertCell().textContent = new Intl.NumberFormat('id-ID').format(product.price);
            row.insertCell().textContent = product.stock;

            const actionCell = row.insertCell();
            
            // Tombol Edit (Simulasi Alert)
            const editBtn = document.createElement('button');
            editBtn.textContent = 'Edit';
            editBtn.className = 'edit-btn';
            editBtn.addEventListener('click', () => {
                alert(`Edit produk ${product.name}`); 
            });

            // Tombol Delete
            const deleteBtn = document.createElement('button');
            deleteBtn.textContent = 'Delete';
            deleteBtn.className = 'delete-btn';
            deleteBtn.addEventListener('click', () => {
                handleDeleteProduct(product.id, product.name);
            });

            actionCell.appendChild(editBtn);
            actionCell.appendChild(deleteBtn);
        });
    }
    
    // Fungsi untuk menghapus produk dari Array dan DOM
    function handleDeleteProduct(id, name) {
        if (confirm(`Yakin hapus produk ${name}?`)) {
            // 1. Hapus dari Array (membuat array baru tanpa ID yang dihapus)
            products = products.filter(p => p.id !== id);
            
            // 2. Render ulang untuk update tabel dan nomor urut
            renderProducts(); 
        }
    }

    // Fungsi untuk menambah produk baru (menggunakan prompt)
    function handleAddProduct() {
        const name = prompt("Masukkan Nama Produk:");
        if (!name || name.trim() === "") return; 

        const priceStr = prompt("Masukkan Harga Produk (angka):");
        const stockStr = prompt("Masukkan Stok Produk (angka):");

        const price = parseInt(priceStr);
        const stock = parseInt(stockStr);

        if (isNaN(price) || isNaN(stock) || price <= 0 || stock < 0) {
            alert("Harga dan Stok harus berupa angka positif yang valid.");
            return;
        }

        const newProduct = {
            id: nextId++,
            name: name.trim(),
            price: price,
            stock: stock
        };

        products.push(newProduct);
        renderProducts(); // Render ulang tabel
        alert(`Produk "${name.trim()}" berhasil ditambahkan!`);
    }

    addProductButton.addEventListener('click', handleAddProduct);
    renderProducts();
}