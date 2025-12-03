import React from 'react';
import { 
  View, 
  Text, 
  Button, 
  StyleSheet,
  TouchableOpacity 
} from 'react-native';

export default function HomeScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>🏠 Écran d'accueil</Text>
      <Text style={styles.subtitle}>Bienvenue dans mon application React Native</Text>
      
      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate('Details', { 
          id: 42, 
          name: 'Article Test' 
        })}
      >
        <Text style={styles.buttonText}>Aller aux détails</Text>
      </TouchableOpacity>
      
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Fonctionnalités :</Text>
        <Text style={styles.cardText}>• Navigation par onglets</Text>
        <Text style={styles.cardText}>• Navigation par pile</Text>
        <Text style={styles.cardText}>• Interface personnalisée</Text>
        <Text style={styles.cardText}>• Design responsive</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
    backgroundColor: '#f8f9fa',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#2c3e50',
  },
  subtitle: {
    fontSize: 16,
    color: '#7f8c8d',
    marginBottom: 30,
    textAlign: 'center',
  },
  button: {
    backgroundColor: '#007AFF',
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 25,
    marginBottom: 30,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  card: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 15,
    width: '90%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
    marginTop: 20,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#34495e',
  },
  cardText: {
    fontSize: 14,
    color: '#546e7a',
    marginBottom: 5,
  },
});