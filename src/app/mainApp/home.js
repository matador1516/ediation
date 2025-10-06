import { View, Text, TouchableWithoutFeedback, Keyboard,StyleSheet, Button } from 'react-native'
import React from 'react'
import { auth } from '../../../firebase'
import { Redirect } from 'expo-router'
import { insertUser } from '../../../lib'
import { useList } from '../../../ContextApi/ContextApi'

const home = () => {

  const {mutate:addUser} = insertUser()
  const {userAuthProviderData} = useList()
  
  const logOut = ()=>{
    auth.signOut()
  }
  
  //return <Redirect  href={'/mainApp/chatlist'}/>

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss} >
    <View style={styles.conatiner}>
      <Text style={styles.title}>Main Home</Text>
      <Button onPress={logOut}  title='Sign Out' color={'#F54927'}/>
    </View>
    </TouchableWithoutFeedback>
  )
}

export default home



const styles = StyleSheet.create({
  conatiner:{
    flex:1,
    backgroundColor:'white',
    alignItems:'center',
    justifyContent:'center',
    gap:20
  },
  title:{
    fontSize:18,
    textTransform:'uppercase',
    width:'100%',
    textAlign:'center',
    fontWeight:'bold',
  }
})