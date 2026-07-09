import { auth, login, register, onAuthChanged } from "./auth.js";
import {
    updateProfile,
} from "https://www.gstatic.com/firebasejs/12.15.0/firebase-auth.js";

// ==================================
// Guard: Nếu đã đăng nhập → chuyển sang dashboard
onAuthChanged((user) => {
    if (user) {
        window.location.href = "../index.html";
    }
});

// ==================================
// Hàm hiển thị Toast
function showNotification(message, type = 'success') {
    const toastElement = document.getElementById('actionToast');
    const actionToast = new window.bootstrap.Toast(toastElement, { delay: 3000 });
    document.getElementById('toastMessage').innerText = message;
    toastElement.classList.remove('bg-success', 'bg-danger', 'bg-warning');
    if (type === 'success') toastElement.classList.add('bg-success');
    else if (type === 'error') toastElement.classList.add('bg-danger');
    else if (type === 'warning') toastElement.classList.add('bg-warning');
    actionToast.show();
}

// ==================================
// Xử lý form Đăng ký
document.getElementById('registerForm').addEventListener('submit', async (event) => {
    event.preventDefault();

    const name = document.getElementById('regName').value.trim();
    const email = document.getElementById('regEmail').value.trim();
    const password = document.getElementById('regPassword').value;
    const confirmPass = document.getElementById('regConfirmPassword').value;

    if (name === "") return showNotification("Tên không được để trống", "error");
    if (email === "") return showNotification("Email không được để trống", "error");
    if (password.length < 6) return showNotification("Mật khẩu phải có ít nhất 6 ký tự", "error");
    if (password !== confirmPass) return showNotification('Mật khẩu xác nhận không khớp!', 'error');

    try {
        const userCredential = await register(email, password);
        // Cập nhật displayName
        await updateProfile(userCredential.user, { displayName: name });
        showNotification(`Tạo tài khoản thành công! Vui lòng đăng nhập.`, 'success');
        setTimeout(() => {
            const loginTab = new window.bootstrap.Tab(document.getElementById('login-tab'));
            loginTab.show();
            document.getElementById('registerForm').reset();
        }, 1500);
    } catch (error) {
        console.error(error);
        showNotification("Tạo tài khoản thất bại: " + error.message, 'error');
    }
});

// ==================================
// Xử lý form Đăng nhập
document.getElementById('loginForm').addEventListener('submit', async (event) => {
    event.preventDefault();

    const email = document.getElementById('loginEmail').value.trim();
    const password = document.getElementById('loginPassword').value;

    try {
        await login(email, password);
        // onAuthChanged sẽ tự redirect sau khi đăng nhập thành công → index.html
    } catch (error) {
        console.error(error);
        showNotification(`Đăng nhập thất bại: email hoặc mật khẩu không đúng`, 'error');
    }
});
