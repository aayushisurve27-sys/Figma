const loginForm = document.getElementById("login-form");
if (loginForm) {
  loginForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = document.getElementById("login-email").value.trim();
    alert(`Welcome! Logged in as ${email}`);
  });
}

const forgotForm = document.getElementById("forgot-form");
if (forgotForm) {
  forgotForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = document.getElementById("reset-email").value.trim();
    const phone = document.getElementById("reset-phone").value.trim();
    const destination = email || phone || "happy@outlook.com";
    localStorage.setItem("verificationTarget", destination);
    window.location.href = "verify.html";
  });
}

const targetEl = document.getElementById("target-destination");
if (targetEl) {
  const saved = localStorage.getItem("verificationTarget");
  if (saved) targetEl.textContent = saved;
}

const otpBoxes = Array.from(document.querySelectorAll(".otp-box"));
otpBoxes.forEach((box, idx) => {
  box.addEventListener("input", () => {
    box.value = box.value.replace(/\D/g, "").slice(0, 1);
    if (box.value && idx < otpBoxes.length - 1) {
      otpBoxes[idx + 1].focus();
    }
  });
  box.addEventListener("keydown", (e) => {
    if (e.key === "Backspace" && !box.value && idx > 0) {
      otpBoxes[idx - 1].focus();
    }
  });
});

const verifyForm = document.getElementById("verify-form");
if (verifyForm) {
  verifyForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const code = otpBoxes.map((b) => b.value).join("");
    alert(`Code ${code} verified!`);
  });
}

const resendBtn = document.getElementById("resend-btn");
if (resendBtn) {
  resendBtn.addEventListener("click", () => {
    const dest = targetEl ? targetEl.textContent : "your account";
    alert(`Sent a fresh code to ${dest}`);
  });
}
