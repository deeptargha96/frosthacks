// Login/Signup + Role toggle for EzLancing
(function(){
  // Ensure theme button works on this page
  if (typeof initTheme === 'function') {
    initTheme();
    const themeBtn = document.getElementById('themeToggle');
    if (themeBtn) themeBtn.addEventListener('click', () => {
      const isDark = document.body.classList.contains('dark');
      if (typeof setTheme === 'function') setTheme(isDark ? 'light' : 'dark');
    });
  }

  // If the page is opened from file:// fallback to localhost server for API
  const API_BASE = (location.protocol === 'file:') ? 'http://localhost:3000' : '';

  const toast = (msg) => {
    if (typeof showToast === 'function') return showToast(msg);
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    setTimeout(()=> el.classList.remove('show'), 3000);
  };

  let currentRole = 'client';
  let mode = 'login'; // or 'signup'

  const roleClient = document.getElementById('roleClient');
  const roleFreelancer = document.getElementById('roleFreelancer');
  const toggleModeBtn = document.getElementById('toggleModeBtn');
  const submitBtn = document.getElementById('submitBtn');
  const nameGroup = document.getElementById('nameGroup');
  const form = document.getElementById('authForm');

  function updateModeUI(){
    if (mode === 'signup') {
      submitBtn.textContent = 'Create account';
      toggleModeBtn.textContent = 'Have an account? Login';
      document.getElementById('authHelp').textContent = 'Already have an account? Switch to login.';
      nameGroup.style.display = '';
    } else {
      submitBtn.textContent = 'Login';
      toggleModeBtn.textContent = 'Create account';
      document.getElementById('authHelp').textContent = 'New here? Click "Create account" to sign up.';
      nameGroup.style.display = 'none';
    }
  }

  roleClient.addEventListener('click', () => {
    currentRole = 'client';
    roleClient.classList.add('active');
    roleFreelancer.classList.remove('active');
  });
  roleFreelancer.addEventListener('click', () => {
    currentRole = 'freelancer';
    roleFreelancer.classList.add('active');
    roleClient.classList.remove('active');
  });

  toggleModeBtn.addEventListener('click', () => {
    mode = mode === 'login' ? 'signup' : 'login';
    updateModeUI();
  });

  updateModeUI();

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;
    const name = document.getElementById('name').value.trim();

    try {
      if (mode === 'signup') {
        const res = await fetch(`${API_BASE}/api/auth/register`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name, email, password, role: currentRole })
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok) throw new Error(data.message || 'Sign up failed');
        toast('Account created. You can now log in.');
        mode = 'login';
        updateModeUI();
        return;
      }
      // login
      const res = await fetch(`${API_BASE}/api/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password, role: currentRole })
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.message || 'Login failed');
      localStorage.setItem('auth', JSON.stringify(data));
      toast('Logged in successfully');
      // small delay to see toast
      setTimeout(() => { window.location.href = 'index.html'; }, 500);
    } catch (err) {
      toast(err.message || 'Something went wrong');
    }
  });
})();
