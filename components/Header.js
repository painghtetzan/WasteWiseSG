import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { styles } from '../styles';


import { MaterialIcons } from '@expo/vector-icons';

export default function Header({
  totalPoints,
  currentTier,
  nextTier,
  progress,
  onInsightsClick,
  searchQuery,
  setSearchQuery,
}) {
  return (
    <View style={styles.header}>
      {/* Top row */}
      <View style={styles.headerTop}>
        <Text style={styles.headerTitle}>WasteWise SG</Text>

        <TouchableOpacity onPress={onInsightsClick} style={styles.iconButton}>
          <MaterialIcons name="trending-up" size={20} color="#2d6a4f" />
        </TouchableOpacity>
      </View>

      {/* Tier card */}
      <View style={styles.tierCard}>
        <View style={styles.tierInfo}>
          <View style={styles.tierLeft}>
            <Text style={styles.tierIcon}>{currentTier.icon}</Text>

            <View>
              <Text style={styles.tierName}>{currentTier.name}</Text>
              <Text style={styles.tierLevel}>
                Level {currentTier.level}
              </Text>
            </View>
          </View>

          <View style={styles.tierPoints}>
            <Text style={styles.pointsNumber}>{totalPoints}</Text>
            <Text style={styles.pointsLabel}>points</Text>
          </View>
        </View>

        {/* Progress */}
        {nextTier ? (
          <View style={styles.progressContainer}>
            <View style={styles.progressBar}>
              <View
                style={[
                  styles.progressFill,
                  { width: `${progress}%` },
                ]}
              />
            </View>

            <Text style={styles.progressText}>
              {nextTier.minPoints - totalPoints} points to {nextTier.name}
            </Text>
          </View>
        ) : (
          <Text style={styles.maxLevel}>🎉 Max level reached!</Text>
        )}
      </View>

      {/* Search */}
      <View style={styles.searchContainer}>
        <MaterialIcons
          name="search"
          size={16}
          color="#9ca3af"
          style={styles.searchIcon}
        />
        <Text
          style={styles.searchInput}
          onPress={() => {}}
        >
          {searchQuery || 'Search activities...'}
        </Text>
      </View>
    </View>
  );
}
