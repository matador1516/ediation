import { View, Text, StyleSheet,FlatList, ActivityIndicator } from 'react-native'
import React from 'react'
import ChatRoomItem from '../../../component/chatRoomItem'
import { useList } from '../../../ContextApi/ContextApi'
import { getUsersList } from '../../../lib'




const chatlist = () => {
    
    const {userAuthProviderData} = useList()
    const data2 = [userAuthProviderData]
    const {data,isLoading} = getUsersList()
  

    
    //console.log(userAuthProviderData?.uid+" = " + data[0].id)
    

    
    if(isLoading) return <View style={[styles.container,{alignItems:'center',justifyContent:'center'}]}><ActivityIndicator/></View>



    return (
        <View style={styles.container}>
            {   
                data.length > 0 &&  userAuthProviderData?.uid &&
                <FlatList data={data} contentContainerStyle={{gap:5,marginVertical:20}} renderItem={({item,index})=>
                item.id !== userAuthProviderData?.uid && 
                <ChatRoomItem key={index} item={item} />} />
            }
        </View>
    )
}


export default chatlist


const styles = StyleSheet.create({
    container:{
        flex:1,
        backgroundColor:'white',
    }
})