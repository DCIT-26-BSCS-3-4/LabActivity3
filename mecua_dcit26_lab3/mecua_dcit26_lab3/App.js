
import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';

export default function App() {
  const [item, setItem] = useState('');
  const [list, setList] = useState([]);

  const addItem = () => {
    if(item.trim()==='') return;
    setList([...list, item]);
    setItem('');
  };

  return (
    <View style={styles.container}>
    <Text style={styles.title}> My Grocery Planner</Text>
      <Text style={styles.description}>Add the items you need to buy in grocery!</Text>

      <View style={styles.inputSection}>
        <TextInput
          style={styles.input}
          placeholder="Enter Item"
          placeholderTextColor="#999"
          value={item}
          onChangeText={setItem}
        />
        <TouchableOpacity style={styles.button} onPress={addItem}>
          <Text style={styles.buttonText}>ADD</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.listSection}>
        <Text style={styles.listTitle}> List of  Grocery Items</Text>
        <ScrollView showsVerticalScrollIndicator={false}>
          {list.map((item, index) => (
            <View key={index} style={styles.listItem}>
              <Text style={styles.listText}>{item}</Text>
            </View>
          ))}
        </ScrollView>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#e0f2f1', 
    paddingTop: 40,
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 29,
    fontWeight: 'bold',
    color: '#004d40',
    textAlign: 'center',
    marginBottom: 5,
    fontFamily: 'monospace'
  },
  description: {
    fontSize: 14,
    color: '#00695c',
    textAlign: 'center',
    marginBottom: 25,
    fontFamily: 'monospace'
  },
  inputSection: {
    backgroundColor: '#b2dfdb',
    padding: 18,
    borderRadius: 15,
    marginBottom: 25,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 5,
    elevation: 3,
  },
  input: {
    backgroundColor: 'white',
    borderRadius: 10,
    padding: 12,
    fontSize: 16,
    borderColor: '#80cbc4',
    borderWidth: 1,
    marginBottom: 10,
  },
  button: {
    backgroundColor: '#00bfa5',
    borderRadius: 25, 
    paddingVertical: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 4,
    elevation: 3,
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
    letterSpacing: 1,
  },
  listSection: {
    flex: 1,
    backgroundColor: '#538f84',
    borderRadius: 15,
    padding: 15,
    shadowColor: '#000',
    marginBottom: 40,
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 5,
    elevation: 3,
  },
  listTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#cae0dc',
    marginBottom: 10,
    textAlign: 'center',
  },
  listItem: {
    backgroundColor: '#e0f7fa',
    borderRadius: 15,
    padding: 15,
    paddingVertical: 10, 
    marginBottom: 10,
    width: '100%', 
    alignSelf: 'center',
    borderLeftWidth: 6,
    borderLeftColor: '#00bfa5',
  },
  listText: {
    fontSize: 16,
    color: '#004d40',
  },
});

