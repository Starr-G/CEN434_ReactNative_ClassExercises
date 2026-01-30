import Calculator from '@/components/Calculator';
import NewsAggregator from '@/components/NewsAggregator';
import PersonalBudgetApp from '@/components/PersonalBudgetApp';
import SimpleTextEditor from '@/components/TextEditor';
import WeightConverter from '@/components/WeightConverter';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

export default function HomeScreen() {
  const [activeApp,setActiveApp]= useState(null);

  const renderApp=()=> {
    switch(activeApp){ 
     case 'calculator':
        return <Calculator />;
      case 'weight':
        return <WeightConverter />;
      case 'text':
        return <SimpleTextEditor />;
      case 'budget':
        return <PersonalBudgetApp />;
      case 'news':
        return <NewsAggregator />;
      default:
        return null;
    }
  };
  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>CEN434 ClassExercise</Text>
        <Text style={styles.subtitle}>React Native</Text>
      </View>
      
      {activeApp === null && (
        <View style={styles.menu}>
          <Pressable style={({pressed}) => [styles.link, pressed && styles.linkPressed]} onPress={() => setActiveApp('calculator')}>
            <Text style={styles.linkText}>Calculator</Text>
          </Pressable>

          <Pressable style={({pressed}) => [styles.link, pressed && styles.linkPressed]} onPress={() => setActiveApp('weight')}>
            <Text style={styles.linkText}>Weight Converter</Text>
          </Pressable>

          <Pressable style={({pressed}) => [styles.link, pressed && styles.linkPressed]} onPress={() => setActiveApp('text')}>
            <Text style={styles.linkText}>Text Editor</Text>
          </Pressable>

          <Pressable style={({pressed}) => [styles.link, pressed && styles.linkPressed]} onPress={() => setActiveApp('budget')}>
            <Text style={styles.linkText}>Budget Manager</Text>
          </Pressable>

          <Pressable style={({pressed}) => [styles.link, pressed && styles.linkPressed]} onPress={() => setActiveApp('news')}>
            <Text style={styles.linkText}>News Aggregator</Text>
          </Pressable>
        </View>
      )}

      {activeApp !== null && (
        <View style={styles.appContainer}>
          <Pressable style={styles.backButton} onPress={() => setActiveApp(null)}>
            <Text style={styles.backText}>← Back to Home</Text>
          </Pressable>

          {renderApp()}
        </View>
      )}

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#e9f1f5',
  },

  header: {
    backgroundColor: '#1b3743',
    paddingVertical: 36,
    paddingHorizontal: 20,
    alignItems: 'center',
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
    marginBottom: 10,
  },

  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#ffffff',
    letterSpacing: 0.5,
  },

  subtitle: {
    fontSize: 15,
    color: '#d8f3dc',
    marginTop: 8,
  },

  menu: {
    marginTop: 20,
    paddingHorizontal: 20,
    gap: 12,
  },

  link: {
    backgroundColor: '#ffffff',
    paddingVertical: 18,
    paddingHorizontal: 18,
    borderRadius: 14,
    marginBottom: 16,

    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },

    elevation: 4,
  },

  linkPressed: {
    transform: [{ scale: 0.97 }],
    backgroundColor: '#f1f5f4',
  },

  linkText: {
    fontSize: 17,
    color: '#1b4332',
    fontWeight: '600',
  },

  appContainer: {
    padding: 16,
  },

  backButton: {
    marginBottom: 16,
    paddingVertical: 8,
  },

  backText: {
    color: '#1b4332',
    fontSize: 15,
    fontWeight: '600',
  },
});
