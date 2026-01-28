import React, { useState } from 'react';
import { View, Text, TextInput, Button, Alert } from 'react-native';

// Arshadha
export default function Add({ navigation }) {
    const [activityName, setActivityName] = useState('');
    const [keyPillar, setKeyPillar] = useState('');
    const [points, setPoints] = useState('');

    const handleAdd = () => {
        // Arshadha: Basic validation
        if (!activityName || !keyPillar || !points) {
            Alert.alert("Error", "Please fill in all fields");
            return;
        }

        // Arshadha: POST request to add activity
        fetch('https://c346-ca2-web.onrender.com/addactivity', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                activity_name: activityName,
                key_pillar: keyPillar,
                points: points
            }),
        })
        .then((response) => response.json())
        .then((json) => {
            Alert.alert("Success", "Activity added successfully");
            navigation.goBack();
        })
        .catch((error) => {
            console.error(error);
            Alert.alert("Error", "Failed to add activity");
        });
    };

    return (
        <View style={{ padding: 20, paddingTop: 50 }}>
            <Text>Activity Name:</Text>
            <TextInput 
                style={{ borderWidth: 1, marginBottom: 10, padding: 5 }}
                value={activityName}
                onChangeText={setActivityName}
            />

            <Text>Key Pillar:</Text>
            <TextInput 
                style={{ borderWidth: 1, marginBottom: 10, padding: 5 }}
                value={keyPillar}
                onChangeText={setKeyPillar}
            />

            <Text>Points:</Text>
            <TextInput 
                style={{ borderWidth: 1, marginBottom: 20, padding: 5 }}
                value={points}
                onChangeText={setPoints}
                keyboardType="numeric"
            />

            <Button title="Add Activity" onPress={handleAdd} />
        </View>
    );
}
