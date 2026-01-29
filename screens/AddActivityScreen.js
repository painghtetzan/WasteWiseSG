import React, { useState } from 'react';
import { View, Text, TextInput, Button, Alert, ActivityIndicator } from 'react-native';

// Arshadha
export default function AddActivityScreen({ navigation }) {
    const [activityName, setActivityName] = useState('');
    const [keyPillar, setKeyPillar] = useState('');
    const [points, setPoints] = useState('');
    const [loading, setLoading] = useState(false); // Arshadha: Prevent multiple clicks

    const handleAdd = () => {
        // Arshadha: Basic validation
        if (!activityName || !keyPillar || !points) {
            Alert.alert("Error", "Please fill in all fields");
            return;
        }

        setLoading(true); // Arshadha: Start loading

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
            setLoading(false);
            // Arshadha: Navigate back ONLY after user clicks OK
            Alert.alert(
                "Success",
                "Activity added successfully",
                [{ text: "OK", onPress: () => navigation.navigate("Home") }]
            );
        })
        .catch((error) => {
            setLoading(false);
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
                editable={!loading} // Arshadha: Disable while loading
            />

            <Text>Key Pillar:</Text>
            <TextInput
                style={{ borderWidth: 1, marginBottom: 10, padding: 5 }}
                value={keyPillar}
                onChangeText={setKeyPillar}
                editable={!loading}
            />

            <Text>Points:</Text>
            <TextInput
                style={{ borderWidth: 1, marginBottom: 20, padding: 5 }}
                value={points}
                onChangeText={setPoints}
                keyboardType="numeric"
                editable={!loading}
            />

            {loading ? (
                <ActivityIndicator size="large" color="#0000ff" />
            ) : (
                <Button title="Add Activity" onPress={handleAdd} />
            )}
        </View>
    );
}
