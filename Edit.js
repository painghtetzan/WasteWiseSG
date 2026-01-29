import React, { useState } from 'react';
import {View, Text, TextInput, Button, Alert, ToastAndroid} from 'react-native';
import {Picker} from "@react-native-picker/picker";

// Miguel
export default function Add({ navigation, route }) {
    const [activity, setActivity] = useState(route.params.name);
    const [category, setCategory] = useState("TEMP");
    const [pts, setPoints] = useState(0);

    return (
        <View style={{ padding: 20, paddingTop: 50 }}>
            <Text>Activity Name:</Text>
            <TextInput
                style={{ borderWidth: 1, marginBottom: 10, padding: 5 }}
                value={activity}
                onChangeText={(text)=>setActivity(text)}
            />

            <Text>Category:</Text>
            <Picker style={{ borderWidth: 1, marginBottom: 10, padding: 5 }} onValueChange={
                (value)=> {setCategory(value)
                if (category === "TEMP") {
                    setPoints(50)
                } else if (category === "TEMP2") {
                    setPoints(45)
                }
            }} >
                <Picker.Item label="temp" value="temp" />
            </Picker>

            <Text>Points:</Text>
            <Text>{pts}</Text>
            <Button title='Update'
                    onPress={()=>{
                        if (!activity) {
                            Alert.alert("Error", `Activity field is empty.`);
                            return;
                        }

                        fetch(`https://c346-ca2-web.onrender.com/updateactivity/${route.params.id}`, {
                            method: 'PUT',
                            headers: {
                                'Content-Type': 'application/json',
                            },
                            body: JSON.stringify({
                                activity_name: activity,
                                category: category,
                                points: pts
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

