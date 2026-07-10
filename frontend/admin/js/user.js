// --- User CRUD Operations (Firebase Firestore) ---
import { db } from "./firebase-config.js";
import {
    collection,
    getDocs,
    addDoc,
    doc,
    updateDoc,
    deleteDoc,
    serverTimestamp,
} from "https://www.gstatic.com/firebasejs/12.15.0/firebase-firestore.js";

const USERS_COLLECTION = "users";

// ==================================
// Render bảng người dùng từ Firestore
export async function renderUsers() {
    const tbody = document.getElementById('userTableBody');
    tbody.innerHTML = `
        <tr>
            <td colspan="7" class="text-center py-4">
                <div class="spinner-border spinner-border-sm text-primary me-2" role="status"></div>
                Đang tải dữ liệu...
            </td>
        </tr>`;

    try {
        const snapshot = await getDocs(collection(db, USERS_COLLECTION));
        tbody.innerHTML = '';

        if (snapshot.empty) {
            tbody.innerHTML = `
                <tr>
                    <td colspan="7" class="text-center text-muted py-4">
                        <i class="fas fa-users-slash me-2"></i>Chưa có người dùng nào.
                    </td>
                </tr>`;
            updateDashboardStats(0);
            return;
        }

        const colors = ['0d6efd', '198754', 'dc3545', 'ffc107', '0dcaf0', '6f42c1'];
        let index = 0;

        snapshot.forEach(docSnap => {
            const user = { id: docSnap.id, ...docSnap.data() };
            const statusBadge = user.status === 'Active'
                ? '<span class="badge bg-success">Hoạt động</span>'
                : '<span class="badge bg-secondary">Ngừng hoạt động</span>';
            const roleBadge = user.role === 'Admin'
                ? 'bg-danger'
                : (user.role === 'Editor' ? 'bg-info text-dark' : 'bg-primary');

            const bgColor = colors[index % colors.length];
            const name = user.name || user.email || 'N/A';
            const initials = name.substring(0, 2).toUpperCase();
            index++;

            tbody.innerHTML += `
                <tr>
                    <td><small class="text-muted">${user.id.substring(0, 8)}…</small></td>
                    <td><img src="https://placehold.co/40x40/${bgColor}/ffffff?text=${initials}" class="rounded-circle" alt="Avatar"></td>
                    <td class="fw-bold">${user.name || '—'}</td>
                    <td>${user.email || '—'}</td>
                    <td><span class="badge ${roleBadge}">${user.role || 'User'}</span></td>
                    <td>${statusBadge}</td>
                    <td>
                        <button class="btn btn-sm btn-outline-primary btn-action me-1" onclick="editUser('${user.id}')" title="Sửa"><i class="fas fa-edit"></i></button>
                        <button class="btn btn-sm btn-outline-danger btn-action" onclick="deleteUser('${user.id}')" title="Xóa"><i class="fas fa-trash"></i></button>
                    </td>
                </tr>`;
        });

        updateDashboardStats(snapshot.size);
    } catch (error) {
        console.error("Lỗi tải danh sách người dùng:", error);
        tbody.innerHTML = `
            <tr>
                <td colspan="7" class="text-center text-danger py-4">
                    <i class="fas fa-exclamation-triangle me-2"></i>Lỗi tải dữ liệu: ${error.message}
                </td>
            </tr>`;
    }
}

// ==================================
// Cập nhật stat card trên dashboard
function updateDashboardStats(count) {
    const el = document.getElementById('stat-users');
    if (el) el.innerText = count !== undefined ? count : '…';
}

// ==================================
// Mở modal thêm mới
window.openUserModal = function () {
    document.getElementById('userModalLabel').innerText = 'Thêm Người Dùng';
    document.getElementById('userForm').reset();
    document.getElementById('userId').value = '';
};

// ==================================
// Mở modal chỉnh sửa
window.editUser = async function (id) {
    try {
        const snapshot = await getDocs(collection(db, USERS_COLLECTION));
        let userData = null;
        snapshot.forEach(d => { if (d.id === id) userData = { id: d.id, ...d.data() }; });

        if (userData) {
            document.getElementById('userModalLabel').innerText = 'Chỉnh sửa Người Dùng';
            document.getElementById('userId').value = userData.id;
            document.getElementById('userName').value = userData.name || '';
            document.getElementById('userEmail').value = userData.email || '';
            document.getElementById('userRole').value = userData.role || 'User';
            document.getElementById('userStatus').value = userData.status || 'Active';

            const userModal = new bootstrap.Modal(document.getElementById('userModal'));
            userModal.show();
        }
    } catch (error) {
        console.error("Lỗi tải thông tin người dùng:", error);
        showMessage('Không thể tải thông tin người dùng!', 'error');
    }
};

// ==================================
// Lưu (thêm mới hoặc cập nhật) người dùng
window.saveUser = async function () {
    const id = document.getElementById('userId').value;
    const name = document.getElementById('userName').value.trim();
    const email = document.getElementById('userEmail').value.trim();
    const role = document.getElementById('userRole').value;
    const status = document.getElementById('userStatus').value;

    if (!name || !email) {
        showMessage("Vui lòng điền đầy đủ thông tin bắt buộc.", 'warning');
        return;
    }

    const saveBtn = document.querySelector('#userModal .btn-primary');
    if (saveBtn) { saveBtn.disabled = true; saveBtn.innerHTML = '<span class="spinner-border spinner-border-sm me-1"></span>Đang lưu…'; }

    try {
        if (id) {
            // Cập nhật
            await updateDoc(doc(db, USERS_COLLECTION, id), { name, email, role, status, updatedAt: serverTimestamp() });
            showMessage('Cập nhật người dùng thành công!');
        } else {
            // Thêm mới
            await addDoc(collection(db, USERS_COLLECTION), { name, email, role, status, createdAt: serverTimestamp() });
            showMessage('Thêm người dùng mới thành công!');
        }

        bootstrap.Modal.getInstance(document.getElementById('userModal'))?.hide();
        await renderUsers();
    } catch (error) {
        console.error("Lỗi lưu người dùng:", error);
        showMessage(`Lỗi: ${error.message}`, 'error');
    } finally {
        if (saveBtn) { saveBtn.disabled = false; saveBtn.innerHTML = 'Lưu thay đổi'; }
    }
};

// ==================================
// Xóa người dùng
window.deleteUser = function (id) {
    showConfirm(`Bạn có chắc chắn muốn xóa người dùng này không?`, async () => {
        try {
            await deleteDoc(doc(db, USERS_COLLECTION, id));
            await renderUsers();
            showMessage('Đã xóa người dùng thành công!');
        } catch (error) {
            console.error("Lỗi xóa người dùng:", error);
            showMessage(`Lỗi xóa: ${error.message}`, 'error');
        }
    });
};
