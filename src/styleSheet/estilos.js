import { StyleSheet } from 'react-native';

const estilos = StyleSheet.create({
  conteudo: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },

  tituloConteudo: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 20,
  },

  inputNome: {
    width: '100%',
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 10,
    marginBottom: 20,
  },

  textoConteudo: {
    fontSize: 16,
    marginBottom: 10,
  },

  picker: {
    width: '100%',
    height: 50,
    marginBottom: 20,
  },

  botao: {
    backgroundColor: '#007BFF',
    paddingVertical: 12,
    paddingHorizontal: 25,
    borderRadius: 8,
  },

  textoBotao: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },

  textoResultado: {
    fontSize: 16,
    marginTop: 20,
    textAlign: 'center',
  },
});

export default estilos;