import React,{useState,useEffect} from "react"
import { View,Text,Image,TouchableOpacity,FlatList,StatusBar,TextInput, Button } from "react-native"
import { ActivityCard } from "./components/ActivityCard"
import Header from "./components/Header"
import { getCurrentTier,getNextTier,getNextTier,getProgressToNextTier } from "./components/TierSystem"
let originalData = []
let testdata = [
    {
        "id": 1,
        "name": "test",
        "category": "Plastic",
        "points": 10,
        "date": "2025-01-29T00:00:00.000Z",
        "notes": null,
        "created_at": "2026-01-29T14:30:43.000Z"
    }
]
export default function Home({navigation}){

    const url = 'https://c346-ca2-web.onrender.com/allactivities'
    const [data,setData] = useState([])
    const [totalPoints, setTotalPoints] = useState(0)
    const [currentTier,setCurrentTier] = getCurrentTier()
    const [nextTier,setNextTier] = getNextTier()
    const  [progressToNextTier,setProgressToNextTier] = getProgressToNextTier()

    // Arshadha
    useEffect(() => {
        console.log("home mounted")
        calculateTotalPoints()


        
        const unsubscribe = navigation.addListener('focus', () => {
            fetch(url
            ).then((response)=>{
                console.log("home focused")
                return response.json()
                
            }).then((myJson)=>{
                setData(myJson)
                originalData = myJson
            })
            //Ka Seng
            
        });
      
        
        
        return unsubscribe;
    }, [navigation]);

      const fetchData = async () => {
    try {
        console.log("Attempting to connect to Render...");
        const response = await fetch('https://c346-ca2-web.onrender.com/allactivities', {
            method: 'GET',
            headers: {
                'Accept': 'application/json',
                'Content-Type': 'application/json',
            },
        });

        const myJson = await response.json();
        console.log("Success! Data received:", myJson);
        setData(myJson);
    } catch (error) {
        
        console.log("Detailed Error Object:", JSON.stringify(error, null, 2));
        console.error("The Message:", error.message);
    }
};

fetchData()

    const renderItem=({item,index})=>{
        return (
            // Miguel
            <TouchableOpacity onPress={
                ()=>{
                    navigation.navigate("Edit",{id:item.id,name:item.name,category:item.category,points:item.points})
                }
            }>
                
                <ActivityCard activity={item} onDelete={
                    ()=> {
                            Alert.alert(`Are you sure you want to delete "${item.name}"?`, '', [
                                {
                                    text: 'Yes', onPress: () => {
                                        fetch(`https://c346-ca2-web.onrender.com/deleteactivity/${item.id}`,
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
                } onEdit={
                    ()=>{
                    navigation.navigate("Edit",{activity:item})
                }
                }  />

            </TouchableOpacity>
        )
    }

    const filterItem=(text)=>{
        if(text!='') {
            let myFilteredData = originalData.filter((item) =>

            item.name.toLowerCase().includes(text.toLowerCase()));
            setData(myFilteredData);
        } else {
            setData(originalData);
        }}

    // Ka Seng
    const calculateTotalPoints = async () => {
    try {
        const response = await fetch('https://c346-ca2-web.onrender.com/allpoints');
        
        if (!response.ok) {
            throw new Error(`Server status: ${response.status}`);
        }

        const myJson = await response.json();
        console.log('Total points received:', myJson);

        if (myJson && myJson.length > 0) {
            setTotalPoints(myJson[0].points);
        }
    } catch (error) {
        
        console.error("NETWORK ERROR DETECTED:", error.message);
    }
};
        const navigateInSight=()=>{
            navigation.navigate("/InsightScreen",{activities:data})
        }
        
        

    return (
        <>
            <View >
                <StatusBar translucent={false} />
                <Header totalPoints={totalPoints} currentTier={currentTier} nextTier={nextTier} progress={progressToNextTier} onInsightsClick={navigateInSight} searchQuery="" />
                
                <FlatList data={data} renderItem={renderItem}  />
            </View>
        </>
    )
}
