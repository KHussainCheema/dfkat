import AsyncStorage from "@react-native-async-storage/async-storage";

export const storeData = async (key, value) => {
  try {
    await AsyncStorage.setItem(key, value);
    console.log("Data saved successfully");
  } catch (e) {
    console.error("Error saving data:", e);
  }
};
export const getData = async (key) => {
  try {
    const value = await AsyncStorage.getItem(key);
    if (value !== null) {
      console.log(`Data retrieved successfully  ${key}:`);
      return value;
    } else {
      console.log("No data found for key:", key);
      return null;
    }
  } catch (e) {
    console.error("Error retrieving data:", e);
    return null;
  }
};
export const updateData = async (key, newData) => {
  try {
    // Retrieve current data
    const existingData = await AsyncStorage.getItem(key);
    const currentData = existingData ? JSON.parse(existingData) : {};

    // Merge existing data with new data
    const updatedData = { ...currentData, ...newData };

    // Save the merged data back to AsyncStorage
    await AsyncStorage.setItem(key, JSON.stringify(updatedData));
    console.log(`Data successfully updated in AsyncStorage for key: ${key}`);
  } catch (error) {
    console.error("Error updating data in AsyncStorage:", error);
  }
};
export const removeData = async (key) => {
  try {
    await AsyncStorage.removeItem(key);
    console.log("Data removed successfully");
  } catch (e) {
    console.error("Error removing data:", e);
  }
};
export const clearData = async () => {
  try {
    await AsyncStorage.clear();
    console.log("All Data removed successfully");
  } catch (e) {
    console.error("Error removing data:", e);
  }
};
