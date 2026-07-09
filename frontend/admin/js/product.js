// --- Product CRUD Operations ---
const productModal = new bootstrap.Modal(document.getElementById('productModal'));
const productForm = document.getElementById('productForm');

function renderProducts() {
    const tbody = document.getElementById('productTableBody');
    tbody.innerHTML = '';
    products.forEach(product => {
        let stockBadge = '';
        if (product.stock > 20) stockBadge = `<span class="badge bg-success">${product.stock}</span>`;
        else if (product.stock > 0) stockBadge = `<span class="badge bg-warning text-dark">${product.stock}</span>`;
        else stockBadge = `<span class="badge bg-danger">Hết hàng</span>`;
        
        // Generate initials for product image placeholder
        const initials = product.name.substring(0, 2).toUpperCase();

        tbody.innerHTML += `
            <tr>
                <td>#${product.id}</td>
                <td><img src="https://placehold.co/40x40/6c757d/ffffff?text=${initials}" class="rounded" alt="Product"></td>
                <td class="fw-bold">${product.name}</td>
                <td>${product.category}</td>
                <td class="text-primary fw-bold">$${parseFloat(product.price).toFixed(2)}</td>
                <td>${stockBadge}</td>
                <td>
                    <button class="btn btn-sm btn-outline-primary btn-action me-1" onclick="editProduct(${product.id})" title="Sửa"><i class="fas fa-edit"></i></button>
                    <button class="btn btn-sm btn-outline-danger btn-action" onclick="deleteProduct(${product.id})" title="Xóa"><i class="fas fa-trash"></i></button>
                </td>
            </tr>
        `;
    });
    updateDashboardStats();
}

function openProductModal() {
    document.getElementById('productModalLabel').innerText = 'Thêm Sản Phẩm';
    productForm.reset();
    document.getElementById('productId').value = '';
}

function editProduct(id) {
    const product = products.find(p => p.id === id);
    if (product) {
        document.getElementById('productModalLabel').innerText = 'Chỉnh sửa Sản Phẩm';
        document.getElementById('productId').value = product.id;
        document.getElementById('productName').value = product.name;
        document.getElementById('productCategory').value = product.category;
        document.getElementById('productPrice').value = product.price;
        document.getElementById('productStock').value = product.stock;
        productModal.show();
    }
}

function saveProduct() {
    const id = document.getElementById('productId').value;
    const name = document.getElementById('productName').value;
    const category = document.getElementById('productCategory').value;
    const price = parseFloat(document.getElementById('productPrice').value);
    const stock = parseInt(document.getElementById('productStock').value);

    if(!name || isNaN(price) || isNaN(stock)) {
        showMessage("Vui lòng điền đầy đủ và đúng định dạng thông tin.");
        return;
    }

    if (id) {
        // Update
        const index = products.findIndex(p => p.id == id);
        if(index !== -1) {
            products[index] = { id: parseInt(id), name, category, price, stock };
            showMessage('Cập nhật sản phẩm thành công!');
        }
    } else {
        // Add new
        const newId = products.length > 0 ? Math.max(...products.map(p => p.id)) + 1 : 101;
        products.push({ id: newId, name, category, price, stock });
        showMessage('Thêm sản phẩm mới thành công!');
    }
    
    productModal.hide();
    renderProducts();
}

function deleteProduct(id) {
    showConfirm(`Bạn có chắc chắn muốn xóa sản phẩm #${id} không?`, () => {
        products = products.filter(p => p.id !== id);
        renderProducts();
        showMessage('Đã xóa sản phẩm thành công!');
    });
}