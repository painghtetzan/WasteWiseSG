import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { styles } from '../styles';
const categoryEmojis = {
  Plastic: '🥤',
  Paper: '📄',
  'Food Waste': '🍎',
  'E-Waste': '📱',
  Reuse: '♻️',
  Repair: '🔧',
};

const categoryColors = {
  Plastic: { bg: '#dbeafe', text: '#1e40af' },
  Paper: { bg: '#fef3c7', text: '#92400e' },
  'Food Waste': { bg: '#fed7aa', text: '#9a3412' },
  'E-Waste': { bg: '#e9d5ff', text: '#6b21a8' },
  Reuse: { bg: '#d4edda', text: '#2d6a4f' },
  Repair: { bg: '#fee2e2', text: '#991b1b' },
};

export function ActivityCard({ activity, onEdit, onDelete }) {
  // arshadha - Added safety check to prevent undefined errors
  if (!activity || !activity.name) {
    return null; // Skip rendering if activity is invalid
  }
  
  const emoji = categoryEmojis[activity.category];
  const colors = categoryColors[activity.category];

  const formattedDate = new Date(activity.date).toLocaleDateString('en-SG', {
    day: 'numeric',
    month: 'short',
  });

  return (
      
    <View style={styles.card}>
      
      <View style={styles.content}>
        <View style={[styles.iconContainer, { backgroundColor: colors.bg }]}>
          <Text style={styles.icon}>{emoji}</Text>
        </View>

        <View style={styles.body}>
          <View style={styles.headerCard}>
            <Text style={styles.name}>{activity.name}</Text>
            <Text style={styles.points}>+{activity.points}</Text>
          </View>

          <View style={styles.meta}>
            <Text style={[styles.category, { backgroundColor: colors.bg, color: colors.text }]}>
              {activity.category}
            </Text>
            <Text style={styles.date}>{formattedDate}</Text>
          </View>

          <View style={styles.actions}>
            <TouchableOpacity onPress={onEdit}>
              <Text style={styles.edit}>Edit</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={onDelete}>
              <Text style={styles.delete}>Delete</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </View>
  );
}
