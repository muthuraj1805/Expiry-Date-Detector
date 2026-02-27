import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  Platform,
  DatePickerAndroid,
  DatePickerIOS,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { saveItem } from '../services/storage';
import { scheduleExpiryNotification } from '../services/notification';

const AddItemScreen = () => {
  const [itemName, setItemName] = useState('');
  const [expiryDate, setExpiryDate] = useState('');
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(Platform.OS === 'ios');
  const [isLoading, setIsLoading] = useState(false);
  const navigation = useNavigation();

  /**
   * Format date to YYYY-MM-DD format
   */
  const formatDate = (date) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };

  /**
   * Validate date format (YYYY-MM-DD)
   */
  const isValidDateFormat = (dateString) => {
    const regex = /^\d{4}-\d{2}-\d{2}$/;
    if (!regex.test(dateString)) return false;

    const date = new Date(dateString);
    return date instanceof Date && !isNaN(date);
  };

  /**
   * Handle Android date picker
   */
  const handleAndroidDatePicker = async () => {
    try {
      const { action, year, month, day } = await DatePickerAndroid.open({
        date: selectedDate,
        minDate: new Date(),
      });

      if (action === DatePickerAndroid.dateSetAction) {
        const date = new Date(year, month, day);
        setSelectedDate(date);
        setExpiryDate(formatDate(date));
      }
    } catch (error) {
      console.error('DatePickerAndroid error:', error);
    }
  };

  /**
   * Handle date selection
   */
  const handleDatePress = () => {
    if (Platform.OS === 'android') {
      handleAndroidDatePicker();
    } else {
      setShowDatePicker(!showDatePicker);
    }
  };

  /**
   * Handle iOS date picker change
   */
  const handleDateChange = (date) => {
    setSelectedDate(date);
    setExpiryDate(formatDate(date));
  };

  /**
   * Validate and save item
   */
  const handleAddItem = async () => {
    // Validate item name
    if (!itemName.trim()) {
      Alert.alert('Validation Error', 'Please enter an item name');
      return;
    }

    // Validate expiry date
    if (!expiryDate.trim()) {
      Alert.alert('Validation Error', 'Please select an expiry date');
      return;
    }

    if (!isValidDateFormat(expiryDate)) {
      Alert.alert('Invalid Date', 'Please use format YYYY-MM-DD');
      return;
    }

    // Check if expiry date is in the future
    const expiryDateObj = new Date(expiryDate);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (expiryDateObj < today) {
      Alert.alert('Invalid Date', 'Expiry date must be in the future');
      return;
    }

    setIsLoading(true);

    try {
      // Generate unique ID
      const itemId = `${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

      // Create item object
      const item = {
        id: itemId,
        name: itemName.trim(),
        expiryDate: expiryDate,
      };

      // Save item to storage
      await saveItem(item);

      // Schedule notification
      await scheduleExpiryNotification(item.name, item.expiryDate);

      Alert.alert('Success', `${item.name} added successfully!`);

      // Navigate back to HomeScreen
      navigation.goBack();
    } catch (error) {
      console.error('Error adding item:', error);
      Alert.alert('Error', 'Failed to add item. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🛒 Add Grocery Item</Text>

      {/* Item Name Input */}
      <View style={styles.formGroup}>
        <Text style={styles.label}>Product Name</Text>
        <TextInput
          style={styles.input}
          placeholder="e.g., Milk, Bread, Eggs"
          placeholderTextColor="#999"
          value={itemName}
          onChangeText={setItemName}
          editable={!isLoading}
        />
      </View>

      {/* Expiry Date Input */}
      <View style={styles.formGroup}>
        <Text style={styles.label}>Expiry Date</Text>
        <TouchableOpacity
          style={styles.dateButton}
          onPress={handleDatePress}
          disabled={isLoading}
        >
          <Text style={styles.dateButtonText}>
            {expiryDate || 'Select Date (YYYY-MM-DD)'}
          </Text>
        </TouchableOpacity>

        {/* iOS Date Picker */}
        {Platform.OS === 'ios' && showDatePicker && (
          <View style={styles.datePickerContainer}>
            <DatePickerIOS
              date={selectedDate}
              onDateChange={handleDateChange}
              minimumDate={new Date()}
              mode="date"
            />
          </View>
        )}

        {/* Manual Date Entry */}
        <TextInput
          style={styles.inputHidden}
          placeholder="YYYY-MM-DD"
          placeholderTextColor="#999"
          value={expiryDate}
          onChangeText={setExpiryDate}
          editable={!isLoading}
        />
      </View>

      {/* Save Button */}
      <TouchableOpacity
        style={[styles.button, isLoading && styles.buttonDisabled]}
        onPress={handleAddItem}
        disabled={isLoading}
      >
        <Text style={styles.buttonText}>
          {isLoading ? 'Saving...' : 'Save Item'}
        </Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 30,
    color: '#333',
    textAlign: 'center',
  },
  formGroup: {
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
    color: '#333',
  },
  input: {
    height: 50,
    borderColor: '#ddd',
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 15,
    backgroundColor: '#fff',
    fontSize: 16,
    color: '#333',
  },
  inputHidden: {
    height: 0,
    opacity: 0,
  },
  dateButton: {
    height: 50,
    borderColor: '#4CAF50',
    borderWidth: 2,
    borderRadius: 8,
    paddingHorizontal: 15,
    backgroundColor: '#fff',
    justifyContent: 'center',
  },
  dateButtonText: {
    fontSize: 16,
    color: '#333',
  },
  datePickerContainer: {
    borderRadius: 8,
    backgroundColor: '#fff',
    marginVertical: 10,
    overflow: 'hidden',
  },
  button: {
    height: 50,
    backgroundColor: '#4CAF50',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 20,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  buttonDisabled: {
    backgroundColor: '#ccc',
    elevation: 0,
  },
  buttonText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#fff',
  },
});

export default AddItemScreen;
