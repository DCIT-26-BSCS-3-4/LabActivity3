import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';

export default function Lab3() {
  const [title, setTitle] = useState('');
  const [desc, setDesc] = useState('');
  const [entries, setEntries] = useState([]);

  const addEntry = () => {
    if (title.trim() && desc.trim()) {
      setEntries([
        ...entries,
        { id: Date.now().toString(), title: title, desc: desc },
      ]);
      setTitle('');
      setDesc('');
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.page}
    >
      <ScrollView contentContainerStyle={{ paddingBottom: 60 }}>
        <Header />
        <JournalInput
          title={title}
          setTitle={setTitle}
          desc={desc}
          setDesc={setDesc}
          addEntry={addEntry}
        />
        <JournalList entries={entries} />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

//header
function Header() {
  return (
    <View style={styles.headerWrap}>
      <Text style={styles.headerText}>My Journal</Text>
      <Text style={styles.headerSub}>
        Write your thoughts, one entry at a time ✍️
      </Text>
    </View>
  );
}

//input
function JournalInput({ title, setTitle, desc, setDesc, addEntry }) {
  return (
    <View style={styles.card}>
      <Text style={styles.sectionTitle}>Create a New Entry</Text>

      <TextInput
        placeholder="Entry Title"
        placeholderTextColor="#555"
        value={title}
        onChangeText={setTitle}
        style={styles.input}
      />

      <TextInput
        placeholder="Your thoughts..."
        placeholderTextColor="#555"
        value={desc}
        onChangeText={setDesc}
        multiline
        style={[styles.input, styles.descInput]}
      />

      <TouchableOpacity style={styles.addBtn} onPress={addEntry}>
        <Text style={styles.addBtnText}>Add Entry</Text>
      </TouchableOpacity>
    </View>
  );
}

//list
function JournalList({ entries }) {
  return (
    <View style={styles.card}>
      <Text style={styles.sectionTitle}>Your Entries</Text>
      {entries.length === 0 ? (
        <Text style={styles.emptyText}>No entries yet.</Text>
      ) : (
        entries.map((item) => (
          <View key={item.id} style={styles.entryCard}>
            <Text style={styles.entryTitle}>{item.title}</Text>
            <Text style={styles.entryDesc}>{item.desc}</Text>
          </View>
        ))
      )}
    </View>
  );
}

//styles
const styles = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: '#f8f3f2',
    paddingVertical: 25,
  },

  headerWrap: {
    alignItems: 'center',
    marginBottom: 20,
  },
  headerText: {
    color: '#a11212',
    fontSize: 26,
    fontWeight: '900',
    borderBottomWidth: 3,
    borderColor: '#1a1a1a',
    paddingBottom: 5,
  },
  headerSub: {
    marginTop: 5,
    fontSize: 14,
    color: '#333',
  },

  card: {
    backgroundColor: '#fff4f3',
    borderRadius: 14,
    padding: 16,
    borderWidth: 1.5,
    borderColor: '#a11212',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.15,
    shadowRadius: 5,
    elevation: 5,
    marginHorizontal: 20,
    marginBottom: 18,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#a11212',
    marginBottom: 10,
  },

  input: {
    backgroundColor: '#fdfcfa',
    borderRadius: 8,
    borderColor: '#b02a2a',
    borderWidth: 1,
    padding: 10,
    fontSize: 15,
    color: '#111',
    marginBottom: 10,
  },

  descInput: {
    minHeight: 80,
    textAlignVertical: 'top',
  },

  addBtn: {
    backgroundColor: '#a11212',
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: 'center',
  },
  addBtnText: {
    color: '#fff',
    fontWeight: '800',
    fontSize: 15,
  },

  entryCard: {
    backgroundColor: '#fff9f8',
    borderRadius: 10,
    padding: 10,
    borderLeftWidth: 5,
    borderLeftColor: '#a11212',
    marginBottom: 10,
  },
  entryTitle: {
    fontWeight: '700',
    color: '#1a1a1a',
    fontSize: 16,
  },
  entryDesc: {
    color: '#333',
    marginTop: 4,
    fontSize: 14,
  },
  emptyText: {
    textAlign: 'center',
    color: '#555',
  },
});
