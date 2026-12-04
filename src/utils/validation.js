const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// These mirror the server rules for instant feedback. The server remains authoritative.

export function validateLogin({ email, password }) {
  const errors = {};
  if (!email.trim()) errors.email = 'Email is required.';
  else if (!EMAIL_PATTERN.test(email.trim())) errors.email = 'Enter a valid email address.';
  if (!password) errors.password = 'Password is required.';
  return errors;
}

export function validateRegistration({ fullName, email, password, confirmPassword }) {
  const errors = {};
  const name = fullName.trim();
  if (name.length < 2 || name.length > 150) {
    errors.fullName = 'Full name must be between 2 and 150 characters.';
  }
  if (!EMAIL_PATTERN.test(email.trim())) errors.email = 'Enter a valid email address.';
  if (password.length < 8 || new TextEncoder().encode(password).length > 72) {
    errors.password = 'Password must be at least 8 characters and at most 72 bytes.';
  } else if (!/[A-Za-z]/.test(password) || !/\d/.test(password)) {
    errors.password = 'Password must include at least one letter and one number.';
  }
  if (!confirmPassword) errors.confirmPassword = 'Please confirm your password.';
  else if (confirmPassword !== password) errors.confirmPassword = 'Passwords do not match.';
  return errors;
}

export function validateTask({ title, description, dueDate }) {
  const errors = {};
  if (!title.trim()) errors.title = 'Task title is required.';
  else if (title.trim().length > 255) errors.title = 'Title cannot exceed 255 characters.';
  if (description.trim().length > 5000) {
    errors.description = 'Description cannot exceed 5000 characters.';
  }
  if (dueDate && dueDate < '1000-01-01') errors.dueDate = 'Enter a valid due date.';
  return errors;
}
