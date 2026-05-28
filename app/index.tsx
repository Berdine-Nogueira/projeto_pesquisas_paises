import React, { useEffect, useState } from 'react';

import {
  ActivityIndicator,
  Image,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from 'react-native';

import axios from 'axios';

import { initializeApp } from "firebase/app";

import {
  createUserWithEmailAndPassword,
  getAuth,
  signInWithEmailAndPassword,
  updatePassword
} from "firebase/auth";

// FIREBASE
const firebaseConfig = {
  apiKey: "AIzaSyDzXKcuxPlEyvv3tpsFhdCF4gQq4LtKyFo",
  authDomain: "aula06-firebase.firebaseapp.com",
  projectId: "aula06-firebase",
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

export default function Index() {

  const [screen, setScreen] = useState('login');

  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [novaSenha, setNovaSenha] = useState('');

  const [countries, setCountries] = useState<any[]>([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(false);

  const [favoritos, setFavoritos] = useState<any[]>([]);
  const [selected, setSelected] = useState<any>(null);

  // LOGIN
  async function login() {

    try {

      await signInWithEmailAndPassword(
        auth,
        email,
        senha
      );

      setScreen('home');

      buscarPaises();

    } catch {

      alert('Erro no login');

    }
  }

  // CADASTRO
  async function cadastrar() {

    try {

      await createUserWithEmailAndPassword(
        auth,
        email,
        senha
      );

      alert('Conta criada!');
      setScreen('login');

    } catch {

      alert('Erro ao cadastrar');

    }
  }

  // BUSCAR PAÍSES
  async function buscarPaises() {

    try {

      setLoading(true);

      const res = await axios.get(
        'https://restcountries.com/v3.1/all?fields=name,capital,flags,population,region,continents,languages'
      );

      setCountries(res.data);

    } catch {

      alert('Erro ao buscar países');

    } finally {

      setLoading(false);

    }
  }

  useEffect(() => {

    if (screen === 'home') {
      buscarPaises();
    }

  }, [screen]);

  // FAVORITOS
  function favoritar(item: any) {

    const existe = favoritos.find(
      (f) => f.name.common === item.name.common
    );

    if (existe) {

      setFavoritos(
        favoritos.filter(
          (f) => f.name.common !== item.name.common
        )
      );

    } else {

      setFavoritos([...favoritos, item]);

    }
  }

  // ALTERAR SENHA
  async function alterarSenha() {

    try {

      const authFirebase = getAuth();

      const user = authFirebase.currentUser;

      if (!user) {
        throw new Error('Usuário não autenticado');
      }

      await updatePassword(user, novaSenha);

      alert('Senha alterada com sucesso!');

      setNovaSenha('');

    } catch (error: any) {

      console.log(error);

      alert(error.message);

    }
  }

  // FILTRO
  const filtered = countries.filter((item) =>
    item?.name?.common
      ?.toLowerCase()
      .includes(search.toLowerCase())
  );

  // LOGIN
  if (screen === 'login') {

    return (

      <SafeAreaView style={styles.container}>

        <View style={styles.loginContainer}>

          <Text style={styles.logoTitle}>
            CONHEÇA O MUNDO
          </Text>

          <Text style={styles.subtitle}>
            Explore. Descubra. Viaje.
          </Text>

          <TextInput
            placeholder="Email"
            style={styles.input}
            onChangeText={setEmail}
          />

          <TextInput
            placeholder="Senha"
            secureTextEntry
            style={styles.input}
            onChangeText={setSenha}
          />

          <TouchableOpacity
            style={styles.btn}
            onPress={login}
          >
            <Text style={styles.btnText}>
              Entrar
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => setScreen('cadastro')}
          >
            <Text style={styles.link}>
              Criar conta
            </Text>
          </TouchableOpacity>

        </View>

      </SafeAreaView>
    );
  }

  // CADASTRO
  if (screen === 'cadastro') {

    return (

      <SafeAreaView style={styles.container}>

        <View style={styles.loginContainer}>

          <Text style={styles.title}>
            Criar Conta
          </Text>

          <TextInput
            placeholder="Nome completo"
            style={styles.input}
            onChangeText={setNome}
          />

          <TextInput
            placeholder="Email"
            style={styles.input}
            onChangeText={setEmail}
          />

          <TextInput
            placeholder="Senha"
            secureTextEntry
            style={styles.input}
            onChangeText={setSenha}
          />

          <TouchableOpacity
            style={styles.btn}
            onPress={cadastrar}
          >
            <Text style={styles.btnText}>
              Cadastrar
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => setScreen('login')}
          >
            <Text style={styles.link}>
              Voltar para login
            </Text>
          </TouchableOpacity>

        </View>

      </SafeAreaView>
    );
  }

  // DETALHES
  if (screen === 'detalhes') {

    return (

      <SafeAreaView style={styles.container}>

        <ScrollView>

          <Image
            source={{ uri: selected.flags.png }}
            style={styles.banner}
          />

          <View style={styles.detailsContainer}>

            <Text style={styles.countryTitle}>
              {selected.name.common}
            </Text>

            <Text style={styles.detail}>
              Capital: {selected.capital?.[0]}
            </Text>

            <Text style={styles.detail}>
              População: {selected.population}
            </Text>

            <Text style={styles.detail}>
              Região: {selected.region}
            </Text>

            <Text style={styles.detail}>
              Continente: {selected.continents?.[0]}
            </Text>

            <TouchableOpacity
              style={styles.btn}
              onPress={() => favoritar(selected)}
            >
              <Text style={styles.btnText}>
                Adicionar aos Favoritos
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.btn}
              onPress={() => setScreen('home')}
            >
              <Text style={styles.btnText}>
                Voltar
              </Text>
            </TouchableOpacity>

          </View>

        </ScrollView>

      </SafeAreaView>
    );
  }

  // FAVORITOS
  if (screen === 'favoritos') {

    return (

      <SafeAreaView style={styles.container}>

        <View style={styles.topBar}>
          <Text style={styles.topTitle}>
            Meus Favoritos
          </Text>
        </View>

        <ScrollView>

          {favoritos.map((item, i) => (

            <TouchableOpacity
              key={i}
              style={styles.card}
              onPress={() => {
                setSelected(item);
                setScreen('detalhes');
              }}
            >

              <Image
                source={{ uri: item.flags.png }}
                style={styles.flag}
              />

              <View style={{ flex: 1 }}>

                <Text style={styles.countryName}>
                  {item.name.common}
                </Text>

                <Text style={styles.countryCapital}>
                  {item.capital?.[0]}
                </Text>

              </View>

            </TouchableOpacity>

          ))}

        </ScrollView>

        <View style={styles.menu}>

          <TouchableOpacity onPress={() => setScreen('home')}>
            <Text style={styles.menuText}>Início</Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={() => setScreen('favoritos')}>
            <Text style={styles.menuText}>Favoritos</Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={() => setScreen('perfil')}>
            <Text style={styles.menuText}>Perfil</Text>
          </TouchableOpacity>

        </View>

      </SafeAreaView>
    );
  }

  // PERFIL
  if (screen === 'perfil') {

    return (

      <SafeAreaView style={styles.container}>

        <View style={styles.topBar}>
          <Text style={styles.topTitle}>
            Meu Perfil
          </Text>
        </View>

        <View style={styles.profileContainer}>

          <Image
            source={{
              uri: 'https://randomuser.me/api/portraits/women/32.jpg'
            }}
            style={styles.avatar}
          />

          <Text style={styles.profileName}>
            {nome || 'Usuário'}
          </Text>

          <Text style={styles.profileEmail}>
            {email}
          </Text>

        </View>

        <View style={{ padding: 20 }}>

          <TextInput
            placeholder="Nova senha"
            secureTextEntry
            style={styles.input}
            value={novaSenha}
            onChangeText={setNovaSenha}
          />

          <TouchableOpacity
            style={styles.btn}
            onPress={alterarSenha}
          >
            <Text style={styles.btnText}>
              Alterar Senha
            </Text>
          </TouchableOpacity>

        </View>

        <View style={styles.menu}>

          <TouchableOpacity onPress={() => setScreen('home')}>
            <Text style={styles.menuText}>Início</Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={() => setScreen('favoritos')}>
            <Text style={styles.menuText}>Favoritos</Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={() => setScreen('perfil')}>
            <Text style={styles.menuText}>Perfil</Text>
          </TouchableOpacity>

        </View>

      </SafeAreaView>
    );
  }

  // HOME
  return (

    <SafeAreaView style={styles.container}>

      <View style={styles.topBar}>
        <Text style={styles.topTitle}>
          Países
        </Text>
      </View>

      <View style={{ padding: 12 }}>

        <TextInput
          placeholder="Pesquisar país..."
          style={styles.input}
          value={search}
          onChangeText={setSearch}
        />

      </View>

      {loading && (
        <ActivityIndicator size="large" />
      )}

      <ScrollView>

        {filtered.map((item, i) => (

          <TouchableOpacity
            key={i}
            style={styles.card}
            onPress={() => {
              setSelected(item);
              setScreen('detalhes');
            }}
          >

            <Image
              source={{ uri: item.flags.png }}
              style={styles.flag}
            />

            <View style={{ flex: 1 }}>

              <Text style={styles.countryName}>
                {item.name.common}
              </Text>

              <Text style={styles.countryCapital}>
                Capital: {item.capital?.[0]}
              </Text>

            </View>

            <TouchableOpacity
              onPress={() => favoritar(item)}
            >

              <Text style={styles.favoriteText}>
                {favoritos.find(
                  f => f.name.common === item.name.common
                )
                  ? 'Salvo'
                  : 'Salvar'}
              </Text>

            </TouchableOpacity>

          </TouchableOpacity>

        ))}

      </ScrollView>

      <View style={styles.menu}>

        <TouchableOpacity onPress={() => setScreen('home')}>
          <Text style={styles.menuText}>Início</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => setScreen('favoritos')}>
          <Text style={styles.menuText}>Favoritos</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => setScreen('perfil')}>
          <Text style={styles.menuText}>Perfil</Text>
        </TouchableOpacity>

      </View>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#F5F7FB'
  },

  loginContainer: {
    flex: 1,
    justifyContent: 'center',
    padding: 25
  },

  logoTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#2F56F6',
    marginBottom: 10
  },

  subtitle: {
    textAlign: 'center',
    color: '#777',
    marginBottom: 30
  },

  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 25,
    color: '#111'
  },

  topBar: {
    backgroundColor: '#2F56F6',
    padding: 18,
    alignItems: 'center'
  },

  topTitle: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold'
  },

  input: {
    backgroundColor: '#fff',
    padding: 14,
    borderRadius: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB'
  },

  btn: {
    backgroundColor: '#2F56F6',
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 10
  },

  btnText: {
    color: '#fff',
    fontWeight: 'bold'
  },

  link: {
    color: '#2F56F6',
    textAlign: 'center',
    marginTop: 15
  },

  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 12,
    marginHorizontal: 12,
    marginBottom: 10,
    borderRadius: 14
  },

  flag: {
    width: 55,
    height: 40,
    borderRadius: 6,
    marginRight: 12
  },

  countryName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#111'
  },

  countryCapital: {
    color: '#777',
    marginTop: 2
  },

  favoriteText: {
    color: '#2F56F6',
    fontWeight: 'bold'
  },

  banner: {
    width: '100%',
    height: 240
  },

  detailsContainer: {
    padding: 20
  },

  countryTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 20
  },

  detail: {
    fontSize: 16,
    marginBottom: 12,
    color: '#333'
  },

  profileContainer: {
    alignItems: 'center',
    marginTop: 35
  },

  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60
  },

  profileName: {
    fontSize: 22,
    fontWeight: 'bold',
    marginTop: 15
  },

  profileEmail: {
    color: '#777',
    marginTop: 5
  },

  menu: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    padding: 16,
    borderTopWidth: 1,
    borderColor: '#E5E7EB',
    backgroundColor: '#fff'
  },

  menuText: {
    color: '#2F56F6',
    fontWeight: 'bold'
  }

});