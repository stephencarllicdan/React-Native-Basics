import React, { useState } from 'react';
import { 
  StyleSheet, Text, View, Image, ScrollView, 
  TouchableOpacity, Modal, Button, Alert, KeyboardAvoidingView, Platform 
} from 'react-native';
import { useRouter } from 'expo-router';
import SearchBar from '../components/SearchBar';

export default function HomeScreen() {
  const router = useRouter();
  const [open, setOpen] = useState(false);

  return (
    <KeyboardAvoidingView 
      style={{ flex: 1 }} 
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView style={styles.container}>
        
        <View style={styles.header}>
          <View>
            <Text>Home Screen</Text>
            <Text style={styles.appName}>Vibe Culture</Text>
          </View>
          <TouchableOpacity 
            style={styles.cartBtn} 
            onPress={() => router.push('/orders')}
          >
            <Text style={{ color: 'white' }}>Orders</Text>
          </TouchableOpacity>
        </View>

        <SearchBar />

        <Image 
          source={{ uri: 'https://images.pexels.com/photos/1566412/pexels-photo-1566412.jpeg?auto=compress&cs=tinysrgb&w=600' }} 
          style={styles.mainPic} 
        />

        <View style={{ padding: 20 }}>
          <Text style={styles.title}>New Arrivals</Text>
          
        
          <View style={styles.box}>
            <Text>Premium Black Oversized Tee</Text>
          </View>

          <View style={styles.box}>
            <Text>Limited Streetwear Edition</Text>
          </View>
        </View>

       
        <View style={{ alignItems: 'center', marginBottom: 20 }}>
          <TouchableOpacity 
            style={styles.modalBtn} 
            onPress={() => setOpen(true)}
          >
            <Text style={{ color: 'white' }}>Show Modal</Text>
          </TouchableOpacity>
        </View>

      
        <Modal visible={open} transparent={true}>
          <View style={styles.darkBg}>
            <View style={styles.modalContent}>
              <Text>This is a modal</Text>
              <View style={{ marginTop: 20 }}>
                <Button 
                  title="Close Modal" 
                  onPress={() => {
                    setOpen(false);
                    Alert.alert("Notice", "Modal Closed!");
                  }} 
                />
              </View>
            </View>
          </View>
        </Modal>

      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: 'white' },
  header: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    padding: 20, 
    marginTop: 40 
  },
  appName: { fontSize: 24, fontWeight: 'bold' },
  cartBtn: { backgroundColor: 'black', padding: 10, borderRadius: 5 },
  mainPic: { 
    width: 300, 
    height: 350, 
    alignSelf: 'center', 
    borderRadius: 10, 
    marginTop: 10 
  },
  title: { fontSize: 20, fontWeight: 'bold', marginBottom: 10 },
  box: {
    backgroundColor: '#eeeeee',
    padding: 20,
    borderRadius: 15,
    marginBottom: 10,
    alignItems: 'center'
  },
  modalBtn: { 
    backgroundColor: 'black', 
    padding: 15, 
    width: 150, 
    alignItems: 'center', 
    borderRadius: 10 
  },
  darkBg: { 
    flex: 1, 
    backgroundColor: 'rgba(0,0,0,0.5)', 
    justifyContent: 'center', 
    alignItems: 'center' 
  },
  modalContent: { 
    backgroundColor: 'white', 
    padding: 30, 
    borderRadius: 10, 
    width: 250, 
    alignItems: 'center' 
  }
});