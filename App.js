import React, { useState } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  Keyboard,
  ImageBackground,
} from 'react-native';

export default function App() {
  const [text, setText] = useState('');
  const [items, setItems] = useState([]);

  const addItem = () => {
    const trimmed = text.trim();
    if (trimmed.length === 0) return;
    const newItem = { id: String(Date.now()), value: trimmed };
    setItems(prev => [...prev, newItem]); 
    setText('');
    Keyboard.dismiss();
  };

  const renderItem = ({ item, index }) => (
    <View style={styles.listItem}>
      <Text style={styles.index}>{index + 1}.</Text>
      <Text style={styles.itemText}>💄 {item.value}</Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <ImageBackground
        source={{
          uri: 'https://static.vecteezy.com/system/resources/previews/030/618/772/large_2x/hot-pink-background-free-photo.jpg',
        }}
        resizeMode="cover"
        style={styles.background}
      >
        <Text style={styles.title}>౨ৎ Makeup Brands ౨ৎ</Text>
        <Text style={styles.subtitle}>
          A cute app to list all my must-have glam brands ♡
        </Text>

        <View style={styles.inputContainer}>
          <TextInput
            style={styles.input}
            placeholder="Enter a makeup brand 💕"
            placeholderTextColor="#d48ac7"
            value={text}
            onChangeText={setText}
            returnKeyType="done"
            onSubmitEditing={addItem}
          />
          <TouchableOpacity style={styles.addButton} onPress={addItem}>
            <Text style={styles.addButtonText}>+ Add</Text>
          </TouchableOpacity>
        </View>

        <FlatList
          data={items}
          renderItem={renderItem}
          keyExtractor={item => item.id}
          ListEmptyComponent={
            <Text style={styles.emptyText}>
              No makeup brands yet — add your faves! 💖
            </Text>
          }
          style={styles.list}
        />
      </ImageBackground>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  background: {
    flex: 1,
    padding: 20,
    justifyContent: 'flex-start',
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#FFF5EE',
    textAlign: 'center',
    marginTop: 20,
    marginBottom: 8,
    textShadowColor: '#fff',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 3,
  },
  subtitle: {
    color: '#fff0f6',
    textAlign: 'center',
    fontStyle: 'italic',
    marginBottom: 20,
    backgroundColor: 'rgba(255, 192, 203, 0.5)',
    borderRadius: 10,
    padding: 6,
  },
  inputContainer: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  input: {
    flex: 1,
    backgroundColor: '#fff0fa',
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#ffb6d9',
    color: '#c2185b',
    fontWeight: '500',
  },
  addButton: {
    backgroundColor: '#ff8ec7',
    paddingHorizontal: 18,
    justifyContent: 'center',
    borderRadius: 20,
    marginLeft: 8,
    shadowColor: '#ffb6d9',
    shadowOpacity: 0.4,
    shadowRadius: 4,
    elevation: 3,
  },
  addButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 15,
  },
  list: {
    marginTop: 10,
  },
  listItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 240, 250, 0.9)',
    padding: 12,
    marginBottom: 8,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#ffb6d9',
  },
  index: {
    color: '#ff6fb5',
    width: 30,
    fontWeight: 'bold',
  },
  itemText: {
    color: '#c2185b',
    flex: 1,
    fontSize: 16,
    fontWeight: '500',
  },
  emptyText: {
    color: '#f48fb1',
    textAlign: 'center',
    marginTop: 40,
    fontStyle: 'italic',
  },
});
