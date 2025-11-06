import { StyleSheet, Text, View, TextInput, Button, TouchableOpacity, ScrollView } from 'react-native';
import React, { useState } from 'react';

// You can import supported modules from npm
import { Card } from 'react-native-paper';

// or any files within the Snack
import AssetExample from './components/AssetExample';

export default function App() {
  const [item, setItem] = useState('');
  const [items, setItems] = useState([]);

  return (
    <View style={styles.container}>
      <Card style={styles.headerCard}> 
        <View style={styles.headerContent}> 
          <Text style={styles.headerText}>
            Tell us about your favorite colors!
          </Text>
        </View>
      </Card>

      <Card style={styles.inputCard}>
        <TextInput
          style={styles.textInput}
          placeholder='Enter item'
          value = {item}
          onChangeText = {setItem}
        />

        <TouchableOpacity
          style={styles.submitButton}
          onPress={() => {
            setItems([...items, item]);
            setItem(''); // Clear the item input field
          }}>
          <Text style={styles.textButton}> Submit </Text>
        </TouchableOpacity>
      </Card>

      <ScrollView>
        <View style = {styles.inputContainer}>
          {items.map((item, index) => (
            <Card 
              key = {index} 
              style = {[styles.textMapCard, { backgroundColor: item }]}>
              <View style = {styles.textMapContainer}>
                <Text style = {styles.textMapText}> 
                  {item}
                </Text>
              </View>
            </Card>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0E0E0E',
    gap: 10,
  },

  headerCard: {
    paddingHorizontal: 10,
    paddingVertical: 20,
    height: 50,
    width: '100%',
    backgroundColor: '#1A1A1A',
    color: '#E5E5E5',
  },

  headerContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  headerText:{
    fontSize: 18,
    fontWeight: 'Bolder',
    textAlign: 'center',
    color: '#E5E5E5',
  },

  inputCard: {
    padding: 10,
    marginHorizontal: 8,
    alignItems: 'center',
    backgroundColor: '#1A1A1A',
    color: '#E5E5E5',
  },

  textInput: {
    textAlign: 'center',
    width: '100%',
    color: '#1A1A1A',
    borderWidth: 1,
    backgroundColor: '#E5E5E5',
    marginBottom: 5,
  },

  submitButton: {
    backgroundColor: '#7D0633',
    borderColor: 'White',
  },
  
  inputContainer: {
    gap: 20,
  },

  textButton: {
    backgroundColor: '',
    textAlign: 'center',
    color: '#E5E5E5',
  },

  textMapCard: {
    marginHorizontal: 8,
    padding: 10,
    height: 100,
  },

  textMapContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },

  textMapText: {
    textAlign: 'center',
    fontWeight: 'bold',
    alignItems: 'center',
  },
});
