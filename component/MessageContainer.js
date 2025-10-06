import { View, Text,StyleSheet } from 'react-native'
import React from 'react'
import { Avatar } from 'react-native-paper'
import {format} from 'date-fns'

const MessageContainer = ({fromMe,item}) => {



  const formatDate = (timestamp) => {
    if (!timestamp) return '';
    return format(timestamp.toDate(), 'dd-MMM-yy h:mma');
  };

 

  return (
    <View style={[styles.container,{flexDirection:fromMe?'row-reverse':'row'}]}>
      { !fromMe &&<Avatar.Text backgroundColor={"#3A76F0"} size={35} label={item.reciverName.charAt(0).toUpperCase()} /> }
      <View style={[styles.messageContainer,{backgroundColor:fromMe?'#3A76F0':'#efefef'}]}>
        {
            !fromMe && 
        <Text style={[styles.usernameText,{textAlign:fromMe?'right':'left'}]}>{item.reciverName}</Text>
        }
        <Text style={[styles.messageText,{color:fromMe&&'white'}]}>{item.message}</Text>
        <Text style={[styles.messageTime,{textAlign:fromMe&&false?'left':'right',color:fromMe?'white':'gray'}]}>{formatDate(item.time)}</Text>
      </View>
    </View>
  )
}

export default MessageContainer


const styles = StyleSheet.create({
    container:{
        flexDirection:'row', 
        alignItems:'flex-start',
        gap:6,   
    },
    messageContainer:{
        maxWidth:'80%',
        padding:15,
        borderRadius:30,
        boxShadow:'rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.06) 0px 1px 2px 0px',
        gap:20,
    },
    messageText:{
        
        fontWeight:'600',
        fontSize:15,
        
    },
    messageTime:{
        fontSize:11,
        fontWeight:'bold',
        color:'gray',
        textAlign:'right'
    },
    usernameText:{
        fontSize:15,
        fontWeight:'bold',
        textTransform:'uppercase'
    }

})