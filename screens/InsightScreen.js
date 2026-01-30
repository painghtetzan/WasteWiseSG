import React from 'react';
// arshadha - Fixed back button navigation issue
import { View, Text, ScrollView, TouchableOpacity, SafeAreaView } from 'react-native';
import { ArrowLeft, Trophy, Award, Target } from 'lucide-react-native';
import { getCurrentTier, TIERS} from '../components/TierSystem'
import { styles } from '../styles';

const categoryEmojis = {
  'Plastic': '🥤', 'Paper': '📄', 'Food Waste': '🍎',
  'E-Waste': '📱', 'Reuse': '♻️', 'Repair': '🔧',
  'Glass': '🍸', 'Metal': '⚒️', 'Fabric': '🧵',
};

export default function InsightsScreen({navigation,route }) {
    const activities = route.params.activities
  const totalPoints = activities.reduce((sum, activity) => sum + activity.points, 0);
  const currentTier = getCurrentTier(totalPoints);
  const currentTierIndex = TIERS.indexOf(currentTier);
  const categoryData = activities.reduce((acc, activity) => {
    acc[activity.category] = (acc[activity.category] || 0) + activity.points;
    return acc;
  }, {});
  const sortedCategories = Object.entries(categoryData).sort((a, b) => b[1] - a[1]);

  const onBack=()=>{
    // arshadha - Fixed navigation from onBack() to goBack()
    navigation.goBack()
  }

  return (
    <SafeAreaView style={styles.insightsContainer}>
      <View style={styles.insightsHeader}>
        <TouchableOpacity onPress={onBack} style={styles.insightsBackBtn}>
          <ArrowLeft size={24} color="#2d6a4f" />
        </TouchableOpacity>
        <Text style={styles.insightsTitleText}>Sustainability Insights</Text>
      </View>

      <ScrollView contentContainerStyle={styles.insightsScrollContent}>
        {/* Stats Grid */}
        <View style={styles.insightsStatsGrid}>
          <View style={[styles.insightsStatCard, { backgroundColor: '#e8f5e3' }]}>
            <View style={styles.insightsStatHeader}>
              <Award size={16} color="#2d6a4f" />
              <Text style={styles.insightsStatLabel}>Total Points</Text>
            </View>
            <Text style={styles.insightsStatValue}>{totalPoints}</Text>
          </View>

          <View style={[styles.insightsStatCard, { backgroundColor: '#e3f2fd' }]}>
            <View style={styles.insightsStatHeader}>
              <Target size={16} color="#1565c0" />
              <Text style={styles.insightsStatLabel}>Activities</Text>
            </View>
            <Text style={styles.insightsStatValue}>{activities.length}</Text>
          </View>
        </View>

        {/* Big Tier Circle Display */}
        <View style={styles.insightsBigCard}>
          <Text style={styles.insightsTierIconLarge}>{currentTier.icon}</Text>
          <Text style={styles.insightsTierNameLarge}>{currentTier.name}</Text>
          <Text style={styles.insightsTierSubtext}>Level {currentTierIndex + 1} of {TIERS.length}</Text>
        </View>

        {/* Tier Roadmap */}
        <View style={styles.insightsBigCard}>
          <View style={styles.insightsRow}>
            <Trophy size={20} color="#2d6a4f" />
            <Text style={styles.insightsSectionTitle}>Milestones</Text>
          </View>
          {TIERS.map((tier) => {
            const isUnlocked = totalPoints >= tier.minPoints;
            const isCurrent = tier.name === currentTier.name;
            return (
              <View key={tier.name} style={[styles.insightsTierRow, isCurrent && styles.insightsTierRowActive]}>
                <Text style={styles.insightsTierRowEmoji}>{tier.icon}</Text>
                <View style={{ flex: 1 }}>
                  <Text style={styles.insightsTierRowName}>{tier.name}</Text>
                  <Text style={styles.insightsTierRowPoints}>{tier.minPoints} pts needed</Text>
                </View>
                {isCurrent ? <Text style={styles.insightsCurrentTag}>Current</Text> : 
                 isUnlocked ? <Text>✅</Text> : <Text>🔒</Text>}
              </View>
            );
          })}
        </View>

        {/* Category Progress */}
        <View style={styles.insightsBigCard}>
          <Text style={styles.insightsSectionTitle}>Impact by Category</Text>
          {sortedCategories.map(([category, pts]) => {
            const percentage = Math.min((pts / (sortedCategories[0][1] || 1)) * 100, 100);
            return (
              <View key={category} style={styles.insightsProgressItem}>
                <View style={styles.insightsProgressLabels}>
                  <Text>{categoryEmojis[category]} {category}</Text>
                  <Text style={{ fontWeight: 'bold' }}>{pts}</Text>
                </View>
                <View style={styles.insightsProgressBarBg}>
                  <View style={[styles.insightsProgressBarFill, { width: `${percentage}%` }]} />
                </View>
              </View>
            );
          })}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}