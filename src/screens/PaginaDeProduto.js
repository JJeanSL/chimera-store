import React from "react";
import { View, Text, StyleSheet, Image, TouchableOpacity } from "react-native";

export default function PaginaDeProduto({ route, navigation }) {

const { produto } = route.params;

return (

<View style={styles.container}>

<Image
source={produto.imagem}
style={styles.imagem}
/>

<Text style={styles.nome}>
{produto.nome}
</Text>

<Text style={styles.preco}>
R$ {produto.preco.toFixed(2)}
</Text>

<TouchableOpacity
style={styles.botao}
onPress={() => navigation.navigate("Carrinho",{produto})}
>

<Text style={styles.botaoTexto}>
Adicionar ao Carrinho
</Text>

</TouchableOpacity>

</View>

);
}

const styles = StyleSheet.create({

container:{
flex:1,
backgroundColor:"#1a1a1a",
alignItems:"center",
padding:20
},

imagem:{
width:220,
height:300,
resizeMode:"contain"
},

nome:{
color:"white",
fontSize:22,
marginTop:20
},

preco:{
color:"#ff6b6b",
fontSize:28,
fontWeight:"bold"
},

botao:{
backgroundColor:"#6c2bd9",
padding:15,
borderRadius:20,
marginTop:30
},

botaoTexto:{
color:"white",
fontSize:18
}

});