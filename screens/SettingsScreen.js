import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  Switch, 
  ScrollView,
  TouchableOpacity,
  SectionList,
  Alert
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function SettingsScreen() {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [autoUpdateEnabled, setAutoUpdateEnabled] = useState(true);

  const settingsData = [
    {
      title: 'Préférences',
      data: [
        {
          key: 'darkMode',
          title: 'Mode sombre',
          icon: 'moon',
          type: 'switch',
          value: isDarkMode,
          onValueChange: setIsDarkMode,
        },
        {
          key: 'notifications',
          title: 'Notifications',
          icon: 'notifications',
          type: 'switch',
          value: notificationsEnabled,
          onValueChange: setNotificationsEnabled,
        },
        {
          key: 'autoUpdate',
          title: 'Mise à jour automatique',
          icon: 'refresh',
          type: 'switch',
          value: autoUpdateEnabled,
          onValueChange: setAutoUpdateEnabled,
        },
      ],
    },
    {
      title: 'Compte',
      data: [
        {
          key: 'profile',
          title: 'Profil',
          icon: 'person',
          type: 'navigate',
          onPress: () => Alert.alert('Profil', 'Navigation vers profil'),
        },
        {
          key: 'security',
          title: 'Sécurité',
          icon: 'shield-checkmark',
          type: 'navigate',
          onPress: () => Alert.alert('Sécurité', 'Navigation vers sécurité'),
        },
        {
          key: 'privacy',
          title: 'Confidentialité',
          icon: 'lock-closed',
          type: 'navigate',
          onPress: () => Alert.alert('Confidentialité', 'Navigation vers confidentialité'),
        },
      ],
    },
    {
      title: 'Support',
      data: [
        {
          key: 'help',
          title: 'Aide & Support',
          icon: 'help-circle',
          type: 'navigate',
          onPress: () => Alert.alert('Aide', 'Navigation vers aide'),
        },
        {
          key: 'about',
          title: 'À propos',
          icon: 'information-circle',
          type: 'navigate',
          onPress: () => Alert.alert('À propos', 'Version 1.0.0\nReact Native TP'),
        },
        {
          key: 'logout',
          title: 'Déconnexion',
          icon: 'log-out',
          type: 'action',
          color: '#e74c3c',
          onPress: () => Alert.alert(
            'Déconnexion',
            'Êtes-vous sûr de vouloir vous déconnecter ?',
            [
              { text: 'Annuler', style: 'cancel' },
              { text: 'Déconnexion', style: 'destructive' },
            ]
          ),
        },
      ],
    },
  ];

  const renderItem = ({ item }) => {
    if (item.type === 'switch') {
      return (
        <View style={styles.settingItem}>
          <View style={styles.settingLeft}>
            <Ionicons name={item.icon} size={22} color="#007AFF" style={styles.icon} />
            <Text style={styles.settingTitle}>{item.title}</Text>
          </View>
          <Switch
            value={item.value}
            onValueChange={item.onValueChange}
            trackColor={{ false: '#767577', true: '#81b0ff' }}
            thumbColor={item.value ? '#007AFF' : '#f4f3f4'}
          />
        </View>
      );
    }

    return (
      <TouchableOpacity 
        style={styles.settingItem} 
        onPress={item.onPress}
        activeOpacity={0.7}
      >
        <View style={styles.settingLeft}>
          <Ionicons 
            name={item.icon} 
            size={22} 
            color={item.color || '#007AFF'} 
            style={styles.icon} 
          />
          <Text style={[styles.settingTitle, item.color && { color: item.color }]}>
            {item.title}
          </Text>
        </View>
        <Ionicons name="chevron-forward" size={20} color="#bdc3c7" />
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Ionicons name="settings" size={40} color="#007AFF" />
        <Text style={styles.headerTitle}>⚙️ Paramètres</Text>
        <Text style={styles.headerSubtitle}>Personnalisez votre expérience</Text>
      </View>
      
      <ScrollView style={styles.content}>
        <SectionList
          sections={settingsData}
          keyExtractor={(item) => item.key}
          renderItem={renderItem}
          renderSectionHeader={({ section: { title } }) => (
            <Text style={styles.sectionHeader}>{title}</Text>
          )}
          scrollEnabled={false}
          style={styles.sectionList}
        />
        
        <View style={styles.versionCard}>
          <Text style={styles.versionText}>Version 1.0.0</Text>
          <Text style={styles.versionSubtext}>© 2024 MonApp React Native</Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  header: {
    backgroundColor: 'white',
    paddingVertical: 30,
    paddingHorizontal: 20,
    alignItems: 'center',
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 2,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginTop: 10,
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#7f8c8d',
    marginTop: 5,
  },
  content: {
    flex: 1,
    paddingHorizontal: 15,
  },
  sectionList: {
    width: '100%',
  },
  sectionHeader: {
    fontSize: 14,
    fontWeight: '600',
    color: '#7f8c8d',
    marginTop: 20,
    marginBottom: 10,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  settingItem: {
    backgroundColor: 'white',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 15,
    paddingHorizontal: 15,
    borderRadius: 10,
    marginBottom: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 1,
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  icon: {
    marginRight: 15,
  },
  settingTitle: {
    fontSize: 16,
    color: '#2c3e50',
  },
  versionCard: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 30,
    marginBottom: 30,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 1,
  },
  versionText: {
    fontSize: 14,
    color: '#7f8c8d',
    marginBottom: 5,
  },
  versionSubtext: {
    fontSize: 12,
    color: '#bdc3c7',
  },
});