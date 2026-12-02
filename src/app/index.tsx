import { FlatList, StyleSheet, Text, View } from 'react-native'

import products from '../products.json'

import Card from '@/components/card'

export default function App() {
  return (
    //   
    <View style={{backgroundColor:"beige"}}>
      <View style={myStyle.container}>

      </View>
      <Text style={myStyle.title}>🛒ร้านค้าคนเบียว🛍️</Text>
      <FlatList
        //ข้อมูลเรนเดอร์
        data={products}

        //คีย์หลัก
        keyExtractor={(item) => item.id.toString()}

        // component ที่เเสดง
        renderItem={({ item }) => (
          <Card id={item.id}
            name={item.name}
            image={item.image}
            price={item.price}
            quantity={item.quantity}
            category={item.category}
          />
        )}

      />

    </View>
  )
}
const myStyle = StyleSheet.create({
  container: {
    // css = background-color
    backgroundColor: "red",//สีพื้นหลัง
    flex: 1,//ขยาย
    paddingTop: 80, //เพิ่มช่องว่างด้านในกล่อง
    alignItems: "center"
  },
  title: {
    color: "black",//สี text
    fontSize: 30,// ขนาด text
    fontWeight: 700, //ความหนา text
    alignItems: "center"
  },
})