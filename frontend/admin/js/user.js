// --- User CRUD Operations ---
const userModal = new bootstrap.Modal(document.getElementById('userModal'));
const userForm = document.getElementById('userForm');

function renderUsers() {
    const tbody = document.getElementById('userTableBody');
    tbody.innerHTML = '';
    users.forEach(user => {
        const statusBadge = user.status === 'Active' ? '<span class="badge bg-success">Hoạt động</span>' : '<span class="badge bg-secondary">Ngừng hoạt động</span>';
        const roleBadge = user.role === 'Admin' ? 'bg-danger' : (user.role === 'Editor' ? 'bg-info text-dark' : 'bg-primary');
        
        // Random color for placeholder avatar based on ID
        const colors = ['0d6efd', '198754', 'dc3545', 'ffc107', '0dcaf0'];
        const bgColor = colors[user.id % colors.length];
        const initials = user.name.substring(0, 2).toUpperCase();

        tbody.innerHTML += `
            <tr>
                <td>#${user.id}</td>
                <td><img src="https://placehold.co/40x40/${bgColor}/ffffff?text=${initials}" class="rounded-circle" alt="Avatar"></td>
                <td class="fw-bold">${user.name}</td>
                <td>${user.email}</td>
                <td><span class="badge ${roleBadge}">${user.role}</span></td>
                <td>${statusBadge}</td>
                <td>
                    <button class="btn btn-sm btn-outline-primary btn-action me-1" onclick="editUser(${user.id})" title="Sửa"><i class="fas fa-edit"></i></button>
                    <button class="btn btn-sm btn-outline-danger btn-action" onclick="deleteUser(${user.id})" title="Xóa"><i class="fas fa-trash"></i></button>
                </td>
            </tr>
        `;
    });
    updateDashboardStats();
}

function openUserModal() {
    document.getElementById('userModalLabel').innerText = 'Thêm Người Dùng';
    userForm.reset();
    document.getElementById('userId').value = '';
}

function editUser(id) {
    const user = users.find(u => u.id === id);
    if (user) {
        document.getElementById('userModalLabel').innerText = 'Chỉnh sửa Người Dùng';
        document.getElementById('userId').value = user.id;
        document.getElementById('userName').value = user.name;
        document.getElementById('userEmail').value = user.email;
        document.getElementById('userRole').value = user.role;
        document.getElementById('userStatus').value = user.status;
        userModal.show();
    }
}

function saveUser() {
    const id = document.getElementById('userId').value;
    const name = document.getElementById('userName').value;
    const email = document.getElementById('userEmail').value;
    const role = document.getElementById('userRole').value;
    const status = document.getElementById('userStatus').value;

    if(!name || !email) {
        showMessage("Vui lòng điền đầy đủ thông tin bắt buộc.");
        return;
    }

    if (id) {
        // Update
        const index = users.findIndex(u => u.id == id);
        if(index !== -1) {
            users[index] = { id: parseInt(id), name, email, role, status };
            showMessage('Cập nhật người dùng thành công!');
        }
    } else {
        // Add new
        const newId = users.length > 0 ? Math.max(...users.map(u => u.id)) + 1 : 1;
        users.push({ id: newId, name, email, role, status });
        showMessage('Thêm người dùng mới thành công!');
    }
    
    userModal.hide();
    renderUsers();
}

function deleteUser(id) {
    showConfirm(`Bạn có chắc chắn muốn xóa người dùng #${id} không?`, () => {
        users = users.filter(u => u.id !== id);
        renderUsers();
        showMessage('Đã xóa người dùng thành công!');
    });
}

