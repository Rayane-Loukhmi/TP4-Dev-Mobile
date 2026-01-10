import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function SettingsScreen() {
  const SettingItem = ({ icon, title, subtitle, color = "#007AFF" }) => (
    <TouchableOpacity style={styles.item} activeOpacity={0.7}>
      <View style={[styles.iconContainer, { backgroundColor: color + '15' }]}>
        <Ionicons name={icon} size={22} color={color} />
      </View>
      <View style={styles.textContainer}>
        <Text style={styles.title}>{title}</Text>
        {subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
      </View>
      <Ionicons name="chevron-forward" size={18} color="#CCC" />
    </TouchableOpacity>
  );

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Paramètres</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionLabel}>Compte</Text>
        <SettingItem
          icon="person-outline"
          title="Profil"
          subtitle="Gérer vos informations personnelles"
        />
        <SettingItem
          icon="notifications-outline"
          title="Notifications"
          subtitle="Alertes et rappels"
          color="#FF9500"
        />
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionLabel}>Sécurité & Privacité</Text>
        <SettingItem
          icon="lock-closed-outline"
          title="Mot de passe"
          color="#34C759"
        />
        <SettingItem
          icon="shield-checkmark-outline"
          title="Confidentialité"
          color="#5856D6"
        />
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionLabel}>Support</Text>
        <SettingItem
          icon="help-circle-outline"
          title="Aide & Assistance"
          color="#FF3B30"
        />
        <SettingItem
          icon="information-circle-outline"
          title="À propos"
          color="#8E8E93"
        />
      </View>

      <View style={styles.footer}>
        <Text style={styles.version}>Version 1.0.0</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  header: {
    padding: 20,
    backgroundColor: '#FFF',
    borderBottomWidth: 1,
    borderBottomColor: '#EEE',
    paddingTop: 60,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: '800',
    color: '#1A1A1A',
  },
  section: {
    marginTop: 25,
    paddingHorizontal: 15,
  },
  sectionLabel: {
    fontSize: 13,
    fontWeight: '700',
    color: '#8E8E93',
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 10,
    marginLeft: 10,
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF',
    padding: 15,
    borderRadius: 16,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  textContainer: {
    flex: 1,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1A1A1A',
  },
  subtitle: {
    fontSize: 13,
    color: '#8E8E93',
    marginTop: 2,
  },
  footer: {
    marginTop: 30,
    marginBottom: 50,
    alignItems: 'center',
  },
  version: {
    fontSize: 14,
    color: '#CCC',
  },
});
