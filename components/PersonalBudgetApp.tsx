import React, { useEffect, useState } from 'react';
import { FlatList, StyleSheet, Text, TextInput, View, Pressable } from 'react-native';

interface Expense {
  id: number;
  desc: string;
  amount: number;
}

const PersonalBudgetApp = () => {
  const [income, setIncome] = useState(0);
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');
  const [balance, setBalance] = useState(0);

  useEffect(() => {
    const total = expenses.reduce((sum, exp) => sum + exp.amount, 0);
    setBalance(income - total);
  }, [income, expenses]);

  const addExpense = () => {
    if (description && amount) {
      setExpenses([
        ...expenses,
        { id: Date.now(), desc: description, amount: parseFloat(amount) },
      ]);
      setDescription('');
      setAmount('');
    }
  };

  const fetchBankTransactions = async () => {
    const response = await fetch('https://jsonplaceholder.typicode.com/posts');
    const data = await response.json();
    setExpenses(prev => [
      ...prev,
      ...data.slice(0, 3).map((item: any, i: number) => ({
        id: Date.now() + i,
        desc: `Transaction ${item.id}`,
        amount: Math.random() * 100,
      })),
    ]);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Personal Budget</Text>

      <TextInput
        style={styles.input}
        placeholder="Monthly income"
        keyboardType="numeric"
        value={income.toString()}
        onChangeText={text => setIncome(Number(text) || 0)}
      />

      <View style={styles.balanceCard}>
        <Text style={styles.balanceLabel}>Balance</Text>
        <Text style={styles.balanceValue}>₦{balance.toFixed(2)}</Text>
      </View>

      <TextInput
        style={styles.input}
        placeholder="Expense description"
        value={description}
        onChangeText={setDescription}
      />

      <TextInput
        style={styles.input}
        placeholder="Expense amount"
        keyboardType="numeric"
        value={amount}
        onChangeText={setAmount}
      />

      <View style={styles.actions}>
        <Pressable
          style={({ pressed }) => [
            styles.primaryButton,
            pressed && styles.pressed,
          ]}
          onPress={addExpense}
        >
          <Text style={styles.primaryText}>Add Expense</Text>
        </Pressable>

        <Pressable
          style={({ pressed }) => [
            styles.secondaryButton,
            pressed && styles.pressed,
          ]}
          onPress={fetchBankTransactions}
        >
          <Text style={styles.secondaryText}>Fetch</Text>
        </Pressable>
</View>


      <FlatList
        data={expenses}
        keyExtractor={item => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <Text style={styles.desc}>{item.desc}</Text>
            <Text style={styles.amount}>₦{item.amount.toFixed(2)}</Text>
          </View>
        )}
        scrollEnabled={false}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#ffffff',
    padding: 20,
    margin: 16,
    borderRadius: 14,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
    elevation: 3,
  },

  title: {
    fontSize: 19,
    fontWeight: '600',
    textAlign: 'center',
    marginBottom: 16,
    color: '#1f2937',
  },

  input: {
    borderWidth: 1,
    borderColor: '#e5e7eb',
    backgroundColor: '#f9fafb',
    borderRadius: 8,
    padding: 12,
    marginBottom: 12,
  },

  balanceCard: {
    backgroundColor: '#eef2ff',
    borderRadius: 10,
    padding: 12,
    alignItems: 'center',
    marginBottom: 16,
  },

  balanceLabel: {
    fontSize: 13,
    color: '#6b7280',
  },

  balanceValue: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1e3a8a',
    marginTop: 2,
  },

  actions: {
  flexDirection: 'row',
  gap: 12,
  marginBottom: 16,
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

  item: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#f1f5f9',
  },

  desc: {
    color: '#374151',
  },

  amount: {
    fontWeight: '500',
    color: '#111827',
  },
});

export default PersonalBudgetApp;
