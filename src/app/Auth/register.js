import { View, Text,TouchableWithoutFeedback,StyleSheet,Button, TextInput, Keyboard } from 'react-native'
import React, { useEffect, useState } from 'react'
import { Link, useRouter } from 'expo-router'
import { auth } from '../../../firebase'
import { updateProfile,createUserWithEmailAndPassword } from 'firebase/auth'
import { useList } from '../../../ContextApi/ContextApi'
import { insertUser } from '../../../lib'


const register = () => {

  const [username,setUsername] = useState('')
  const [email,setEmail] = useState('')
  const [password,setPassword] = useState('')
  const [confirmePassword,setConfirmPassword] = useState('')
  const [isActiveBtn,setIsActivBtn] = useState(true)
  const [loader,setLoader] = useState(false)
  const {mutate:addUser} = insertUser()


  
  


  useEffect(()=>{
    if(username !== '' && email !== '' && password !== '' && confirmePassword !== ''){

      if(password !== confirmePassword ) return setIsActivBtn(true)
      if(loader) return setIsActivBtn(true)
      setIsActivBtn(false)
    }else{
      setIsActivBtn(true)
    }
  },[username,email,password,confirmePassword,loader])

  const submit = async()=>{
      await setLoader(true)
      await createUserWithEmailAndPassword(auth,email,password).then(async(userAuth)=>{
          if(userAuth){
          
            await updateProfile(userAuth.user,{
              displayName:username
            }).then(async()=>{
              
              const userData = {
                displayName:userAuth.user.displayName,
                email:userAuth.user.email,
                id:userAuth.user.uid,
                photoURL:userAuth.user.photoURL,
               
              }

              // add new user to fireStor list 
              await addUser(userData)
            }).then(()=>console.log('end the op')).catch(err=>console.log(err))
 
          }else{
            console.log('user not created !!!')
          }
      })
      await setLoader(false)
      //navigation.push('/mainApp/home')
  }


  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss} >
      <View style={styles.contianer}>
        <View style={styles.innerConatiner}>
          <Text style={styles.title}>register</Text>
          <View style={styles.InputConatiner} >
            <Text style={styles.inputTitle} >Username</Text>
            <View style={styles.mainInputConatiner}>
              <TextInput style={styles.input} value={username} onChangeText={setUsername} placeholder='Enter Username' />
            </View>
          </View>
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
          <View style={styles.InputConatiner}>
            <Text style={styles.inputTitle}>Confirm Password</Text>
            <View style={styles.mainInputConatiner}>
              <TextInput secureTextEntry={true} style={styles.input} value={confirmePassword} onChangeText={setConfirmPassword} placeholder='Confirm Your Password' />
            </View>
          </View>
          <View style={{marginVertical:10}}>
            <Button disabled={isActiveBtn} onPress={submit} title={loader?'registring...':'Submit'} color={'#F54927'} />
          </View>
          <View style={{marginVertical:10}}>
            <Button  onPress={()=>addUser({matador:'matador'})} title={'Add New User'} color={'#F54927'} />
          </View>
            <Text style={styles.linkText}>already have an account? <Link href={"/Auth/login"}><Text style={{color:"#F54927",fontWeight:'bold'}}>sign in</Text></Link></Text>
        </View>
      </View>
    </TouchableWithoutFeedback>
  )
}

export default register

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
    textTransform:'uppercase',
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