import React, { useState } from 'react';
import { View, TextInput, Button, StyleSheet } from 'react-native';

const ItemForm = ({ onAddItem }) => {
    const [itemName, setItemName] = useState('');
    const [expiryDate, setExpiryDate] = useState('');

    const handleSubmit = () => {
        if (itemName && expiryDate) {
            onAddItem({ name: itemName, expiryDate });
            setItemName('');
            setExpiryDate('');
        }
    };

    return (
        <View style={styles.container}>
            <TextInput
                style={styles.input}
                placeholder="Item Name"
                value={itemName}
                onChangeText={setItemName}
            />
            <TextInput
                style={styles.input}
                placeholder="Expiry Date (YYYY-MM-DD)"
                value={expiryDate}
                onChangeText={setExpiryDate}
            />
            <Button title="Add Item" onPress={handleSubmit} />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        padding: 20,
    },
    input: {
        height: 40,
        borderColor: 'gray',
        borderWidth: 1,
        marginBottom: 10,
        paddingHorizontal: 10,
    },
});

export default ItemForm;