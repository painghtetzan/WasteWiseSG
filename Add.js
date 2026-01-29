import React, { useState } from 'react';
import { View, Text, TextInput, Button, Alert } from 'react-native';

// Arshadha
export default function Add({ navigation }) {
    const [activityName, setActivityName] = useState('');
    const [category, setCategory] = useState('');
    const [points, setPoints] = useState('');

    const handleAdd = () => {
     
        if (!activityName || !category || !points) {
            Alert.alert("Error", "Please fill in all fields");
            return;
        }

        fetch('https://c346-ca2-web.onrender.com/addactivity', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                activity_name: activityName,
                category: category,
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

            <Text>Category:</Text>
            <TextInput 
                style={{ borderWidth: 1, marginBottom: 10, padding: 5 }}
                value={category}
                onChangeText={setCategory}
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

