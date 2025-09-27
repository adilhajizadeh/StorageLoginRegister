const USERNAME_RE = /^[A-Za-z0-9_-]{3,20}$/;
const password = document.getElementById("reg-password").value;
const passwordConfirm = document.getElementById("reg-password-confirm").value;

const err = validateRegisterData({
  username,
  email,
  password,
  passwordConfirm,
});
if (err) {
  registerMessage.textContent = err;
  return;
}

registerUser({ username, email, password });
registerMessage.style.color = "green";
registerMessage.textContent =
  "Uğurla qeydiyyat tamamlandı. İndi daxil ola bilərsiniz.";
registerForm.reset();
setTimeout(() => {
  registerMessage.style.color = "";
  switchTab("login");
}, 1000);

loginForm.addEventListener("submit", (evt) => {
  evt.preventDefault();
  const identifier = document.getElementById("login-identifier").value.trim();
  const password = document.getElementById("login-password").value;

  const err = validateLoginData({ identifier, password });
  if (err) {
    loginMessage.textContent = err;
    return;
  }

  const user = findUserByIdentifier(identifier);
  if (!user) {
    loginMessage.textContent = "Belə istifadəçi tapılmadı.";
    return;
  }
  if (user.password !== password) {
    loginMessage.textContent = "Şifrə səhvdir.";
    return;
  }

  // success
  setSession(user.username);
  loginMessage.textContent = "";
  showDashboard(user);
});

logoutBtn.addEventListener("click", () => {
  clearSession();
  hideDashboard();
  // optional: give feedback
  loginMessage.textContent = "Çıxış edildi.";
});

// --- On load: restore session if any ---
(function init() {
  const session = getSession();
  if (session) {
    const user = findUserByIdentifier(session);
    if (user) {
      showDashboard(user);
      return;
    }
    // if session invalid, clear
    clearSession();
  }
  switchTab("login");
})();
