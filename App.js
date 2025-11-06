import React, { useState } from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, FlatList, ScrollView } from 'react-native';

export default function App() {
  const [item, setItem] = useState('');
  const [itemList, setItemList] = useState([]);

  const addItem = () => {
    if (item.trim().length > 0) {
      setItemList([...itemList, item]);
      setItem('');
    }
  };

  return (
    <View style={styles.background}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>Upcoming Gacha games in 2025</Text>
        <Text style={styles.description}>
          A list of all Upcoming gacha game on 2025
        </Text>

        <TextInput
          style={styles.input}
          placeholder="Enter item"
          placeholderTextColor="#888"
          value={item}
          onChangeText={setItem}
        />

        <TouchableOpacity style={styles.button} onPress={addItem}>
          <Text style={styles.buttonText}>➕ ADD</Text>
        </TouchableOpacity>

        <View style={styles.listContainer}>
          <Text style={styles.subtitle}> List:</Text>

          {itemList.length === 0 ? (
            <Text style={styles.emptyText}>No items yet. Updating list of games</Text>
          ) : (
            <FlatList
              data={itemList}
              keyExtractor={(item, index) => index.toString()}
              renderItem={({ item }) => (
                <View style={styles.listItem}>
                  <Text style={styles.listText}>{item}</Text>
                </View>
              )}
            />
          )}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    backgroundColor: '#000', // black background
  },
  container: {
    flexGrow: 1,
    padding: 25,
    alignItems: 'center',
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#fff',
    marginTop: 60,
    textAlign: 'center',
  },
  description: {
    fontSize: 14,
    color: '#aaa',
    textAlign: 'center',
    marginBottom: 20,
  },
  input: {
    width: '100%',
    backgroundColor: '#111',
    borderRadius: 15,
    padding: 12,
    fontSize: 16,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#1e90ff', // blue border
    color: '#fff',
  },
  button: {
    backgroundColor: '#1e90ff', // bright blue
    borderRadius: 15,
    paddingVertical: 12,
    paddingHorizontal: 25,
    marginBottom: 25,
    shadowColor: '#1e90ff',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.6,
    shadowRadius: 4,
    elevation: 3,
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  listContainer: {
    width: '100%',
    backgroundColor: '#0d0d0d',
    borderRadius: 20,
    padding: 15,
    borderWidth: 1,
    borderColor: '#1e90ff44', // subtle blue outline
  },
  subtitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#1e90ff',
    marginBottom: 10,
  },
  listItem: {
    backgroundColor: '#111',
    padding: 12,
    borderRadius: 12,
    marginBottom: 8,
    borderLeftWidth: 5,
    borderLeftColor: '#1e90ff',
  },
  listText: {
    fontSize: 16,
    color: '#fff',
  },
  emptyText: {
    textAlign: 'center',
    color: '#888',
    fontStyle: 'italic',
  },
});
