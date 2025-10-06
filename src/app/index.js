import { View, Text,StyleSheet } from 'react-native'
import React from 'react'

const index = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>index</Text>
    </View>
  )
}

export default index


const styles = StyleSheet.create({
  container:{
    alignItems:'center',
    justifyContent:'center',
    flex:1
  },
  text:{
    fontSize:30,
    fontWeight:'bold',
    textAlign:'center',
    textTransform:'uppercase'
  }
})