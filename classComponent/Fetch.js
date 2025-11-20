import React, {Component} from 'react';
import {FlatList, Text, View} from 'react-native';

export class Fetch extends Component {
  constructor(props) {
    super(props);
    this.state = {
      data: [
        {
          id: 1,
          title: 'Siva bro',
        },
        {
          id: 2,
          title: 'Pk bro',
        },
        {
          id: 3,
          title: 'Arun bro',
        },
        {
          id: 4,
          title: 'Mohan bro',
        },
      ],
      products:[]
    };
  }

componentDidMount(){
    this.getDatas()
}

getDatas=()=>{
    fetch("https://dummyjson.com/products")
    .then(res=>{
        if(!res.ok){
            console.log("isssuee")
        }
        return res.json()
    })
    .then(datas=>{
        this.setState({products:datas.products})
    })
    .catch(err=>{
        console.log("eooroor",err)
    })
}
  renderItem=({item})=>{
    return(
        <View>
            <Text>
            {item.title}
            </Text>
        </View>
    )
  }
  render() {
    return (
      <View>
        <Text style={{alignSelf:'center'}}> class component </Text>
        <View style={{marginTop:30}}>
        <FlatList data={this.state.products} renderItem={this.renderItem} />
        </View>
      </View>
    );
  }
}

export default Fetch;
