import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = '@grocery_items';

export const getItems = async () => {
    try {
        const jsonValue = await AsyncStorage.getItem(STORAGE_KEY);
        return jsonValue != null ? JSON.parse(jsonValue) : [];
    } catch (e) {
        console.error("Failed to fetch items from storage", e);
        return [];
    }
};

export const addItem = async (item) => {
    try {
        const currentItems = await getItems();
        const updatedItems = [...currentItems, item];
        await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updatedItems));
    } catch (e) {
        console.error("Failed to save item to storage", e);
    }
};

export const removeItem = async (itemName) => {
    try {
        const currentItems = await getItems();
        const updatedItems = currentItems.filter(item => item.name !== itemName);
        await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updatedItems));
    } catch (e) {
        console.error("Failed to remove item from storage", e);
    }
};