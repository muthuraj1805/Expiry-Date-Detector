import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = 'GROCERY_ITEMS';

export interface GroceryItem {
  id: string;
  name: string;
  expiryDate: string;
}

export const getItems = async (): Promise<GroceryItem[]> => {
  try {
    const jsonValue = await AsyncStorage.getItem(STORAGE_KEY);
    return jsonValue ? JSON.parse(jsonValue) : [];
  } catch (error) {
    console.error('Error getting items:', error);
    return [];
  }
};

export const saveItem = async (item: GroceryItem): Promise<void> => {
  try {
    const items = await getItems();
    await AsyncStorage.setItem(
      STORAGE_KEY,
      JSON.stringify([...items, item])
    );
  } catch (error) {
    console.error('Error saving item:', error);
    throw error;
  }
};

export const deleteItem = async (id: string): Promise<void> => {
  try {
    const items = await getItems();
    const filtered = items.filter(item => item.id !== id);
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
  } catch (error) {
    console.error('Error deleting item:', error);
    throw error;
  }
};