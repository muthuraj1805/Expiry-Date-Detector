import React from 'react';
import { FlatList, Text, View } from 'react-native';

interface GroceryItem {
  id: string;
  name: string;
  expiryDate: string;
}

interface ItemListProps {
  items: GroceryItem[];
}

const ItemList: React.FC<ItemListProps> = ({ items }) => {
  const renderItem = ({ item }: { item: GroceryItem }) => {
    const daysRemaining = Math.ceil(
      (new Date(item.expiryDate).getTime() - new Date().getTime()) / (1000 * 3600 * 24)
    );

    return (
      <View>
        <Text>{item.name}</Text>
        <Text>{daysRemaining} days remaining</Text>
      </View>
    );
  };

  return (
    <FlatList
      data={items}
      renderItem={renderItem}
      keyExtractor={(item) => item.id}
    />
  );
};

export default ItemList;