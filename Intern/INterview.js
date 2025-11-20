import { View, Text,TextInput ,Button} from 'react-native'
import React from 'react'

const INterview = () => {
    const EmailLogin=()=>{
        
    }
  return (
    <View>
     <TextInput placeholder='email'/>
     <TextInput placeholder='password'/>
     <Button
     title='Submit'
     onPress={EmailLogin}/>
    </View>
  )
}

export default INterview