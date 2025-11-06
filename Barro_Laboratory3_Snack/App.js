import { StyleSheet, Text, View, TextInput, Button, FlatList, Dimensions} from 'react-native';
import {useState} from 'react';

export default function App() {

  const [text, setText] = useState('');
  const [listall, setListall] = useState([]);
  const addToList = () =>{

    if (text.trim() === '') return; 
    setListall([...listall, {id: '', name: text}]);
    setText('');
  }

  return (
    <View style={styles.container}>
      <View style={styles.container2}>
      
        <Text style={styles.paragraph}>
          To Do List:
        </Text>
        
        <View style={styles.inputcontainer}>
          <View style={styles.inputcontainer2}>
            <TextInput placeholder='Enter Item' 
              onChangeText={setText}
              value = {text}
              style={styles.input}
            />
            <Button title='ADD' onPress={addToList} color='#3DA5D9'/>
          </View>
        </View>
        
        <Text style={styles.paragraph2}>List of Tasks: </Text>
        <FlatList
          data={listall}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <Text style={styles.item}>• {item.name}</Text>
          )}/>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    borderColor: '#3DA5D9',
    borderWidth:5,
    padding:10,
    backgroundColor: '#2364AA',
    borderRadius:15,
  },
  container2: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: '#2364AA',
    borderColor: '#3DA5D9',
    borderWidth:5,
    borderRadius:10,
  },
  paragraph: {
    marginTop: 24,
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
    color:'#3Da5D9',
  },
  paragraph2: {
    marginTop: 24,
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
    color:'#3Da5D9',
    marginBottom:24,
  },
  input: {
    flex:1,
    padding:10,
    backgroundColor: 'white',
    borderRadius: 10,
    borderWidth:4,
    marginRight:10,
  },
  inputcontainer:{
    width: '100%',
    borderColor: '#3DA5D9',
    borderBottomWidth:5,
  },
  inputcontainer2:{
    flexDirection: 'row',
    justifyContent: 'center',
    padding:10,
    paddingBottom:30,
    width:'95%',
    margin: 'auto'
  },
  item:{
    padding:10,
    borderWidth:3,
    width: '92%',
    borderRadius: 7,
    backgroundColor:'#3DA5D9',
    margin: 'auto',
    marginBottom: 15,
  },
});
