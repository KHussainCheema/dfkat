export const isValidAddressLine = (value) => {
  // Minimum 5 characters, allows letters, numbers, spaces, commas, apostrophes, dashes
  const regex = /^[a-zA-Z0-9\s,'-]{5,}$/;
  return regex.test(value.trim());
};

export const isValidCityOrState = (value) => {
  // Only letters and spaces, at least 2 characters
  const regex = /^[a-zA-Z\s]{2,}$/;
  return regex.test(value.trim());
};
