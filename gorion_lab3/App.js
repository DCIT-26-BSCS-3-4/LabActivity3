import { SafeAreaView, ScrollView, StyleSheet, View } from 'react-native';

// You can import supported modules from npm
import { Card } from 'react-native-paper';

// or any files within the Snack
import JournalApp from './JournalApp';

export default function App() {
  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.wrapper}>
        <JournalApp />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#fff8f8' },
  wrapper: { flex: 1, width: '100%', maxWidth: 700, alignSelf: 'center' },
});