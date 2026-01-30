import React,{useState,useEffect} from "react"
import { View,Text,Image,TouchableOpacity,FlatList,StatusBar,TextInput,Button,Alert,ToastAndroid} from "react-native"
import { ActivityCard } from "../components/ActivityCard"
import Header from "../components/Header"
import { getCurrentTier,getNextTier,getProgressToNextTier } from "../components/TierSystem"
import { getActivities, deleteActivity, allPoints } from "../services/api";

let originalData = []

export default function Home({navigation}){

    const url = 'https://c346-ca2-web.onrender.com/allactivities'
    const [data,setData] = useState([])
    const [totalPoints, setTotalPoints] = useState(0)
    const currentTier= getCurrentTier(totalPoints)
    const nextTier = getNextTier(totalPoints)
    const  progressToNextTier= getProgressToNextTier(totalPoints)

    // Arshadha
    useEffect(() => {
        console.log("home mounted");
        const fetchData = async () => {
            try {
                console.log("Attempting to connect to Render...");
                const data = await getActivities()
                console.log("Success! Data received:", data);
                setData(data);
                originalData = data;
            } catch (error) {
                console.error("Fetch error:", error.message);
            }
        };
        fetchData();
        calculateTotalPoints();
    }, [navigation]);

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
                                        deleteActivity()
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
            const data = await allPoints()
            console.log('Total points received:', data);

            if (data && data.length > 0) {
                setTotalPoints(data[0].points);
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
