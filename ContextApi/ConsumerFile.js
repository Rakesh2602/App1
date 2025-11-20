import React, {Component} from 'react';
import {Text, View,TouchableOpacity} from 'react-native';
import {ThemeProvider} from './Calculation';

export class ConsumerFile extends Component {
  render() {
    return (
      <ThemeProvider.Consumer>
        {consume => (
          <View
            style={{justifyContent: 'center', alignItems: 'center', flex: 1,backgroundColor:consume.toggleColor}}>
            <Text>{consume.count}</Text>
            <TouchableOpacity 
             onPress={()=>
              {
                consume.changeColor()
              }
              
            }
             >
               <Text style={{marginTop: 50, alignSelf: 'center'}}>Change Theme</Text>
             </TouchableOpacity>
          </View>
        )}
      </ThemeProvider.Consumer>
    );
  }
}

export default ConsumerFile;
