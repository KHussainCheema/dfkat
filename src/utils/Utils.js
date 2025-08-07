import ImagesPaths from "../constants/ImagesPaths";
import { Screens } from "../constants/Screens";
import { Stacks } from "../constants/Stacks";
import { Keys } from "../keys/Keys";
import NavigationService from "../wrappers/NavigationService";
import { clearData, getData } from "./AsyncStorageUtils2";
import { isValidAddressLine, isValidCityOrState } from "./ValidationHelper";

export const validatePassword = (password) => {
  if (password.length < 8 || password.length > 30) {
    return "Password must be 8-30 characters long.";
  }
  if (!/[A-Z]/.test(password)) {
    return "Password must contain at least one uppercase letter.";
  }
  if (!/[a-z]/.test(password)) {
    return "Password must contain at least one lowercase letter.";
  }
  if (!/[0-9]/.test(password)) {
    return "Password must contain at least one number.";
  }
  if (!/[!@#$%^&*(),.?":{}|<>]/.test(password)) {
    return "Password must contain at least one special character.";
  }
  return "";
};

export const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email) return "Email required.";
  if (!emailRegex.test(email)) return "Enter a valid email address.";
  return "";
};

export const validatePasswords = (password) => {
  if (!password) return "Password required.";
  if (password.length < 8 || password.length > 30) {
    return "Password must be 8-30 characters.";
  }
  if (!/[A-Z]/.test(password)) return "Include at least one uppercase letter.";
  if (!/[a-z]/.test(password)) return "Include at least one lowercase letter.";
  if (!/[0-9]/.test(password)) return "Include at least one number.";
  if (!/[!@#$%^&*(),.?\":{}|<>]/.test(password)) {
    return "Include at least one special character.";
  }
  return "";
};

export const validateFields = (fields) => {
  let errors = {};

  Object.keys(fields).forEach((key) => {
    const value = fields[key];

    switch (key) {
      case "email":
        if (!value) {
          errors[key] = "Email required.";
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
          errors[key] = "Enter a valid email address.";
        }
        break;

      case "password":
      case "confirmPassword":
      case "createPassword":
        if (!value) {
          errors[key] = "Password required.";
        } else if (value.length < 8 || value.length > 30) {
          errors[key] = "Password must be 8-30 characters.";
        } else if (!/[A-Z]/.test(value)) {
          errors[key] = "Include at least one uppercase letter.";
        } else if (!/[a-z]/.test(value)) {
          errors[key] = "Include at least one lowercase letter.";
        } else if (!/[0-9]/.test(value)) {
          errors[key] = "Include at least one number.";
        } else if (!/[!@#$%^&*(),.?\":{}|<>]/.test(value)) {
          errors[key] = "Include at least one special character.";
        }
        break;

      case "cardHolderName":
        if (!value.trim()) {
          errors[key] = "Cardholder name is required.";
        }
        break;

      case "address1":
        if (!value.trim()) {
          errors[key] = "Address Line 1 is required.";
        } else if (!isValidAddressLine(value)) {
          errors[key] =
            "Enter a valid address. (e.g. Minimum 5 characters, allows letters, numbers, spaces, commas, apostrophes, dashes)";
        }
        break;

      case "address2":
        if (!value.trim()) {
          errors[key] = "Address Line 2 is required.";
        } else if (!isValidAddressLine(value)) {
          errors[key] =
            "Enter a valid address. (e.g. Minimum 5 characters, allows letters, numbers, spaces, commas, apostrophes, dashes)";
        }
        break;

      case "city":
        if (!value.trim()) {
          errors[key] = "City is required.";
        } else if (!isValidCityOrState(value)) {
          errors[key] =
            "Enter a valid city name. (e.g. Only letters and spaces, at least 2 characters)";
        }
        break;

      case "state":
        if (!value.trim()) {
          errors[key] = "State is required.";
        } else if (!isValidCityOrState(value)) {
          errors[key] =
            "Enter a valid state name. (e.g. Only letters and spaces, at least 2 characters)";
        }
        break;

      default:
        if (!value) {
          errors[key] = `${key} is required.`;
        }
        break;
    }
  });

  return errors;
};

export const maskEmail = (email) => {
  const [username, domain] = email.split("@");

  if (username.length <= 2) {
    // If the username has only 2 characters or less, fully mask it
    return `**@${domain}`;
  }

  const visibleStart = username.slice(0, 2); // First two characters
  const visibleEnd = username.slice(-2); // Last two characters
  const maskedUsername = `${visibleStart}***${visibleEnd}`; // Mask the middle part

  return `${maskedUsername}@${domain}`;
};

export const getLoggedIn = async () => {
  try {
    const value = await getData(Keys.isLoggedIn);
    return value === "true";
  } catch (error) {
    console.error("Error fetching login status:", error);
    return false;
  }
};

export const logoutUser = async () => {
  try {
    await clearData();

    NavigationService.resetToSome(Stacks.AuthStack, {
      screen: Screens.LOGIN,
    });
  } catch (error) {
    console.error("Logout failed:", error);
  }
};

export const getCardIcon = (type) => {
  switch (type) {
    case "visa":
      return ImagesPaths.icVisa;
    case "mastercard":
    case "mastercard-prepaid":
    case "mastercard-debit":
      return ImagesPaths.icMastercard;
    case "american-express":
      return ImagesPaths.icAmex;
    case "discover":
      return ImagesPaths.icDicsover;
    case "diners-club":
    case "diners-club-us":
      return ImagesPaths.icDinnerClub;
    case "jcb":
      return ImagesPaths.icJcb;
    case "unionpay":
      return ImagesPaths.icUnionpay;
    default:
      return null; // fallback icon optional
  }
};

export const formatCardNumber = (value) => {
  return value
    .replace(/\D/g, "") // Remove non-numeric
    .replace(/(.{4})/g, "$1 ") // Add space every 4 digits
    .trim(); // Remove trailing space
};

export const maskCardNumber = (cardNumber = "") => {
  const last4 = cardNumber.slice(-4);
  return `**** **** **** ${last4}`;
};

export const showOnlyLastFourDigits = (suffix = "") => {
  return `**** **** **** ${suffix}`;
};

export const capitalizeFirstLetter = (str) => {
  if (!str) return "";
  return str
    .toLowerCase()
    .split("_")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
};

export const formatText = (str, mode = "capitalize") => {
  if (!str) return "";

  const normalizedStr = str.toString().trim();

  switch (mode) {
    case "capitalize": // Capitalize first letter of each word (snake_case aware)
      return normalizedStr
        .toLowerCase()
        .split(/[\s_]+/) // splits by space or underscore
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
        .join(" ");

    case "uppercase": // ALL CAPS
      return normalizedStr.toUpperCase();

    case "lowercase": // all lowercase
      return normalizedStr.toLowerCase();

    default:
      return normalizedStr;
  }
};
