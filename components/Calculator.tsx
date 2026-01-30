import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

const Calculator = () => {
  const [num1, setNum1] = useState('');
  const [num2, setNum2] = useState('');
  const [result, setResult] = useState<number | string>('—');

  const calculate = (operation: string) => {
    const a = parseFloat(num1);
    const b = parseFloat(num2);
    if (isNaN(a) || isNaN(b)) return;

    switch (operation) {
      case '+': setResult(a + b); break;
      case '-': setResult(a - b); break;
      case '*': setResult(a * b); break;
      case '/': setResult(b !== 0 ? a / b : 'Error'); break;
    }
  };

  const OperatorButton = ({ label }: { label: string }) => (
    <Pressable
      style={({ pressed }) => [
        styles.operatorButton,
        pressed && styles.operatorPressed,
      ]}
      onPress={() => calculate(label)}
    >
      <Text style={styles.operatorText}>{label}</Text>
    </Pressable>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Calculator</Text>

      <TextInput
        style={styles.input}
        keyboardType="numeric"
        value={num1}
        onChangeText={setNum1}
        placeholder="First number"
        placeholderTextColor="#9ca3af"
      />

      <TextInput
        style={styles.input}
        keyboardType="numeric"
        value={num2}
        onChangeText={setNum2}
        placeholder="Second number"
        placeholderTextColor="#9ca3af"
      />

      <View style={styles.buttonsRow}>
        <OperatorButton label="+" />
        <OperatorButton label="-" />
        <OperatorButton label="*" />
        <OperatorButton label="/" />
      </View>

      <View style={styles.resultCard}>
        <Text style={styles.resultLabel}>Result</Text>
        <Text style={styles.resultValue}>{result}</Text>
      </View>
    </View>
  );
};


const styles = StyleSheet.create({
  container: {
    backgroundColor: '#ffffff',
    padding: 24,
    borderRadius: 20,
    marginHorizontal: 20,
    marginBottom: 24,

    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 5,
  },

  title: {
    fontSize: 22,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 20,
    textAlign: 'center',
  },

  input: {
    height: 50,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    borderRadius: 12,
    paddingHorizontal: 16,
    fontSize: 16,
    marginBottom: 16,
    backgroundColor: '#f9fafb',
    color: '#111827',
  },

  buttonsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 12,
  },

  operatorButton: {
    flex: 1,
    marginHorizontal: 4,
    backgroundColor: '#1f2937',
    height: 48,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },

  operatorPressed: {
    backgroundColor: '#374151',
    transform: [{ scale: 0.96 }],
  },

  operatorText: {
    fontSize: 20,
    fontWeight: '700',
    color: '#ffffff',
  },

  resultCard: {
    marginTop: 20,
    padding: 16,
    borderRadius: 14,
    backgroundColor: '#f3f4f6',
    alignItems: 'center',
  },

  resultLabel: {
    fontSize: 14,
    color: '#6b7280',
    marginBottom: 4,
  },

  resultValue: {
    fontSize: 26,
    fontWeight: '700',
    color: '#111827',
  },
});

export default Calculator;
