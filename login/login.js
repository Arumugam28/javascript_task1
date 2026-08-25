const MOCK_CREDENTIALS = {
  email: 'arumugam@gmail.com',
  password: 'Password123'
};

function renderLoginPage() {
  const app = document.getElementById('app');

  
  app.innerHTML = `
    <main class="card-container">
      <h2>Sign In</h2>
      <div id="formAlert" class="error-msg form-alert" role="alert"></div>
      <form id="loginForm" novalidate>
        <div class="form-group">
          <label for="email">Email Address</label>
          <input type="email" id="email" name="email" placeholder="you@example.com" autocomplete="email" />
          <span class="error-msg" id="emailError" role="alert"></span>
        </div>

        <div class="form-group">
          <label for="password">Password</label>
          <div class="password-field">
            <input type="password" id="password" name="password" placeholder="••••••••" autocomplete="current-password" />
            <button type="button" id="togglePassword" aria-label="Show password">Show</button>
          </div>
          <span class="error-msg" id="passwordError" role="alert"></span>
        </div>

        <button type="submit" class="submit-btn">Login</button>
      </form>
    </main>
  `;

  const form = document.getElementById('loginForm');
  const emailInput = document.getElementById('email');
  const passwordInput = document.getElementById('password');
  const togglePasswordBtn = document.getElementById('togglePassword');
  const emailError = document.getElementById('emailError');
  const passwordError = document.getElementById('passwordError');
  const formAlert = document.getElementById('formAlert');

  emailInput.addEventListener('input', () => {
    formAlert.textContent = '';
    validateEmail(emailInput, emailError);
  });
  
  passwordInput.addEventListener('input', () => {
    formAlert.textContent = '';
    validatePassword(passwordInput, passwordError);
  });

  togglePasswordBtn.addEventListener('click', () => {
    const isPassword = passwordInput.type === 'password';
    passwordInput.type = isPassword ? 'text' : 'password';
    togglePasswordBtn.textContent = isPassword ? 'Hide' : 'Show';
    togglePasswordBtn.setAttribute('aria-label', isPassword ? 'Hide password' : 'Show password');
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const isEmailValid = validateEmail(emailInput, emailError);
    const isPasswordValid = validatePassword(passwordInput, passwordError);

    if (!isEmailValid || !isPasswordValid) return;

    const enteredEmail = emailInput.value.trim();
    const enteredPassword = passwordInput.value;

    if (enteredEmail !== MOCK_CREDENTIALS.email || enteredPassword !== MOCK_CREDENTIALS.password) {
      formAlert.textContent = 'Invalid email or password.';
      emailInput.classList.add('input-invalid');
      passwordInput.classList.add('input-invalid');
      return;
    }

    sessionStorage.setItem('currentUser', enteredEmail);
    renderHomePage(enteredEmail);
  });
}

(function initApp() {
  const savedUser = sessionStorage.getItem('currentUser');
  if (savedUser) {
    renderHomePage(savedUser);
  } else {
    renderLoginPage();
  }
})();