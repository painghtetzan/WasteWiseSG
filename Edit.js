import React, { useState } from 'react';
import {View, Text, TextInput, Button, Alert, ToastAndroid} from 'react-native';

// Miguel
export default function Edit({ navigation, route }) {
    const [activityName, setActivityName] = useState(route.params.name);
    const [keyPillar, setKeyPillar] = useState(route.params.pillar);
    const [points, setPoints] = useState(route.params.pts);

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
            <Button title='Update'
                    onPress={()=>{
                        if (!activityName || !keyPillar || !points) {
                            Alert.alert("Error", "Please fill in all fields");
                            return;
                        }

                        fetch(`https://c346-ca2-web.onrender.com/updateactivity/${route.params.id}`, {
                            method: 'PUT',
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
                                Alert.alert("Success", `${activityName} updated successfully`);
                                navigation.navigate("Home");
                            })
                            .catch((error) => {
                                console.error(error);
                                Alert.alert("Error", `Failed to update ${activityName}`);
                            });
                        }
                    }
            />
            <Text> </Text>
            <Button title='Delete'
                    onPress={()=> {
                        Alert.alert(`Are you sure you want to delete "${activityName}"?`, '', [
                            {
                                text: 'Yes', onPress: () => {
                                    fetch(`https://c346-ca2-web.onrender.com/deleteactivity/${route.params.id}`,
                                        {
                                            method: 'DELETE',
                                        }
                                    )
                                        .then(res => {
                                            return res.json()
                                        })
                                        .then((JSON) => {
                                            ToastAndroid.show(JSON.message, ToastAndroid.SHORT);
                                            navigation.navigate('Home');
                                        })
                                }
                            },
                            {text: 'No'}
                        ])
                    }
                    }
            />
            <Text> </Text>
            <Button title='Back' onPress={()=> {
                Alert.alert('Are you sure you want to go back?', '', [
                    {
                        text: 'Yes', onPress: () => {
                            navigation.navigate('Home');
                        }
                    },
                    {text: 'No'}
                ])
            }
            }
            />
        </View>
    );
}

