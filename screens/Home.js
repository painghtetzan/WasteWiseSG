import React,{useState,useEffect} from "react"
// arshadha - Added Alert import for delete functionality
import { View,Text,Image,TouchableOpacity,FlatList,StatusBar,TextInput,Button,Alert} from "react-native"
import { ActivityCard } from "../components/ActivityCard"
import Header from "../components/Header"
import { getCurrentTier,getNextTier,getProgressToNextTier } from "../components/TierSystem"
import { getActivities, deleteActivity, allPoints } from "../services/api";
// arshadha - Added Plus icon from lucide-react-native for Add button
import { Plus } from 'lucide-react-native';

let originalData = []

export default function Home({navigation}){

    const url = 'https://c346-ca2-web.onrender.com/allactivities'
    const [data,setData] = useState([])
    // arshadha - Added search state for functional search bar
    const [searchQuery, setSearchQuery] = useState('')
    const [totalPoints, setTotalPoints] = useState(0)
    const currentTier= getCurrentTier(totalPoints)
    const nextTier = getNextTier(totalPoints)
    const  progressToNextTier= getProgressToNextTier(totalPoints)

    // arshadha - Moved fetchData outside useEffect so it can be used in delete function
    const fetchData = async () => {
        try {
            console.log("Attempting to connect to Render...");
            const data = await getActivities()
            console.log("Success! Data received:", data);
            
            // arshadha - Added safety check for API response
            if (data && Array.isArray(data)) {
                setData(data);
                originalData = data;
            } else {
                console.warn("API returned invalid data, using empty array");
                setData([]);
                originalData = [];
            }
        } catch (error) {
            console.error("Fetch error:", error.message);
            // arshadha - Set empty array on error to prevent crashes
            setData([]);
            originalData = [];
        }
    };

    // Arshadha
    useEffect(() => {
        console.log("home mounted");
        fetchData();
        calculateTotalPoints();

        const unsubscribe = navigation.addListener('focus', () => {
            console.log("home focused - refreshing data");
            fetchData();
            calculateTotalPoints();
        });

        return unsubscribe;
      }, [navigation]);

      // Update search when searchQuery changes
      // arshadha - Added useEffect for real-time search filtering
      useEffect(() => {
        filterItem(searchQuery);
      }, [searchQuery]);

    const renderItem=({item,index})=>{
        // arshadha - Added safety check to prevent undefined errors
        if (!item || !item.name) {
            return null; // Skip rendering if item is invalid
        }
        
        return (
            <ActivityCard 
                activity={item} 
                onDelete={() => {
                    Alert.alert(
                        `Are you sure you want to delete "${item.name}"?`, 
                        '', 
                        [
                            {
                                text: 'Yes', 
                                onPress: async () => {
                                    try {
                                        const result = await deleteActivity(item.id);
                                        Alert.alert('Success', `Activity "${item.name}" deleted successfully`);
                                        // Refresh data
                                        fetchData();
                                        calculateTotalPoints();
                                    } catch (error) {
                                        console.error('Delete error:', error);
                                        Alert.alert('Error', 'Could not delete activity');
                                    }
                                }
                            },
                            {text: 'No'}
                        ]
                    );
                }} 
                onEdit={() => {
                    navigation.navigate("Edit",{activity:item});
                }}
            />
        )
    }

    const filterItem=(text)=>{
        // arshadha - Fixed search functionality with proper state management
        setSearchQuery(text);
        if(text!='') {
            let myFilteredData = originalData.filter((item) =>
            item.name.toLowerCase().includes(text.toLowerCase()));
            setData(myFilteredData);
        } else {
            setData(originalData);
        }
    }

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
        // arshadha - Fixed navigation path from "/InsightScreen" to "InsightScreen"
        navigation.navigate("InsightScreen",{activities:data})
    }

    return (
        <>
            <View style={{flex: 1}}>
                <StatusBar translucent={false} />
                <Header 
                    totalPoints={totalPoints} 
                    currentTier={currentTier} 
                    nextTier={nextTier} 
                    progress={progressToNextTier} 
                    onInsightsClick={navigateInSight}
                    // arshadha - Added search functionality props
                    searchQuery={searchQuery}
                    setSearchQuery={setSearchQuery}
                />
                
                <FlatList data={data} renderItem={renderItem}  />
                
                {/* arshadha - Added Add button at bottom of screen with text */}
                <View style={{padding: 20, paddingBottom: 30}}>
                    <TouchableOpacity 
                        style={{
                            backgroundColor: '#2d6a4f',
                            padding: 15,
                            borderRadius: 12,
                            flexDirection: 'row',
                            alignItems: 'center',
                            justifyContent: 'center',
                            shadowColor: '#000',
                            shadowOffset: { width: 0, height: 2 },
                            shadowOpacity: 0.1,
                            shadowRadius: 4,
                            elevation: 3,
                        }}
                        onPress={() => navigation.navigate('Add')}
                    >
                        <Plus size={20} color="#fff" />
                        <Text style={{
                            color: '#fff',
                            fontSize: 16,
                            fontWeight: '600',
                            marginLeft: 8,
                        }}>
                            Add Activity
                        </Text>
                    </TouchableOpacity>
                </View>
            </View>
        </>
    )
}
