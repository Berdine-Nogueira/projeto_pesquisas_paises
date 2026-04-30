import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
  Image
} from 'react-native';
import { useEffect, useState } from 'react';
import axios from 'axios';
import React from 'react';


import { initializeApp } from "firebase/app";
import {
  getAuth,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword
} from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyDzXKcuxPlEyvv3tpsFhdCF4gQq4LtKyFo",
  authDomain: "aula06-firebase.firebaseapp.com",
  projectId: "aula06-firebase",
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

export default function Index() {

  
  const [logado, setLogado] = useState(false);
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');

  
  const [usd, setUsd] = useState<any>(null);
  const [eur, setEur] = useState<any>(null);
  const [gbp, setGbp] = useState<any>(null);
  const [data, setData] = useState('');
  const [loading, setLoading] = useState(false);

  
  const [valor, setValor] = useState('');

  
  function login() {
    signInWithEmailAndPassword(auth, email, senha)
      .then(() => setLogado(true))
      .catch(() => alert('Erro no login'));
  }

  
  function cadastrar() {
    createUserWithEmailAndPassword(auth, email, senha)
      .then(() => alert('Conta criada!'))
      .catch(() => alert('Erro ao cadastrar'));
  }

  
  async function buscarCotacoes() {
    try {
      setLoading(true);

      const res = await axios.get('https://economia.awesomeapi.com.br/json/all');

      setUsd(res.data.USD);
      setEur(res.data.EUR);
      setGbp(res.data.GBP);

      setData(new Date().toLocaleString());

    } catch {
      alert('Erro ao buscar cotações');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (logado) buscarCotacoes();
  }, [logado]);

  
  function converter(valor: string, moeda: any) {
    if (!valor || !moeda) return '0.00';
    return (parseFloat(valor) * parseFloat(moeda.bid)).toFixed(2);
  }

  
  function Card({ moeda, nome, sigla, flag }: any) {
    if (!moeda) return null;

    return (
      <View style={styles.card}>
        <Image source={{ uri: flag }} style={styles.flag} />

        <View>
          <Text style={styles.name}>{nome}</Text>
          <Text style={styles.code}>{sigla}</Text>
          <Text style={styles.percent}>
            {parseFloat(moeda.pctChange).toFixed(2)}%
          </Text>
        </View>

        <View>
          <Text style={styles.value}>
            R$ {parseFloat(moeda.bid).toFixed(2)}
          </Text>

          <Text style={styles.convert}>
            {valor ? `R$ ${converter(valor, moeda)}` : ''}
          </Text>
        </View>
      </View>
    );
  }

  
  if (!logado) {
    return (
      <View style={styles.container}>
        <Text style={styles.header}>Login</Text>

        <TextInput
          placeholder="Email"
          placeholderTextColor="#aaa"
          style={styles.input}
          onChangeText={setEmail}
        />

        <TextInput
          placeholder="Senha"
          placeholderTextColor="#aaa"
          secureTextEntry
          style={styles.input}
          onChangeText={setSenha}
        />

        <TouchableOpacity style={styles.button} onPress={login}>
          <Text style={styles.buttonText}>Entrar</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={cadastrar}>
          <Text style={styles.link}>Criar conta</Text>
        </TouchableOpacity>
      </View>
    );
  }

  
  return (
    <View style={styles.container}>

      <Text style={styles.header}>Cotação de Moedas</Text>
      <Text style={styles.sub}>Atualizado em: {data}</Text>

      <TextInput
        placeholder="Digite valor em BRL"
        placeholderTextColor="#aaa"
        keyboardType="numeric"
        style={styles.input}
        value={valor}
        onChangeText={setValor}
      />

      {loading && <ActivityIndicator size="large" color="#22c55e" />}

      <Card
        moeda={usd}
        nome="Dólar Americano"
        sigla="USD"
        flag="https://flagcdn.com/w80/us.png"
      />

      <Card
        moeda={eur}
        nome="Euro"
        sigla="EUR"
        flag="https://flagcdn.com/w80/eu.png"
      />

      <Card
        moeda={gbp}
        nome="Libra"
        sigla="GBP"
        flag="https://flagcdn.com/w80/gb.png"
      />

      <TouchableOpacity style={styles.button} onPress={buscarCotacoes}>
        <Text style={styles.buttonText}>Atualizar Cotações</Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#020617',
    padding: 20,
    justifyContent: 'center'
  },

  header: {
    fontSize: 26,
    color: '#fff',
    textAlign: 'center',
    marginBottom: 10
  },

  sub: {
    color: '#64748b',
    textAlign: 'center',
    marginBottom: 20
  },

  input: {
    backgroundColor: '#0f172a',
    padding: 14,
    borderRadius: 10,
    color: '#fff',
    marginBottom: 10
  },

  button: {
    backgroundColor: '#22c55e',
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 15
  },

  buttonText: {
    color: '#fff',
    fontWeight: 'bold'
  },

  link: {
    color: '#38bdf8',
    textAlign: 'center',
    marginTop: 10
  },

  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#0f172a',
    padding: 15,
    borderRadius: 15,
    marginBottom: 10,
    justifyContent: 'space-between'
  },

  flag: {
    width: 40,
    height: 30
  },

  name: {
    color: '#fff',
    fontWeight: 'bold'
  },

  code: {
    color: '#94a3b8'
  },

  percent: {
    color: '#38bdf8',
    fontSize: 12
  },

  value: {
    color: '#22c55e',
    fontSize: 18,
    fontWeight: 'bold'
  },

  convert: {
    color: '#94a3b8',
    fontSize: 12,
    marginTop: 5
  }
});