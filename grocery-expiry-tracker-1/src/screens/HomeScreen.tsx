import React, { useEffect, useState } from 'react';
import { View, Text, Button, FlatList } from 'react-native';
import { getItems } from '../services/storage';
import ItemList from '../components/ItemList';

const HomeScreen = ({ navigation }) => {
  const [items, setItems] = useState([]);

  useEffect(() => {
    const fetchItems = async () => {
      const storedItems = await getItems();
      setItems(storedItems);
    };

    fetchItems();
  }, []);

  return (
    <View>
      <Text>Grocery Expiry Tracker</Text>
      <ItemList items={items} />
      <Button title="Add Item" onPress={() => navigation.navigate('AddItem')} />
    </View>
  );
};

export default HomeScreen;