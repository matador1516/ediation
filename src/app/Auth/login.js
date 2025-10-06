import { View, Text,TouchableWithoutFeedback,StyleSheet,Button, TextInput, Keyboard, Alert } from 'react-native'
import React, { useEffect, useState } from 'react'
import { Link,useRouter } from 'expo-router'
import { signInWithEmailAndPassword } from 'firebase/auth'
import { auth } from '../../../firebase'

const login = () => {

 
  const [email,setEmail] = useState('')
  const [password,setPassword] = useState('')
  const [isActiveBtn,setIsActivBtn] = useState(true)
  const [loader,setLoader] = useState(false)
 

  useEffect(()=>{
    if(email !== '' && password !== ''){
      setIsActivBtn(false)
    }else{
      setIsActivBtn(true)
    }
  },[email,password])


  const submit = async()=>{
    await setLoader(true)
    await signInWithEmailAndPassword(auth,email,password).catch(err=>Alert.alert('Email or Password Not Correct'))
    setLoader(false)
  }


  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss} >
      <View style={styles.contianer}>
        <View style={styles.innerConatiner}>
          <Text style={styles.title}>Sign In</Text>
          
          <View style={styles.InputConatiner}>
            <Text style={styles.inputTitle}>Email Address</Text>
            <View style={styles.mainInputConatiner}>
              <TextInput style={styles.input} value={email} onChangeText={setEmail} placeholder='Enter Your Email Address' />
            </View>
          </View>
          <View style={styles.InputConatiner}>
            <Text style={styles.inputTitle}>Password</Text>
            <View style={styles.mainInputConatiner}>
              <TextInput secureTextEntry={true} style={styles.input} value={password} onChangeText={setPassword} placeholder='Enter Your Passord' />
            </View>
          </View>
          
          <View style={{marginVertical:10}}>
            <Button disabled={isActiveBtn} onPress={submit} title={loader?'Signing In..':'Submit'} color={'#F54927'} />
          </View>
            <Text style={styles.linkText}>already have an account? <Link href={"/Auth/register"}><Text style={{color:"#F54927",fontWeight:'bold'}}>sign up</Text></Link></Text>
        </View>
      </View>
    </TouchableWithoutFeedback>
  )
}

export default login

const styles = StyleSheet.create({
  contianer:{
    flex:1,
    alignItems:'center',
    justifyContent:'center',
    backgroundColor:'white',
    paddingHorizontal:30
  },
  innerConatiner:{
    padding:20,
    width:'100%',
    boxShadow:'rgba(0, 0, 0, 0.12) 0px 1px 3px, rgba(0, 0, 0, 0.24) 0px 1px 2px',
    borderRadius:10
  },
  title:{
    textAlign:'center',
    fontWeight:'bold',
    fontSize:20,
    color:'#F54927',
    marginBottom:20
  },
  InputConatiner:{
    marginVertical:10,
    gap:5
  },
  inputTitle:{
    fontWeight:'bold',
    fontSize:15
  },  
  mainInputConatiner:{
    boxShadow:'rgba(0, 0, 0, 0.02) 0px 1px 3px 0px, rgba(27, 31, 35, 0.15) 0px 0px 0px 1px',
    borderRadius:5
  },
  input:{
    
  },
  linkText:{
    fontSize:14,
    fontWeight:'bold'
  }
})