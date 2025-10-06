import { View, Text, StyleSheet, Pressable } from 'react-native'
import React from 'react'
import { Avatar } from 'react-native-paper';
import { useRouter } from 'expo-router';

const ChatRoomItem = ({item}) => {

    const router = useRouter()



    const openMessageModal = ()=>{
        router.push({
            pathname:'/messageModal',
            params:{id:item.$id,name:item?.displayName}
        })
    }

  return (
    <Pressable onPress={openMessageModal} style={styles.conatiner}>
        <View style={{position:'relative'}}>
            <Avatar.Text size={50} label={item?.displayName.charAt(0).toUpperCase()} />
            <View style={{position:'absolute',right:0,bottom:0,width:13,height:13,backgroundColor:'green',borderRadius:10,borderWidth:1,borderColor:'white'}}/>
        </View>
        
        <View style={{flex:1}}>
            <Text style={{fontSize:15,fontWeight:'bold',textTransform:'uppercase'}}>{item?.displayName}</Text>
            <Text style={{color:'gray'}}>{item?.email}</Text>
        </View>
        <Text style={{fontSize:11,fontWeight:'bold',color:'gray'}}>14:28</Text>
    </Pressable>
  )
}

export default ChatRoomItem

const styles = StyleSheet.create({
    conatiner:{
        width:'100%',
        padding:10,
        flexDirection:'row',
        gap:10
    }
})