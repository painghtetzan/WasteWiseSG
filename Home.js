import React,{useState,useEffect} from "react"
import { View,Text,Image,TouchableOpacity,FlatList,StatusBar,TextInput, Button } from "react-native"

let originalData = []

export default function Home({navigation}){

    const url = 'https://c346-ca2-web.onrender.com/allactivities'
    const [data,setData] = useState([])
    const [totalPoints, setTotalPoints] = useState(0)

    // Arshadha
    useEffect(() => {
        const unsubscribe = navigation.addListener('focus', () => {
            fetch(url).then((response)=>{
                return response.json()
            }).then((myJson)=>{
                setData(myJson)
                originalData = myJson
            })
            // Ka Seng
            calculateTotalPoints()
        });

        return unsubscribe;
    }, [navigation]);

    const renderItem=({item,index})=>{
        return (
            // Miguel
            <TouchableOpacity onPress={
                ()=>{
                    navigation.navigate("Edit",{id:item.id,name:item.activity_name,pillar:item.key_pillar,pts:item.points})
                }
            }>
                <View style={{display:"flex",flexDirection:"row"}}>
                    <View style={{width:'33%',borderWidth:1}}><Text>{item.activity_name}</Text></View>
                    <View style={{width:'33%',borderWidth:1}}><Text>{item.key_pillar}</Text></View>
                    <View style={{width:'33%',borderWidth:1}}><Text>{item.points}</Text></View>
                </View>
            </TouchableOpacity>
        )
    }

    const filterItem=(text)=>{
        if(text!='') {
            let myFilteredData = originalData.filter((item) =>

            item.activity_name.toLowerCase().includes(text.toLowerCase()));
            setData(myFilteredData);
        } else {
            setData(originalData);
        }}

    // Ka Seng
    const calculateTotalPoints = () => {
        fetch('https://c346-ca2-web.onrender.com/allpoints').then((response)=>{
            return response.json()
        }).then((myJson)=>{
            const total = myJson.reduce(
                (sum, item) => sum + Number(item.points),
                0
            )
            setTotalPoints(total)
        })
    }

    const TableHeader=()=>{
        return (
            <View style={{paddingTop:5,display:"flex",flexDirection:"row"}}>
                    <View style={{width:'33%',borderWidth:1}}><Text>Activity Name</Text></View>
                    <View style={{width:'33%',borderWidth:1}}><Text>Key Pillar</Text></View>
                    <View style={{width:'33%',borderWidth:1}}><Text>Points</Text></View>
            </View>
        )
    }    

    return (
        <>
            <View style={{flex:1,paddingTop:50}}>
                <StatusBar translucent={false} />
                {/* Arshadha */}
                <Button title="Add Activity" onPress={() => navigation.navigate("Add")} /> 
                <TextInput onChangeText={text=>filterItem(text)} style={{borderWidth:1,margin:10}} />
                {/*Ka Seng*/}
                <Text style={{ margin: 10, fontWeight: "bold" }}>
                    Total Points: {totalPoints}
                </Text>
                <TableHeader />
                <FlatList data={data} renderItem={renderItem} />
            </View>
        </>
    )
}
