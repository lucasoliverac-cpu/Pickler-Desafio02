import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import estilos from '../styleSheet/estilos';

export default function Conteudo() {
  const [nome, setNome] = useState('');
  const [linguagem, setLinguagem] = useState('Java');
  const [mensagem, setMensagem] = useState('');
  const [corInput, setCorInput] = useState('#fff');

  function mostrarMensagem() {
    if (nome.trim() === '') {
      setMensagem('Por favor, digite seu nome!');
    } else {
      setMensagem(`Olá ${nome}, sua linguagem favorita é ${linguagem}`);
    }
  }

  function corDeFoco(focado) {
    if (focado) {
      setCorInput('orange');
    } else {
      setCorInput('#fff');
    }
  }

  return (
    <View style={estilos.conteudo}>
      
      <Text style={estilos.tituloConteudo}>
        Escolha Linguagem Favorita
      </Text>

      <TextInput
        placeholder="Digite seu nome"
        style={[estilos.inputNome, { backgroundColor: corInput }]}
        value={nome}
        onChangeText={setNome}
        onFocus={() => corDeFoco(true)}
        onBlur={() => corDeFoco(false)}
      />

      <Text style={estilos.textoConteudo}>
        Escolha uma linguagem:
      </Text>

      <Picker
        selectedValue={linguagem}
        style={estilos.picker}
        onValueChange={(itemValue) => setLinguagem(itemValue)}
      >
        <Picker.Item label="Java" value="Java" />
        <Picker.Item label="JavaScript" value="JavaScript" />
        <Picker.Item label="Python" value="Python" />
        <Picker.Item label="C#" value="C#" />
      </Picker>

      <TouchableOpacity style={estilos.botao} onPress={mostrarMensagem}>
        <Text style={estilos.textoBotao}>Confirmar</Text>
      </TouchableOpacity>

      <Text style={estilos.textoResultado}>
        {mensagem}
      </Text>

    </View>
  );
}