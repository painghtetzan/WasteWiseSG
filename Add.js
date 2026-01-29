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
import { ArrowLeft } from 'lucide-react-native';
import { CATEGORY_POINTS } from './components/TierSystem';
import { styles } from './styles'; // Using your centralized styles

const categories = ['Plastic', 'Paper', 'Food Waste', 'E-Waste', 'Reuse', 'Repair'];

const categoryEmojis = {
  'Plastic': '🥤',
  'Paper': '📄',
  'Food Waste': '🍎',
  'E-Waste': '📱',
  'Reuse': '♻️',
  'Repair': '🔧',
};

export default function AddActivityScreen({ onSave, onBack }) {
  const [name, setName] = useState('');
  const [category, setCategory] = useState('Plastic');
  const [notes, setNotes] = useState('');

  const onBack=()=>{
        navigation.navigate('/Home')
                    }   

  const handleSubmit = () => {
    if (!name.trim()) {
      Alert.alert('Validation Error', 'Please enter an activity name');
      return;
    }

    onSave({
      name: name.trim(),
      category,
      date: new Date().toISOString().split('T')[0],
      notes: notes.trim() || undefined,
    }, category);
  };

  return (
    <SafeAreaView style={styles.addContainer}>
      {/* Header */}
      <View style={styles.addHeader}>
        <TouchableOpacity onPress={onBack} style={styles.addBackBtn}>
          <ArrowLeft size={24} color="#2d6a4f" />
        </TouchableOpacity>
        <Text style={styles.addTitleText}>Add Activity</Text>
      </View>

      <ScrollView contentContainerStyle={styles.addScrollContent}>
        <View style={styles.addFormGroup}>
          <Text style={styles.addFormLabel}>Activity Name</Text>
          <TextInput
            style={styles.addFormInput}
            value={name}
            onChangeText={setName}
            placeholder="e.g., Brought reusable bag"
            placeholderTextColor="#9ca3af"
          />
        </View>

        <View style={styles.addFormGroup}>
          <Text style={styles.addFormLabel}>Category</Text>
          <View style={styles.addCategoryGrid}>
            {categories.map((cat) => (
              <TouchableOpacity
                key={cat}
                style={[
                  styles.addCategoryOption,
                  category === cat && styles.addCategoryOptionSelected
                ]}
                onPress={() => setCategory(cat)}
              >
                <Text style={styles.addCategoryEmoji}>{categoryEmojis[cat]}</Text>
                <Text style={[
                  styles.addCategoryName,
                  category === cat && styles.addCategoryNameSelected
                ]}>{cat}</Text>
              </TouchableOpacity>
            ))}
          </View>
          
          <View style={styles.addPointsInfo}>
            <Text style={styles.addPointsInfoLabel}>Points for this category:</Text>
            <Text style={styles.addPointsInfoValue}>+{CATEGORY_POINTS[category]}</Text>
          </View>
        </View>

        <View style={styles.addFormGroup}>
          <Text style={styles.addFormLabel}>Notes (Optional)</Text>
          <TextInput
            style={[styles.addFormInput, styles.addFormTextarea]}
            value={notes}
            onChangeText={setNotes}
            placeholder="Add any details..."
            placeholderTextColor="#9ca3af"
            multiline={true}
            numberOfLines={4}
            textAlignVertical="top"
          />
        </View>

        <TouchableOpacity style={styles.addSaveButton} onPress={handleSubmit}>
          <Text style={styles.addSaveButtonText}>Save Activity</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}