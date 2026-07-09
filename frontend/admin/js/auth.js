import { auth } from "./firebase-config.js";
import {
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    onAuthStateChanged,
    signOut,
} from "https://www.gstatic.com/firebasejs/12.15.0/firebase-auth.js";

// ==================================
// Export auth để các file khác dùng
export { auth };

// ==================================
// Đăng ký
export async function register(email, password) {
    return await createUserWithEmailAndPassword(auth, email, password);
}

// ==================================
// Đăng nhập
export async function login(email, password) {
    return await signInWithEmailAndPassword(auth, email, password);
}

// ==================================
// Đăng xuất
export async function logout() {
    return await signOut(auth);
}

// ==================================
// Lắng nghe trạng thái đăng nhập
// callback(user) sẽ được gọi ngay khi Firebase xác định được user
export function onAuthChanged(callback) {
    onAuthStateChanged(auth, callback);
}
