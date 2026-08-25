const EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
function setFieldState(inputElement, errorElement, errorMessage) {
  if (errorMessage) {
    inputElement.classList.add('input-invalid');
    inputElement.classList.remove('input-valid');
    errorElement.textContent = errorMessage;
    return false;
  }
  inputElement.classList.remove('input-invalid');
  inputElement.classList.add('input-valid');
  errorElement.textContent = '';
  return true;
}


function validateEmail(inputElement, errorElement) {
  const value = inputElement.value.trim();
  if (!value) {
    return setFieldState(inputElement, errorElement, 'Email is required.');
  }
  if (!EMAIL_REGEX.test(value)) {
    return setFieldState(inputElement, errorElement, 'Enter a valid email address.');
  }
  return setFieldState(inputElement, errorElement, '');
}

function validatePassword(inputElement, errorElement, minLength = 8) {
  const value = inputElement.value;
  if (!value) {
    return setFieldState(inputElement, errorElement, 'Password is required.');
  }
  if (value.length < minLength) {
    return setFieldState(inputElement, errorElement, `Password must be at least ${minLength} characters.`);
  }
  return setFieldState(inputElement, errorElement, '');
}