import { Text, View, StyleSheet, TextInput, FlatList, Button,Alert } from 'react-native';
import { Card } from 'react-native-paper';
import { useState } from 'react';

export default function Header() {
  return (
      <View style={styles.header}>
        <Text style={styles.headerTitle}>To-Do</Text>
      </View>
  );
}
export function ToDoComponents() {
  // Variables
  const [id, setNextId] = useState(1);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [toDo, setToDo] = useState([]);

  // Submit handler
  const handleSubmit = () => {

    // If input is empty, alert
    if(name.trim() === "" || description.trim() === "") {
      Alert.alert("Error", "Please fill up the empty fields.");
      return;
    } 
    const newTask = {id, name, description};
    setNextId(id + 1);
    setToDo([...toDo, newTask]);
    setName("");
    setDescription("");
  }

  return (
    <View style={styles.container}>

      {/*Task Name*/} 
      <Text style={styles.label}>Name of Task</Text>
      <TextInput style={styles.textInput} 
        placeholder="Enter task"
        value={name}
        onChangeText={(name)=>setName(name)}>
      </TextInput>

      {/*Task Description*/}
      <Text style={styles.label}>Description</Text>
      <TextInput style={[styles.multilineInput,styles.textInput]} 
        placeholder="Enter description"
        value={description}
        multiline={true}
        onChangeText={(description)=>setDescription(description)}>
      </TextInput>

      {/*'Add' Button*/}
      <View style={styles.button}>
        <Button title="Add Task" onPress={handleSubmit} color={'#C0893A'}></Button> 
      </View>
      
      
      {/*Task List*/}
      <View>
      <Text style={[styles.label, {marginTop: '30'}]}>To-Do List</Text>
        <FlatList
        style={{maxHeight: 300}}
        data={toDo}
        keyExtractor={(item) => item.id.toString()}
        ListEmptyComponent={() => (
          <Card style={styles.taskCard}>
            <View>
              <Text>
              To-Do List is empty.
              </Text>
            </View>
          </Card>
          
        )}
        renderItem={({item}) => 
        <Card style={styles.taskCard}>
          <View>
          <Text style={{fontWeight:'bold'}}>#{item.id}</Text>
            <Text>Task: {item.name}</Text>
            <Text>Description: {item.description}</Text>
          </View>
        </Card>
        } />
        </View>
      
      
    </View>

  );
}

const styles = StyleSheet.create({

  header: {
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
    backgroundColor: "#13143F",
  },

  headerTitle: { 
    fontSize: 24, 
    fontWeight: 'bold', 
    color: '#D9CDDB',
  },

  container: {
    width: '100%',
    padding: 20,
  },

  label: {
    fontWeight: 'bold',
    textAlign: 'left',
    color: '#302C39',
    fontSize: 17,
    marginVertical: 5
  },
  
  textInput: {
    width: '100%',
    textAlign: 'left',
    borderColor: 'gray',
    borderWidth: 1,
    paddingVertical: 8,
    paddingHorizontal: 10,
    borderRadius: 5,
    marginBottom: 20,
  },

  multilineInput: {
    minHeight: 100,
    textAlignVertical: 'top'
  },

  taskCard: {
    width: '100%',
    padding: 20,
    marginVertical: 10,
    backgroundColor: '#D8B58F',
    color: '#422D2E',

  },

});
