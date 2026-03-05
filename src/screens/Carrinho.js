import React from "react";
import { View, Text, StyleSheet, Image, TouchableOpacity } from "react-native";

export default function Carrinho({ route, navigation }) {

const { produto } = route.params;

return (

<View style={styles.container}>

<Text style={styles.titulo}>
Carrinho
</Text>

<Image
 source={produto.imagem}
 style={styles.imagem}
/>

<Text style={styles.item}>
{produto.nome}
</Text>

<Text style={styles.preco}>
R$ {produto.preco.toFixed(2)}
</Text>

<Text style={styles.total}>
TOTAL: R$ {produto.preco.toFixed(2)}
</Text>

<TouchableOpacity
 style={styles.botao}
 onPress={() => navigation.navigate("Home")}
>
<Text style={styles.textoBotao}>
Voltar para Home
</Text>
</TouchableOpacity>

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
fontSize:28,
color:"white",
marginBottom:30
},

imagem:{
width:200,
height:200,
resizeMode:"contain",
marginBottom:20,
alignSelf:"center"
},

item:{
fontSize:18,
color:"white",
textAlign:"center"
},

preco:{
fontSize:20,
color:"#ff6b6b",
textAlign:"center"
},

total:{
fontSize:24,
color:"white",
marginTop:40,
textAlign:"center"
},

botao:{
backgroundColor:"#ff6b6b",
padding:15,
borderRadius:10,
marginTop:40,
alignItems:"center"
},

textoBotao:{
color:"white",
fontSize:18,
fontWeight:"bold"
}

});