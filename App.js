import React, { useState } from 'react'
import { Text, View, TextInput, TouchableOpacity, StyleSheet, Alert, ImageBackground } from 'react-native';

export default function App() {
  //estados da memória
  const [email, setEmail] = useState()
  const [senha, setSenha] = useState()
  //email guarda o texto
  //o setEmail é a dunção que altera o email
  //mesma coisa pra senha

  const realizarLogin = () => {
    if (email === '' || senha === '') {
      Alert.alert("Preencha todos os campos!")
    } else {
      Alert.alert("Bem vindo(a)" + email)
    }

  }
  return (
    <ImageBackground
    source={require('./assets/rosa.jpg')} resizeMode='cover'
    style={styles.fundo}>
    <View style={styles.container}>
      <Text style={styles.titulo}>ÁREA DE LOGIN</Text>
      <TextInput placeholder='Digite seu email' style={styles.input}
        onChangeText={setEmail}
        keyboardType="email-address" />

      <TextInput
        placeholder='Digite sua senha'
        style={styles.input}
        secureTextEntry={true}
        onChangeText={setSenha} />

      <TouchableOpacity
        style={styles.botao}
        onPress={realizarLogin}>
        <Text style={styles.textoBotao}>Confirmar login</Text>
      </TouchableOpacity>
      <Text style={styles.forgotPassword}>Esqueci minha senha</Text>
    </View>
    </ImageBackground>
  )
}



const styles = StyleSheet.create({

  container:{
    width: '70%',
    height: '50%',
    borderRadius: 20,
    justifyContent: 'center',
    padding: 20,
    backgroundColor: '#f94e9e'

  },

  fundo:{
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'

  },
  forgotPassword:{
    fontWeight: 'bold',
    paddingTop: 10,
    color: '#72004e',
    textDecorationLine: 'underLine',
    textAlign: 'center'
  },

  titulo:{
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 30,
    textAlign: 'center',
    color: '#fff',

  },

  input:{
    backgroundColor: '#fff',
    borderBottomWidth:1,
    borderBottomColor: '#ffcdf3',
    marginBottom: 20,
    padding: 15,
    borderRadius: 5,
  },

  botao:{
    backgroundColor: '#ffa0d1',
    padding: 15,
    borderRadius: 10,
    marginTop: 10,
  },
  
  textobotao:{
    backgroundColor: '#fff',
    textAlign: 'clear',
    fontWeight: 'bold',
    fontSize: 15

  },

});
