const form = document.getElementById("Signup");
const submitBtn = form.querySelector("button");

const firstName = document.getElementById("firstName");
const lastName = document.getElementById("lastName");
const email = document.getElementById("email");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("ConfirmationPassword");

const firstNameError = document.getElementById("firstNameError");
const lastNameError = document.getElementById("lastNameError");
const emailError = document.getElementById("emailError");
const passwordError = document.getElementById("passwordError");
const confirmationError = document.getElementById("confirmationError");

// loading jarayoni
function showLoading(button) {
  button.innerHTML = "Loading...";
  button.disabled = true;
}
function hideLoading(button, originalText) {
  button.innerHTML = originalText;
  button.disabled = false;
}

// xato yoki togri habarlar.
function showSuccessMessage(message) {
  const alertDiv = document.createElement("div");
  alertDiv.className = "alert success";
  alertDiv.textContent = message;
  form.prepend(alertDiv);

  setTimeout(() => alertDiv.remove(), 4000);
}

function showErrorMessage(message) {
  const alertDiv = document.createElement("div");
  alertDiv.className = "alert error";
  alertDiv.textContent = message;
  form.prepend(alertDiv);

  setTimeout(() => alertDiv.remove(), 4000);
}

// async function

async function signupAPI(userData) {
  try {
    showLoading(submitBtn);

    await new Promise(resolve => setTimeout(resolve, 1500));


    const data = { success: true };

    if (data.success) {
      showSuccessMessage("Muvaffaqiyatli ro'yxatdan o'tdingiz!");
      form.reset();

    } else {

      showErrorMessage("Xatolik yuz berdi");
    }
  } catch (error) {

    showErrorMessage("Server bilan bog'lanishda xatolik");

  } finally {
    hideLoading(submitBtn, "Yuborish");
  }
}
 

form.addEventListener("submit", function (event) {
  event.preventDefault();
  clearErrors();

  let hasError = false;

  if (!/^[A-Za-zА-Яа-я]+$/.test(firstName.value.trim())) {
    firstNameError.textContent = "Ismda faqat harflar bo'lishi kerak!";
    firstName.classList.add("error");
    hasError = true;
  }
  if (!/^[A-Za-zА-Яа-я]+$/.test(lastName.value.trim())) {
    lastNameError.textContent = "Familiyada faqat harflar bo'lishi kerak!";
    lastName.classList.add("error");
    hasError = true;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) {
    emailError.textContent = "Email noto'g'ri formatda!";
    email.classList.add("error");
    hasError = true;
  }
  if (password.value.length < 6) {
    passwordError.textContent = "Parol kamida 6 ta belgidan iborat bo'lishi kerak!";
    password.classList.add("error");
    hasError = true;
  }
  if (password.value !== confirmPassword.value) {
    confirmationError.textContent = "Parollar bir xil emas!";
    confirmPassword.classList.add("error");
    hasError = true;
  }

  if (!hasError) {
    const userData = {
      firstName: firstName.value.trim(),
      lastName: lastName.value.trim(),
      email: email.value.trim(),
      password: password.value
    };
    signupAPI(userData);
  }
});

function clearErrors() {
  const inputs = [firstName, lastName, email, password, confirmPassword];
  const errors = [firstNameError, lastNameError, emailError, passwordError, confirmationError];

  inputs.forEach((input) => input.classList.remove("error"));
  errors.forEach((err) => (err.textContent = ""));
}
