import React from "react";
import { View, Text, StyleSheet, TouchableOpacity, Image } from "react-native";

export default function TelaDeLogin({ navigation }) {
  return (
    <View style={styles.container}>

      <Image
        source={require("../Images/logo-chimera.png")}
        style={styles.logoImagem}
      />

      <Text style={styles.logo}>Chimera Store</Text>

      <TouchableOpacity
        style={styles.botao}
        onPress={() => navigation.navigate("Home")}
      >
        <Text style={styles.textoBotao}>Login</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.botaoSec}>
        <Text style={styles.textoBotao}>Cadastrar-se</Text>
      </TouchableOpacity>

      <Text style={styles.esqueci}>Esqueci minha senha</Text>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#4b148a",
    alignItems: "center",
    justifyContent: "center",
  },

  logoImagem: {
    width: 180,
    height: 180,
    resizeMode: "contain",
    marginBottom: 20,
  },

  logo: {
    fontSize: 40,
    color: "white",
    marginBottom: 60,
  },

  botao: {
    backgroundColor: "white",
    padding: 15,
    width: "70%",
    borderRadius: 30,
    alignItems: "center",
    marginBottom: 20,
  },

  botaoSec: {
    backgroundColor: "#e5e5e5",
    padding: 15,
    width: "70%",
    borderRadius: 30,
    alignItems: "center",
  },

  textoBotao: {
    fontSize: 18,
  },

  esqueci: {
    color: "white",
    marginTop: 20,
  },
});