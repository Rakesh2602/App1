import {View, Text, FlatList, Image, ScrollView} from 'react-native';
import React, {useState, useEffect} from 'react';
import axios from 'axios';

const Axios = () => {
  const [products, setProducts] = useState([]);
  useEffect(() => {
    getDatas();
  }, []);

  //POST-METHOD
  const postData = {
    name: 'John Doe',
    email: 'john@example.com',
  };

  // Configuring the request
  const PostDatas = () => {
    fetch('https://api.example.com', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(postData),
    })
      .then(res => {
        if (!res.ok) {
          console.log('network failed');
        }
        return res.json();
      })
      .then(data => {
        console.log('', data);
      })
      .catch(err => {
        console.log('error', err);
      });
  };

  //AXIOS-METHOD
  const getDatas = async () => {
    try {
      const response = await axios.get(`https://dummyjson.com/products`);
      if (response.status !== 200) {
        console.log('Network failed');
        return;
      }
      setProducts(response.data.products);
    } catch (err) {
      console.log('Error:', err);
      // Handle the error here
    }
  };
  

  const renderItem = ({item}) => {
    const image1 = item.images.map(item => {
      console.log('item====>', item);
      return item;
    });
    return (
      <View
        style={{
          backgroundColor: 'grey',
          padding: 16,
          marginTop: 15,
          marginHorizontal: 15,
          borderRadius: 15,
        }}>
        <Text style={{color:'white'}}>{item.brand}</Text>
        <Text>{item.description}</Text>
        <Image
          source={{uri: item.images[0]}}
          style={{
            resizeMode: 'contain',
            height: 150,
            width: '95%',
            alignSelf: 'center',
            marginTop: 15,
          }}
        />
      </View>
    );
  };

  return (
    <ScrollView contentContainerStyle={{flex: 1}} scrollEnabled={true}>
      <Text style={{fontSize: 26, alignSelf: 'center'}}>Axios</Text>
      <View style={{marginTop: 10}}>
        <FlatList
          data={products}
          renderItem={renderItem}
          // scrollEnabled={true}
        />
      </View>
    </ScrollView>
  );
};

export default Axios;
