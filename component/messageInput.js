import { View,StyleSheet, TextInput, Pressable } from 'react-native'
import React, { useState } from 'react'
import Feather from '@expo/vector-icons/Feather';
import { useLocalSearchParams } from 'expo-router';
import { useList } from '../ContextApi/ContextApi';
import { serverTimestamp } from 'firebase/firestore';
import { insertMessage } from '../lib';


const MessageInput = () => {

    const [message,setMessage] = useState('')
    const {userAuthProviderData} = useList()
    const {id,name} = useLocalSearchParams()
    const {mutate:addMessage} = insertMessage()
  
    const sendMessage = async()=>{
        const messageList = {
            messageId:userAuthProviderData.uid+id,
            sender:userAuthProviderData.uid,
            reciver:id,
            message:message,
            time:serverTimestamp(),
            senderName:userAuthProviderData.displayName,
            reciverName:name
        }
        
        await addMessage(messageList)
        await setMessage('')
    }

  return (
    <View style={styles.container}>
        <View style={styles.inputContainer}>
            <TextInput value={message} onChangeText={setMessage} style={styles.input} placeholder='messsage'/>
        </View>
        <Pressable onPress={sendMessage} style={styles.sendBtn}>
            <Feather name="send" size={24} color="white" />
        </Pressable>
    </View>
  )
}

export default MessageInput


const styles = StyleSheet.create({
    container:{
        flexDirection:'row',
        paddingHorizontal:10,
        paddingVertical:15,
        gap:10,
        paddingBottom:50
    },
    inputContainer:{
        flex:1,
        justifyContent:'center',
        boxShadow:'rgba(0, 0, 0, 0.02) 0px 1px 3px 0px, rgba(27, 31, 35, 0.15) 0px 0px 0px 1px',
        borderRadius:50
    },
    input:{
        width:'90%',
        height:40,
        marginLeft:10
    },
    sendBtn:{
        width:50,
        height:50,
        backgroundColor:'#3A76F0',
        borderRadius:50,
        alignItems:'center',
        justifyContent:'center'
    },

})