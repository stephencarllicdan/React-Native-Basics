import React from 'react';
import { View, Text, FlatList, StyleSheet, Button, Alert } from 'react-native';

export default function OrdersScreen() {
  
  const myData = [
    { id: '1', name: 'Loose Fit White Shirt' },
    { id: '2', name: 'Heavy Cotton Black Tee' },
    { id: '3', name: 'Urban Streetwear Hoodie' },
  ];

  return (
    <View style={styles.mainContainer}>
      <Text style={styles.titleText}>My Orders</Text>
      
     
      <FlatList
        data={myData}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <View style={styles.itemRow}>
            <Text style={{ fontSize: 16 }}>{item.name}</Text>
          </View>
        )}
      />

      <View style={{ marginTop: 20 }}>
        <Button 
          title="Confirm Order" 
          color="black" 
          onPress={() => Alert.alert("Order Status", "Order Confirmed!")} 
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  mainContainer: { 
    flex: 1, 
    padding: 20, 
    backgroundColor: 'white' 
  },
  titleText: { 
    fontSize: 22, 
    fontWeight: 'bold', 
    marginBottom: 20, 
    marginTop: 20 
  },
  itemRow: { 
    padding: 15, 
    borderBottomWidth: 1, 
    borderBottomColor: '#f0f0f0' 
  }
});