import AsyncStorage from "@react-native-async-storage/async-storage";

class AsyncStorageUtils {
  // Save a string value
  static async setStringValue(key, value) {
    try {
      await AsyncStorage.setItem(key, value);
    } catch (error) {
      console.error("Error setting string value:", error);
    }
  }

  // Get a string value
  static async getStringValue(key) {
    try {
      const value = await AsyncStorage.getItem(key);
      return value !== null ? value : null;
    } catch (error) {
      console.error("Error getting string value:", error);
    }
  }

  // Save a boolean value
  static async setBooleanValue(key, value) {
    try {
      await AsyncStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error("Error setting boolean value:", error);
    }
  }

  // Get a boolean value
  static async getBooleanValue(key) {
    try {
      const value = await AsyncStorage.getItem(key);
      return value !== null ? JSON.parse(value) : null;
    } catch (error) {
      console.error("Error getting boolean value:", error);
    }
  }

  // Save a number value
  static async setNumberValue(key, value) {
    try {
      await AsyncStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error("Error setting number value:", error);
    }
  }

  // Get a number value
  static async getNumberValue(key) {
    try {
      const value = await AsyncStorage.getItem(key);
      return value !== null ? JSON.parse(value) : null;
    } catch (error) {
      console.error("Error getting number value:", error);
    }
  }

  // Save a JSON object (e.g., a model class)
  static async setModel(key, value) {
    try {
      const jsonValue = JSON.stringify(value);
      await AsyncStorage.setItem(key, jsonValue);
    } catch (error) {
      console.error("Error setting model:", error);
    }
  }

  // Get a JSON object (e.g., a model class)
  static async getModel(key) {
    try {
      const jsonValue = await AsyncStorage.getItem(key);
      return jsonValue !== null ? JSON.parse(jsonValue) : null;
    } catch (error) {
      console.error("Error getting model:", error);
    }
  }

  // Remove a specific key
  static async removeKey(key) {
    try {
      await AsyncStorage.removeItem(key);
    } catch (error) {
      console.error("Error removing key:", error);
    }
  }

  // Clear all AsyncStorage keys
  static async clearAll() {
    try {
      await AsyncStorage.clear();
    } catch (error) {
      console.error("Error clearing all keys:", error);
    }
  }
}

export default AsyncStorageUtils;
