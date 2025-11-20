import {ThemeProvider} from './Calculation';
import React from 'react';
import {Text, View, TouchableOpacity} from 'react-native';

export class Provider extends React.Component {
  constructor(props) {
    super(props);
  }
  render() {
    return (
      <ThemeProvider.Consumer>
        {consume => (
          <View
            style={{
              flex: 1,
              justifyContent: 'center',
              backgroundColor: consume.toggleColor,
            }}>
            <View
              style={{flexDirection: 'row', justifyContent: 'space-evenly'}}>
              <TouchableOpacity onPress={() => consume.addition()}>
                <Text>Add</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={() => consume.subraction()}>
                <Text>Sub</Text>
              </TouchableOpacity>
            </View>
            <Text style={{marginTop: 50, alignSelf: 'center'}}>
              {consume.count}
            </Text>
            <TouchableOpacity
              style={{backgroundColor: 'white'}}
              onPress={() => this.props.navigation.navigate('ConsumerFile')}>
              <Text style={{marginTop: 50, alignSelf: 'center'}}>Submit</Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => {
                consume?.changeColor();
              }}>
              <Text style={{marginTop: 50, alignSelf: 'center'}}>
                Change Theme
              </Text>
            </TouchableOpacity>
          </View>
        )}
      </ThemeProvider.Consumer>
    );
  }
}

export default Provider;
