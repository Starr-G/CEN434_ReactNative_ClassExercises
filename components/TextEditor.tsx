import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

const SimpleTextEditor = () => {
  const [text, setText] = useState('');
  const [savedText, setSavedText] = useState('');

  const saveText = () => setSavedText(text);
  const clearText = () => {
    setText('');
    setSavedText('');
  };

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        multiline
        value={text}
        onChangeText={setText}
        placeholder="Type your text here..."
        placeholderTextColor="#9ca3af"
      />

      <View style={styles.actions}>
        <Pressable
          style={({ pressed }) => [
            styles.primaryButton,
            pressed && styles.pressed,
          ]}
          onPress={saveText}
        >
          <Text style={styles.primaryText}>Save</Text>
        </Pressable>

        <Pressable
          style={({ pressed }) => [
            styles.secondaryButton,
            pressed && styles.pressed,
          ]}
          onPress={clearText}
        >
          <Text style={styles.secondaryText}>Clear</Text>
        </Pressable>
      </View>

      {savedText !== '' && (
        <View style={styles.resultCard}>
          <Text style={styles.resultLabel}>Saved Text</Text>
          <Text style={styles.resultText}>{savedText}</Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#ffffff',
    padding: 20,
    marginHorizontal: 20,
    borderRadius: 14,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
    elevation: 3,
    marginBottom: 24,
  },

  input: {
    minHeight: 90,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    backgroundColor: '#f9fafb',
    borderRadius: 10,
    padding: 12,
    fontSize: 16,
    textAlignVertical: 'top',
  },

  actions: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 14,
  },

  primaryButton: {
    flex: 1,
    backgroundColor: '#2563eb',
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
  },

  primaryText: {
    color: '#ffffff',
    fontWeight: '600',
    fontSize: 15,
  },

  secondaryButton: {
    flex: 1,
    backgroundColor: '#e5e7eb',
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
  },

  secondaryText: {
    color: '#1f2937',
    fontWeight: '600',
    fontSize: 15,
  },

  pressed: {
    opacity: 0.85,
    transform: [{ scale: 0.97 }],
  },

  resultCard: {
    marginTop: 16,
    backgroundColor: '#f1f5f9',
    padding: 12,
    borderRadius: 10,
  },

  resultLabel: {
    fontSize: 13,
    color: '#6b7280',
    marginBottom: 4,
  },

  resultText: {
    fontSize: 15,
    color: '#111827',
  },
});

export default SimpleTextEditor;
