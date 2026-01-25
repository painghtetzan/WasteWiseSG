import React,{useState,useEffect} from "react"
import { View,Text,Image,TouchableOpacity,FlatList,StatusBar,TextInput } from "react-native"

let originalData = []

export default function Home({navigation}){

    const url = 'https://c346-ca2-web.onrender.com/allactivities'
    const [data,setData] = useState([])

    useEffect(()=>{
        fetch(url).then((response)=>{
            return response.json()
        }).then((myJson)=>{
            setData(myJson)
            originalData = myJson
        })
    },[])

    const renderItem=({item,index})=>{
        return (
            <TouchableOpacity>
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
        }
        else {
        setData(originalData);
        }}

    const TableHeader=()=>{
        return (
            <View style={{paddingTop:5,display:"flex",flexDirection:"row"}}>
                    <View style={{width:'33%',borderWidth:1}}><Text>Activity Name</Text></View>
                    <View style={{width:'33%',borderWidth:1}}><Text>Key Piller</Text></View>
                    <View style={{width:'33%',borderWidth:1}}><Text>Points</Text></View>
            </View>
        )
    }    
    return (
        <>
            <View style={{flex:1,paddingTop:50}}>
                <StatusBar translucent={false} />
                <TextInput onChangeText={text=>filterItem(text)} style={{borderWidth:1,margin:10}} />
                <TableHeader />
                <FlatList data={data} renderItem={renderItem} />
            </View>
        </>
    )
}