import { View, Text } from 'react-native'
import React from 'react'
import { Tabs } from 'expo-router'

const _layoutMainApp = () => {
  return (
    <Tabs screenOptions={{headerShown:false}}>
      <Tabs.Screen  name='home' />
      <Tabs.Screen name='chatlist' options={{headerShown:true,headerTitle:'Chat list Room'}}  />
    </Tabs>
  )
}

export default _layoutMainApp