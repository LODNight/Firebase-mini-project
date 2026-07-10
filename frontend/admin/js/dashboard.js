import { logout, onAuthChanged } from "./auth.js";
import { renderUsers } from "./user.js";

// ==================================
// Auth Guard: Nếu chưa đăng nhập → về trang login
onAuthChanged((user) => {
    if (!user) {
        window.location.href = "pages/login.html";
    } else {
        // Hiển thị email user trên topbar
        const userDisplay = document.getElementById('topbar-user-email');
        if (userDisplay) {
            userDisplay.innerText = user.displayName || user.email;
        }
    }
});

// ==================================
// UI: Toggle Sidebar
const sidebarCollapse = document.getElementById('sidebarCollapse');
const sidebar = document.getElementById('sidebar');
const content = document.getElementById('content');
const overlay = document.querySelector('.overlay');

function toggleSidebar() {
    sidebar.classList.toggle('active');
    content.classList.toggle('active');
    if (window.innerWidth <= 768) {
        overlay.classList.toggle('active');
    }
}

sidebarCollapse.addEventListener('click', toggleSidebar);
overlay.addEventListener('click', toggleSidebar);

// ==================================
// UI: Navigation Tabs
const navItems = document.querySelectorAll('#sidebar .components li[data-target]');
const sections = document.querySelectorAll('.admin-section');

navItems.forEach(item => {
    item.addEventListener('click', function (e) {
        e.preventDefault();
        navItems.forEach(nav => nav.classList.remove('active'));
        this.classList.add('active');
        sections.forEach(sec => sec.classList.remove('active'));
        const targetId = this.getAttribute('data-target');
        document.getElementById(targetId).classList.add('active');
        if (window.innerWidth <= 768) toggleSidebar();
    });
});

// ==================================
// Toast & Confirm Modal
let toastInstance;
let confirmModalInstance;
let confirmCallback = null;

document.addEventListener('DOMContentLoaded', () => {
    const toastElement = document.getElementById('successToast');
    toastInstance = new bootstrap.Toast(toastElement, { delay: 3000 });

    confirmModalInstance = new bootstrap.Modal(document.getElementById('confirmDeleteModal'));

    document.getElementById('confirmDeleteBtn').addEventListener('click', () => {
        if (confirmCallback) confirmCallback();
        confirmModalInstance.hide();
    });

    // Khởi tạo dữ liệu bảng
    renderUsers();    // Lấy dữ liệu từ Firebase Firestore
    renderProducts(); // Vẫn dùng mock data (chưa có Firestore)
    updateDashboardStats();
});

window.showMessage = function(message, type = 'success') {
    // Lazy-init toast nếu chưa sẵn sàng
    if (!toastInstance) {
        const el = document.getElementById('successToast');
        if (el) toastInstance = new bootstrap.Toast(el, { delay: 3000 });
    }
    const body = document.getElementById('toastMessageBody');
    const toast = document.getElementById('successToast');
    const icon = type === 'error' ? 'fa-times-circle' : type === 'warning' ? 'fa-exclamation-circle' : 'fa-check-circle';
    const bgClass = type === 'error' ? 'bg-danger' : type === 'warning' ? 'bg-warning text-dark' : 'bg-success';
    toast.className = `toast align-items-center text-white ${bgClass} border-0 shadow`;
    body.innerHTML = `<i class="fas ${icon} me-2"></i> ${message}`;
    toastInstance.show();
};

window.showConfirm = function(message, callback) {
    document.getElementById('confirmDeleteBody').innerText = message;
    confirmCallback = callback;
    confirmModalInstance.show();
};

// ==================================
// Dashboard Stats
function updateDashboardStats() {
    // stat-users được cập nhật bởi user.js sau khi tải từ Firestore
    document.getElementById('stat-products').innerText = products.length;
}

// ==================================
// Đăng xuất
document.querySelectorAll('.logout-btn').forEach(btn => {
    btn.addEventListener('click', async (e) => {
        e.preventDefault();
        try {
            await logout();
            // onAuthChanged sẽ tự redirect về login
        } catch (error) {
            console.error("Đăng xuất thất bại:", error);
        }
    });
});
