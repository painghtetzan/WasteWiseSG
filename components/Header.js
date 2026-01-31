import React from 'react';
import { View, Text, TouchableOpacity, TextInput } from 'react-native';
import { styles } from '../styles';
import { Search, TrendingUp, Plus } from 'lucide-react-native';

export default function Header({
  activities,
  currentTier,
  nextTier,
  progress,
  onInsightsClick,
  searchQuery,
  setSearchQuery,
}) {

  const totalPoints = activities.reduce((sum, activity) => sum + activity.points, 0);
  
  return (
    <View style={styles.header}>
      {/* Top row */}
      <View style={styles.headerTop}>
        <Text style={styles.headerTitle}>WasteWise SG</Text>

        {/* arshadha - Removed Add button, moved to Home screen bottom */}
        <TouchableOpacity onPress={onInsightsClick} style={styles.iconButton}>
          <TrendingUp size={20} color="#2d6a4f" />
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
        <Search
          size={16}
          color="#9ca3af"
          style={styles.searchIcon}
        />
        <TextInput
          style={styles.searchInput}
          value={searchQuery}
          onChangeText={setSearchQuery}
          placeholder="Search activities..."
          placeholderTextColor="#9ca3af"
        />
      </View>
    </View>
  );
}
