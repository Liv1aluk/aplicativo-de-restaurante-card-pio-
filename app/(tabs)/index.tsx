import React, { useState, useEffect } from "react";
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  Button,
  SafeAreaView,
  Alert,
  ActivityIndicator,
  StatusBar,
  TouchableOpacity,
} from "react-native";
import * as FileSystem from "expo-file-system";
import { router } from "expo-router"; // Importando o router para navegação

// Importando os dados dos usuários
import usuariosCadastrados from "../../data/users.json"; // Certifique-se de que o caminho está correto

// --- Interfaces definidas ---
interface Usuario {
  id: string;
  username: string;
  password: string; // Em produção, isso seria um hash!
  nomeCompleto: string;
}

interface LoginState {
  isLoggedIn: boolean;
  loggedInUser?: Usuario; // Opcional: armazenar dados do usuário logado
}

// --- Fim das Interfaces ---

// Nome do arquivo para salvar o estado de login
const LOGIN_STATE_FILENAME = "login_session_state.json";
const loginStateFilePath = `${FileSystem.documentDirectory}${LOGIN_STATE_FILENAME}`;

export default function App() {
  const [usernameInput, setUsernameInput] = useState("");
  const [passwordInput, setPasswordInput] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loggedInUserData, setLoggedInUserData] = useState<Usuario | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [loginError, setLoginError] = useState("");

  // Função para salvar estado de login
  const saveLoginState = async (loggedIn: boolean, user?: Usuario) => {
    try {
      const stateToSave: LoginState = { isLoggedIn: loggedIn, loggedInUser: user };
      await FileSystem.writeAsStringAsync(loginStateFilePath, JSON.stringify(stateToSave));
    } catch (error) {
      console.error("Erro ao salvar estado de login:", error);
    }
  };

  // Função para carregar estado de login
  useEffect(() => {
    const loadLoginState = async () => {
      setIsLoading(true);
      try {
        const fileInfo = await FileSystem.getInfoAsync(loginStateFilePath);
        if (fileInfo.exists) {
          const storedStateString = await FileSystem.readAsStringAsync(loginStateFilePath);
          const loadedState: LoginState = JSON.parse(storedStateString);
          setIsLoggedIn(loadedState.isLoggedIn);
          if (loadedState.isLoggedIn && loadedState.loggedInUser) {
            setLoggedInUserData(loadedState.loggedInUser);
          }
        }
      } catch (error) {
        console.error("Erro ao carregar estado de login:", error);
        setIsLoggedIn(false);
        setLoggedInUserData(null);
      } finally {
        setIsLoading(false);
      }
    };

    loadLoginState();
  }, []);

  // Função de login
  const handleLogin = () => {
    setLoginError(""); // Limpa erros anteriores

    const userFound = (usuariosCadastrados as Usuario[]).find(
      (user) => user.username === usernameInput.trim() && user.password === passwordInput
    );

    if (userFound) {
      setIsLoggedIn(true);
      setLoggedInUserData(userFound);
      saveLoginState(true, userFound); // Persiste o estado logado
      setUsernameInput(""); // Limpa campos
      setPasswordInput("");
      router.push("/cardapio"); // Navega para a tela de "Cardápio"
    } else {
      setLoginError("Usuário ou senha inválidos!");
      setIsLoggedIn(false);
      setLoggedInUserData(null);
      saveLoginState(false); // Persiste o estado deslogado
    }
  };

  // Função de logout
  const handleLogout = () => {
    setIsLoggedIn(false);
    setLoggedInUserData(null);
    saveLoginState(false); // Persiste o estado deslogado
    setLoginError("");
  };

  // Renderização inicial (loading)
  if (isLoading) {
    return (
      <SafeAreaView style={styles.containerCentered}>
        <ActivityIndicator size="large" color="#007bff" />
        <Text>Verificando sessão...</Text>
      </SafeAreaView>
    );
  }

  // Renderização para tela de login
  if (!isLoggedIn) {
    return (
      <SafeAreaView style={styles.container}>
        <StatusBar barStyle="dark-content" />
        <View style={styles.content}>
          <Text style={styles.title}>Acessar Conta</Text>
          <TextInput
            style={styles.input}
            placeholder="Usuário (ex: aluno)"
            value={usernameInput}
            onChangeText={setUsernameInput}
            autoCapitalize="none"
          />
          <TextInput
            style={styles.input}
            placeholder="Senha (ex: 123)"
            value={passwordInput}
            onChangeText={setPasswordInput}
            secureTextEntry
          />
          {loginError ? (
            <Text style={styles.errorText}>{loginError}</Text>
          ) : null}
          <View style={styles.buttonContainer}>
            <Button title="Login" onPress={handleLogin} color="#B22222" />
          </View>
          <TouchableOpacity
            style={styles.linkContainer}
            onPress={() => router.push("/novoUsuario")} // Navega para a tela de cadastro
          >
            <Text style={styles.linkText}>Não tem uma conta? Cadastre-se</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  // Renderização para usuário logado
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.content}>
        <Text style={styles.title}>
          Bem-vindo, {loggedInUserData?.nomeCompleto}!
        </Text>
        <Button title="Sair" onPress={handleLogout} color="#FF6347" />
      </View>
    </SafeAreaView>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFE5D9", // Fundo alaranjado claro
    justifyContent: "center",
    alignItems: "center",
  },
  containerCentered: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#FFE5D9", // Fundo alaranjado claro
  },
  content: {
    width: "85%",
    maxWidth: 400,
    backgroundColor: "#FFB997", // Fundo do formulário alaranjado
    padding: 25,
    borderRadius: 10,
    elevation: 5,
    shadowColor: "#8B4513", // Sombra marrom escuro
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.23,
    shadowRadius: 2.62,
    alignItems: "stretch",
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 25,
    textAlign: "center",
    color: "#8B4513", // Título marrom escuro
  },
  input: {
    height: 50,
    borderColor: "#D2691E", // Borda alaranjada escura
    borderWidth: 1,
    borderRadius: 8,
    marginBottom: 15,
    paddingHorizontal: 15,
    fontSize: 16,
    backgroundColor: "#FFF5EE", // Fundo do campo de entrada creme claro
    color: "#8B4513", // Texto marrom escuro
  },
  buttonContainer: {
    marginTop: 10,
  },
  errorText: {
    color: "#B22222", // Vermelho escuro para mensagens de erro
    textAlign: "center",
    marginBottom: 10,
  },
  linkContainer: {
    marginTop: 15,
    alignItems: "center",
  },
  linkText: {
    color: "#8B4513", // Texto do link marrom escuro
    fontSize: 16,
    fontWeight: "bold",
  },
});