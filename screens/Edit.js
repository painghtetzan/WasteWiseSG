import React, { useState } from 'react';
// arshadha - Removed ToastAndroid, using Alert for delete feedback
import { 
  View, 
  Text, 
  TextInput, 
  TouchableOpacity, 
  ScrollView, 
  SafeAreaView,
  Alert
} from 'react-native';
import { ArrowLeft, Trash2 } from 'lucide-react-native';
import { CATEGORY_POINTS } from '../components/TierSystem';
import { updateActivity, deleteActivity } from '../services/api';
import { styles } from '../styles'; 

const categories = ['Plastic', 'Paper', 'Food Waste', 'E-Waste', 'Reuse', 'Repair'];

const categoryEmojis = {
  'Plastic': '🥤', 'Paper': '📄', 'Food Waste': '🍎',
  'E-Waste': '📱', 'Reuse': '♻️', 'Repair': '🔧',
};

// arshadha - Refactored Edit screen to use route parameters and direct API calls
export default function EditActivityScreen({ route, navigation }) {
  const { activity } = route.params;
  const [name, setName] = useState(activity.name);
  const [category, setCategory] = useState(activity.category);
  const [notes, setNotes] = useState(activity.notes || '');

  const handleSubmit = async () => {
    if (!name.trim()) {
      Alert.alert('Error', 'Please enter an activity name');
      return;
    }

    // arshadha - Using API service for update functionality
    try {
      const activityData = {
        name: name.trim(),
        category,
        points: CATEGORY_POINTS[category], 
        date: activity.date, // arshadha - Added missing date field
        notes: notes.trim() || null, // arshadha - Changed undefined to null
      };
      
      console.log("Updating activity:", activityData);
      const result = await updateActivity(activity.id, activityData);
      console.log("Update result:", result);
      
      Alert.alert('Success', `Activity "${name}" updated successfully`);
      navigation.goBack();
    } catch (error) {
      console.error('Update error:', error);
      Alert.alert('Error', `Could not update activity: ${error.message}`);
    }
  };

  const onBack = () => {
    // arshadha - Fixed navigation from onBack() to goBack()
    navigation.goBack();
  }

  const handleDelete = () => {
    Alert.alert(
      'Delete Activity',
      'Are you sure you want to delete this activity?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Delete', 
          style: 'destructive', 
          // arshadha - Using API service for delete functionality
          onPress: async () => {
            try {
              console.log("Deleting activity:", activity.id);
              const result = await deleteActivity(activity.id);
              console.log("Delete result:", result);
              
              Alert.alert('Success', `Activity "${activity.name}" deleted successfully`);
              navigation.goBack();
            } catch (error) {
              console.error('Delete error:', error);
              Alert.alert('Error', `Could not delete activity: ${error.message}`);
            }
          }
        },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.editContainer}>
      {/* Header */}
      <View style={styles.editHeader}>
        <TouchableOpacity onPress={onBack} style={styles.editBackBtn}>
          <ArrowLeft size={24} color="#2d6a4f" />
        </TouchableOpacity>
        <Text style={styles.editTitleText}>Edit Activity</Text>
      </View>

      <ScrollView contentContainerStyle={styles.editScrollContent}>
        {/* Name Input */}
        <View style={styles.editFormGroup}>
          <Text style={styles.editFormLabel}>Activity Name</Text>
          <TextInput
            style={styles.editFormInput}
            value={name}
            onChangeText={setName}
            placeholder="e.g., Brought reusable bag"
          />
        </View>

        {/* Category Selector */}
        <View style={styles.editFormGroup}>
          <Text style={styles.editFormLabel}>Category</Text>
          <View style={styles.editCategoryGrid}>
            {categories.map((cat) => (
              <TouchableOpacity
                key={cat}
                style={[
                  styles.editCategoryOption,
                  category === cat && styles.editCategoryOptionSelected
                ]}
                onPress={() => setCategory(cat)}
              >
                <Text style={styles.editCategoryEmoji}>{categoryEmojis[cat]}</Text>
                <Text style={[
                  styles.editCategoryName,
                  category === cat && styles.editCategoryNameSelected
                ]}>{cat}</Text>
              </TouchableOpacity>
            ))}
          </View>
          
          <View style={styles.editPointsInfo}>
            <Text style={styles.editPointsInfoLabel}>Points for this category:</Text>
            <Text style={styles.editPointsInfoValue}>+{CATEGORY_POINTS[category]}</Text>
          </View>
        </View>

        {/* Notes Input */}
        <View style={styles.editFormGroup}>
          <Text style={styles.editFormLabel}>Notes (Optional)</Text>
          <TextInput
            style={[styles.editFormInput, styles.editFormTextarea]}
            value={notes}
            onChangeText={setNotes}
            placeholder="Add any details..."
            multiline={true}
            numberOfLines={4}
            textAlignVertical="top"
          />
        </View>

        {/* Date Display (Read Only) */}
        <View style={styles.editFormGroup}>
          <Text style={styles.editFormLabel}>Date Logged</Text>
          <View style={styles.editDateDisplay}>
            <Text style={styles.editDateText}>
              {new Date(activity.date).toLocaleDateString('en-SG', {
                day: 'numeric', month: 'long', year: 'numeric',
              })}
            </Text>
          </View>
        </View>

        {/* Footer Buttons */}
        <View style={styles.editFooter}>
          <TouchableOpacity style={styles.editSaveButton} onPress={handleSubmit}>
            <Text style={styles.editSaveButtonText}>Update Activity</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.editDeleteButton} onPress={handleDelete}>
            <Trash2 size={18} color="#dc2626" />
            <Text style={styles.editDeleteButtonText}>Delete Activity</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}