import { View, Text, Pressable,StyleSheet, TouchableWithoutFeedback, Keyboard, KeyboardAvoidingView, Platform, FlatList } from 'react-native'
import React, { useLayoutEffect } from 'react'
import { useRouter,useNavigation } from 'expo-router'
import { messageList } from '../../data'
import MessageContainer from '../../component/MessageContainer'
import MessageInput from '../../component/messageInput'
import { getMessageList } from '../../lib'
import { useList } from '../../ContextApi/ContextApi'

const messageModal = () => {

    const router = useRouter()
    const navigation = useNavigation()
    const {data:getMassage} = getMessageList({value:['zfp9hvhQDIFeNuT07RA8','pprfVLsf3oYRP4QS8KtFQLjIztf1']})
    const {userAuthProviderData} = useList()
    //console.log(userAuthProviderData?.uid)
    //console.log(getMassage)
    useLayoutEffect(()=>{
      navigation.setOptions({
        title:'matador'
      })
    },[navigation])  
    const filterMyMessage = (id)=>{
        if(id === userAuthProviderData?.uid){
          return true
        }else{
          return false
        }
    }


    // request messages from firebase
   // console.log(getMassage)
    

  return (
    
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <View style={styles.container}>
            <View style={styles.topContainer}>
              <FlatList
              data={getMassage}
              renderItem={({item,index})=><MessageContainer item={item} fromMe={()=>filterMyMessage(item.sender)} />}
              />
            </View>
            <View style={StyleSheet.BottomContainer}>
              <MessageInput/>
            </View>
        </View>
      </TouchableWithoutFeedback>
    
  )
}

export default messageModal


const styles = StyleSheet.create({
  container:{
    flex:1,
    backgroundColor:'white',
    
  },
  topContainer:{
    flex:1,
    padding:10,
    gap:15
  },
  BottomContainer:{
    
  }
})