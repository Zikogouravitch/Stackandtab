import React from 'react';
import { 
  View, 
  Text, 
  StyleSheet,
  ScrollView,
  Image 
} from 'react-native';

export default function DetailsScreen({ route }) {
  const { id, name } = route.params || {};

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>📄 Écran de détails</Text>
        <Text style={styles.subtitle}>Informations détaillées</Text>
      </View>
      
      <View style={styles.infoCard}>
        <Text style={styles.sectionTitle}>Données reçues :</Text>
        <View style={styles.dataRow}>
          <Text style={styles.label}>ID :</Text>
          <Text style={styles.value}>{id || 'N/A'}</Text>
        </View>
        <View style={styles.dataRow}>
          <Text style={styles.label}>Nom :</Text>
          <Text style={styles.value}>{name || 'Non spécifié'}</Text>
        </View>
      </View>
      
      <View style={styles.contentCard}>
        <Text style={styles.contentTitle}>Description</Text>
        <Text style={styles.contentText}>
          Cet écran montre comment passer et afficher des données entre les écrans 
          dans React Navigation. Les paramètres sont transmis via la navigation et 
          peuvent être récupérés dans l'écran de destination.
        </Text>
        <Text style={styles.contentText}>
          Vous pouvez personnaliser cet écran pour afficher des détails spécifiques 
          à votre application, comme des profils utilisateur, des articles, des 
          paramètres, etc.
        </Text>
      </View>
      
      <View style={styles.statsCard}>
        <Text style={styles.statsTitle}>Statistiques</Text>
        <View style={styles.statsRow}>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>42</Text>
            <Text style={styles.statLabel}>Vues</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>15</Text>
            <Text style={styles.statLabel}>Likes</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>7</Text>
            <Text style={styles.statLabel}>Partages</Text>
          </View>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  header: {
    backgroundColor: '#007AFF',
    padding: 30,
    alignItems: 'center',
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    marginBottom: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.9)',
  },
  infoCard: {
    backgroundColor: 'white',
    marginHorizontal: 20,
    padding: 20,
    borderRadius: 15,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#2c3e50',
  },
  dataRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#ecf0f1',
  },
  label: {
    fontSize: 16,
    color: '#7f8c8d',
    fontWeight: '600',
  },
  value: {
    fontSize: 16,
    color: '#2c3e50',
    fontWeight: 'bold',
  },
  contentCard: {
    backgroundColor: 'white',
    marginHorizontal: 20,
    padding: 20,
    borderRadius: 15,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  contentTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#2c3e50',
  },
  contentText: {
    fontSize: 15,
    color: '#546e7a',
    lineHeight: 22,
    marginBottom: 10,
  },
  statsCard: {
    backgroundColor: 'white',
    marginHorizontal: 20,
    padding: 20,
    borderRadius: 15,
    marginBottom: 30,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  statsTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#2c3e50',
    textAlign: 'center',
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  statItem: {
    alignItems: 'center',
    flex: 1,
  },
  statNumber: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#007AFF',
  },
  statLabel: {
    fontSize: 14,
    color: '#7f8c8d',
    marginTop: 5,
  },
  statDivider: {
    width: 1,
    height: 40,
    backgroundColor: '#ecf0f1',
  },
});