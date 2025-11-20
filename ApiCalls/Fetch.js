import {View, Text, FlatList, Image, ScrollView, TouchableOpacity} from 'react-native';
import React, {useState, useEffect} from 'react';
import ImageSlider from 'react-native-image-slider';
const Fetch = ({navigation}) => {
  const [data, setData] = useState([
    {
      id: 1,
      title: 'name',
    },
    {
      id: 1,
      title: 'name',
    },
  ]);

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
  PostDatas = () => {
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
        // setProducts(data.products)
      })
      .catch(err => {
        console.log('error', err);
      });
  };

  //FETCH-METHOD
  getDatas = () => {
    fetch('https://dummyjson.com/products')
      .then(res => {
        if (!res.ok) {
          console.log('network failed');
        }
        return res.json();
      })
      .then(data => {
        console.log('', data);
        setProducts(data.products);
      })
      .catch(err => {
        console.log('error', err);
      });
  };

  const renderItem = ({item}) => {
    console.log();
    console.log('ddesc', item.images);
    const image1 = item.images.map(item => {
      console.log('item====>', item);
      return item;
    });
    return (
        <>
        <TouchableOpacity onPress={()=>navigation.navigate("Axios")}>
      <View
        style={{
          backgroundColor: 'grey',
          padding: 16,
          marginTop: 15,
          marginHorizontal: 15,
          borderRadius: 15,
        }}>
        <Text>{item.brand}</Text>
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
      </TouchableOpacity>
      </>
    );
  };

  return (
    <>
      <ScrollView contentContainerStyle={{flex: 1}}>
        <Text style={{fontSize: 26, alignSelf: 'center'}}>Fetch</Text>
        <View style={{marginTop: 10}}>
          <FlatList
            data={products}
            renderItem={renderItem}
            scrollEnabled={true}
          />
        </View>
      </ScrollView>
    </>
  );
};

export default Fetch;
