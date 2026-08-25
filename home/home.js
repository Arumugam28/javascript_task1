function renderHomePage(userEmail) {
  const app = document.getElementById('app');

  app.innerHTML = `
    <main class="card-container">
      <h2>Welcome Back!</h2>
      <p class="user-greeting">Logged in as: <strong id="userEmailDisplay"></strong></p>
      <button id="logoutBtn" class="submit-btn logout-btn">Log Out</button>
    </main>
  `;
  

  document.getElementById('userEmailDisplay').textContent = userEmail;

  document.getElementById('logoutBtn').addEventListener('click', () => {
    sessionStorage.removeItem('currentUser');
    renderLoginPage();
  });
}