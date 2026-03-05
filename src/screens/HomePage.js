import React from "react";
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Image } from "react-native";
import { produtos } from "../Data/produtos";

export default function Homepage({ navigation }) {

function renderProduto({ item }) {
return (

<TouchableOpacity
style={styles.card}
onPress={() => navigation.navigate("Produto",{produto:item})}
>

<Image
source={item.imagem}
style={styles.imagem}
/>

<Text style={styles.nome}>
{item.nome}
</Text>

<Text style={styles.preco}>
R$ {item.preco.toFixed(2)}
</Text>

</TouchableOpacity>

);
}

return (

<View style={styles.container}>

<Text style={styles.titulo}>
Explorar
</Text>

<FlatList
data={produtos}
renderItem={renderProduto}
keyExtractor={(item)=>item.id.toString()}
/>

</View>

);
}

const styles = StyleSheet.create({

container:{
flex:1,
backgroundColor:"#4b148a",
padding:20
},

titulo:{
color:"white",
fontSize:30,
marginBottom:20
},

card:{
backgroundColor:"white",
borderRadius:20,
padding:20,
marginBottom:20,
alignItems:"center"
},

imagem:{
width:150,
height:200,
resizeMode:"contain"
},

nome:{
fontSize:18,
marginTop:10
},

preco:{
fontSize:22,
color:"#e63946",
fontWeight:"bold"
}

});