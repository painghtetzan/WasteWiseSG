import React, { useState } from 'react';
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
import { styles } from '../styles'; 

const categories = ['Plastic', 'Paper', 'Food Waste', 'E-Waste', 'Reuse', 'Repair'];

const categoryEmojis = {
  'Plastic': '🥤', 'Paper': '📄', 'Food Waste': '🍎',
  'E-Waste': '📱', 'Reuse': '♻️', 'Repair': '🔧',
};

export default function EditActivityScreen({ activity, onUpdate, onDelete,navigation }) {
  const [name, setName] = useState(activity.name);
  const [category, setCategory] = useState(activity.category);
  const [notes, setNotes] = useState(activity.notes || '');

  const handleSubmit = () => {
    if (!name.trim()) {
      Alert.alert('Error', 'Please enter an activity name');
      return;
    }

    onUpdate({
      ...activity,
      name: name.trim(),
      category,
      notes: notes.trim() || undefined,
    });
  };
  const onBack=()=>{
    navigation.onBack()
  }
  const handleDelete = () => {
    Alert.alert(
      'Delete Activity',
      'Are you sure you want to delete this activity?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Delete', style: 'destructive', onPress: () => onDelete(activity.id) },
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