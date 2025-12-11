import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  Button,
  StyleSheet,
  SafeAreaView,
  Alert,
  StatusBar,
  TouchableOpacity, // Adicionado para consistência, caso queira usar
} from "react-native";
import { router } from "expo-router";
import { salvarNovoUsuario } from "../../services/userService"; // Caminho ajustado

export default function NovoUsuarioScreen() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleCadastro = async () => {
    setError(""); // Limpa erros anteriores
    if (!username.trim() || !password.trim() || !confirmPassword.trim()) {
      setError("Todos os campos são obrigatórios.");
      return;
    }

    if (!/^[a-zA-Z0-9_]+$/.test(username)) {
      setError(
        "O nome de usuário só pode conter letras, números e underscores."
      );
      return;
    }

    if (password !== confirmPassword) {
      setError("As senhas não coincidem.");
      return;
    }

    if (password.length < 6) {
      setError("A senha deve ter pelo menos 6 caracteres.");
      return;
    }

    setIsLoading(true);
    try {
      const resultado = await salvarNovoUsuario({
        username: username.trim().toLowerCase(),
        password,
      });

      if (resultado.success) {
        Alert.alert(
          "Cadastro Realizado!",
          "Seu usuário foi cadastrado com sucesso.",
          [
            {
              text: "OK",
              onPress: () => {
                setUsername("");
                setPassword("");
                setConfirmPassword("");
                router.replace("/"); // Redireciona para a tela inicial
              },
            },
          ]
        );
      } else {
        setError(resultado.message || "Erro ao cadastrar usuário.");
      }
    } catch (e) {
      console.error("Erro ao salvar usuário na tela:", e);
      setError("Erro inesperado. Verifique sua conexão e tente novamente.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.container}>
        <View style={styles.content}>
          <Text style={styles.title}>Criar Nova Conta</Text>

          {error ? <Text style={styles.errorText}>{error}</Text> : null}

          <TextInput
            style={styles.input}
            placeholder="Nome de usuário"
            value={username}
            onChangeText={setUsername}
            autoCapitalize="none"
            placeholderTextColor="#888"
          />

          <TextInput
            style={styles.input}
            placeholder="Senha"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
            placeholderTextColor="#888"
          />

          <TextInput
            style={styles.input}
            placeholder="Confirmar Senha"
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            secureTextEntry
            placeholderTextColor="#888"
          />

          <View style={styles.buttonContainer}>
            <TouchableOpacity
              style={styles.button}
              onPress={handleCadastro}
              disabled={isLoading}
            >
              <Text style={styles.buttonText}>
                {isLoading ? "Cadastrando..." : "Cadastrar"}
              </Text>
            </TouchableOpacity>
          </View>

          <View style={styles.buttonContainer}>
            <TouchableOpacity
              style={styles.secondaryButton}
              onPress={() => router.push("/(tabs)")} // Redireciona para a aba index.tsx
            >
              <Text style={styles.secondaryButtonText}>
                Já tenho conta (Login)
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#FFE5D9", // Fundo alaranjado claro
  },
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: "5%", // Ajusta o padding para ser responsivo
    paddingVertical: "5%", // Adiciona padding vertical para notebooks
  },
  content: {
    width: "100%", // Ocupa toda a largura disponível
    maxWidth: 500, // Limita a largura máxima para dispositivos maiores
    backgroundColor: "#FFB997", // Fundo do formulário alaranjado
    padding: 25,
    borderRadius: 15, // Bordas arredondadas para o formulário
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
    borderRadius: 10, // Bordas arredondadas para os campos de entrada
    marginBottom: 15,
    paddingHorizontal: 15,
    fontSize: 16,
    backgroundColor: "#FFF5EE", // Fundo do campo de entrada creme claro
    color: "#8B4513", // Texto marrom escuro
  },
  buttonContainer: {
    marginTop: 10,
    width: "100%", // Botões ocupam toda a largura disponível
    maxWidth: 300, // Limita a largura máxima dos botões
    alignSelf: "center",
  },
  button: {
    backgroundColor: "#D2691E", // Fundo alaranjado escuro
    paddingVertical: 12,
    borderRadius: 10, // Bordas arredondadas para os botões
    alignItems: "center",
  },
  buttonText: {
    color: "#FFF5EE", // Texto creme claro
    fontSize: 16,
    fontWeight: "bold",
  },
  secondaryButton: {
    backgroundColor: "#B22222", // Fundo vermelho escuro
    paddingVertical: 12,
    borderRadius: 10, // Bordas arredondadas para os botões secundários
    alignItems: "center",
    marginTop: 10,
  },
  secondaryButtonText: {
    color: "#FFF5EE", // Texto creme claro
    fontSize: 16,
    fontWeight: "bold",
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
