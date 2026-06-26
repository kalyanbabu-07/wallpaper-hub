const USERS_KEY = 'wallpaper-users';

const getUsers = () => JSON.parse(localStorage.getItem(USERS_KEY) || '[]');
const saveUsers = u => localStorage.setItem(USERS_KEY, JSON.stringify(u));
const showMessage = (e, t, c) => {
  e.textContent = t;
  e.className = `message show ${c}`;
};

document.addEventListener('DOMContentLoaded', () => {
  const l = document.getElementById('loginForm');
  const r = document.getElementById('registerForm');
  const m = document.getElementById('message');

  if (l) {
    l.addEventListener('submit', e => {
      e.preventDefault();
      const t = new FormData(l);
      const a = t.get('email').toString().trim().toLowerCase();
      const s = t.get('password').toString().trim();
      const o = getUsers().find(u => u.email === a && u.password === s);
      
      if (o) {
        localStorage.setItem('wallpaper-logged-in', 'true');
        alert('Login successful!');
        window.location.href = 'home.html';
      } else {
        showMessage(m, 'Wrong email or password.', 'error');
      }
    });
  }

  if (r) {
    r.addEventListener('submit', e => {
      e.preventDefault();
      const t = new FormData(r);
      const a = t.get('name').toString().trim();
      const s = t.get('email').toString().trim().toLowerCase();
      const o = t.get('password').toString().trim();

      if (!a || !s || !o) {
        showMessage(m, 'Please fill all fields.', 'error');
        return;
      }

      const i = getUsers();
      if (i.some(u => u.email === s)) {
        showMessage(m, 'This email already exists.', 'error');
        return;
      }

      i.push({ name: a, email: s, password: o });
      saveUsers(i);
      showMessage(m, 'Account created successfully! Redirecting to login...', 'success');
      setTimeout(() => {
        window.location.href = 'login.html';
      }, 1500);
    });
  }
});

const logout = () => {
  localStorage.removeItem('wallpaper-logged-in');
  window.location.href = 'index.html';
};


