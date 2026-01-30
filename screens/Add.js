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
import { CATEGORY_POINTS } from '../components/TierSystem';
import { addActivity } from '../services/api';
import { styles } from '../styles';

// Define categories and emojis consistently (same as Edit screen)
const categories = ['Plastic', 'Paper', 'Food Waste', 'E-Waste', 'Reuse', 'Repair'];

const categoryEmojis = {
    'Plastic': '🥤', 'Paper': '📄', 'Food Waste': '🍎',
    'E-Waste': '📱', 'Reuse': '♻️', 'Repair': '🔧',
};

// Update the component to accept navigation and route props
export default function Add({ navigation, route }) {
    const [name, setName] = useState('');
    const [category, setCategory] = useState('Plastic');
    const [notes, setNotes] = useState('');

    // Get refreshActivities from route params or navigation state
    const refreshActivities = route.params?.refreshActivities || navigation.getState()?.refreshActivities;

    const handleSubmit = async () => {
        if (!name.trim()) {
            Alert.alert('Error', 'Please enter an activity name');
            return;
        }

        try {
            const activityData = {
                name: name.trim(),
                category,
                points: CATEGORY_POINTS[category],
                date: new Date().toISOString().split('T')[0],
                notes: notes.trim() || undefined,
            };

            await addActivity(activityData);

            // Call refreshActivities if it exists
            if (refreshActivities) {
                await refreshActivities();
            }

            navigation.goBack();
        } catch (error) {
            console.error('Add error:', error);
            Alert.alert('Error', 'Could not save activity');
        }
    };

    return (
        <SafeAreaView style={styles.addContainer}>
            {/* Header - using add styles */}
            <View style={styles.addHeader}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.addBackBtn}>
                    <ArrowLeft size={24} color="#2d6a4f" />
                </TouchableOpacity>
                <Text style={styles.addTitleText}>Add New Activity</Text>
            </View>

            <ScrollView contentContainerStyle={styles.addScrollContent}>
                {/* Name Input */}
                <View style={styles.addFormGroup}>
                    <Text style={styles.addFormLabel}>Activity Name</Text>
                    <TextInput
                        style={styles.addFormInput}
                        value={name}
                        onChangeText={setName}
                        placeholder="e.g., Brought reusable bag"
                    />
                </View>

                {/* Category Selector */}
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

                {/* Notes Input */}
                <View style={styles.addFormGroup}>
                    <Text style={styles.addFormLabel}>Notes (Optional)</Text>
                    <TextInput
                        style={[styles.addFormInput, styles.addFormTextarea]}
                        value={notes}
                        onChangeText={setNotes}
                        placeholder="Add any details..."
                        multiline={true}
                        numberOfLines={4}
                        textAlignVertical="top"
                    />
                </View>

                {/* Date Info */}
                <View style={styles.addFormGroup}>
                    <Text style={styles.addFormLabel}>Date</Text>
                    <View style={[styles.addFormInput, { backgroundColor: '#f9fafb' }]}>
                        <Text style={{ color: '#374151' }}>
                            {new Date().toLocaleDateString('en-SG', {
                                day: 'numeric', month: 'long', year: 'numeric',
                            })}
                        </Text>
                    </View>
                </View>

                {/* Footer Button */}
                <View style={{ marginTop: 20 }}>
                    <TouchableOpacity style={styles.addSaveButton} onPress={handleSubmit}>
                        <Text style={styles.addSaveButtonText}>Save Activity</Text>
                    </TouchableOpacity>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}