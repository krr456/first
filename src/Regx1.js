export function isValidMobile(mobile) {
  const regex1 = /^[6-9]\d{9}$/;
  return regex1.test(mobile);
}

export function isValidEmail(email) {
  const regex1 = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex1.test(email);
}
