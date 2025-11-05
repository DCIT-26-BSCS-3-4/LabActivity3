import { StyleSheet, Text, View } from 'react-native';

// You can import supported modules from npm
import { Card } from 'react-native-paper';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context'
// or any files within the Snack
import * as ToDoComponents from './components/ToDoComponents';

export default function App() {
  return (
    <SafeAreaProvider>
    <SafeAreaView style={styles.container}>
    <View style={styles.main}>
      <Card style={[styles.headerCard, styles.contentCard]}>
        <ToDoComponents.default />
      </Card> 

      <View style={styles.content}>
        <Card style={styles.contentCard}> 
          <ToDoComponents.ToDoComponents />
        </Card>
      </View>
    </View>
      
    </SafeAreaView>
    </SafeAreaProvider>
    
  );
}

const styles = StyleSheet.create({

  main: {
    alignItems: 'center',
    maxWidth: 600,
    width: '100%',
    gap: 10,
  },
  container: {
    flex: 1,
    padding: 8,
    backgroundColor: "#7372C1",
    alignItems: 'center',
    gap: 10
  },
  headerCard: {
    width: '100%',
  },
  content: {
    width: '100%',
  },
  contentCard: {
    width: '100%',
    backgroundColor: "#D9CDDB",
    borderColor: "#8E6D66",
    borderWidth: 5,
  }

});
