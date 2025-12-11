import { useState, useEffect } from "react";
import { View, Text, TextInput, Button, StyleSheet, Alert, TouchableOpacity } from "react-native";
import { router } from "expo-router";
import * as FileSystem from "expo-file-system";

const usersFilePath = FileSystem.documentDirectory + "users.json";

export default function Login() {
  const [usuario, setUsuario] = useState("");
  const [senha, setSenha] = useState("");
  const [usuarios, setUsuarios] = useState([]);

  // Carrega ou cria o arquivo users.json
  useEffect(() => {
    async function carregarUsuarios() {
      try {
        const file = await FileSystem.readAsStringAsync(usersFilePath);
        const data = JSON.parse(file);
        setUsuarios(data);
      } catch (error) {
        // Cria um arquivo com usuário padrão se não existir
        const usuariosIniciais = [
          { username: "admin", password: "123" },
          { username: "cliente", password: "abc" }
        ];
        await FileSystem.writeAsStringAsync(usersFilePath, JSON.stringify(usuariosIniciais));
        setUsuarios(usuariosIniciais);
      }
    }

    carregarUsuarios();
  }, []);

  async function handleLogin() {
    if (!usuario || !senha) {
      Alert.alert("Erro", "Preencha usuário e senha");
      return;
    }

    const usuarioValido = usuarios.find(
      (u) => u.username === usuario && u.password === senha
    );

    if (usuarioValido) {
      router.navigate("/cardapio");
    } else {
      Alert.alert("Erro", "Usuário ou senha inválidos.");
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Login</Text>

      <TextInput
        style={styles.input}
        placeholder="Usuário"
        value={usuario}
        onChangeText={setUsuario}
      />
      <TextInput
        style={styles.input}
        placeholder="Senha"
        value={senha}
        secureTextEntry
        onChangeText={setSenha}
      />
      <Button title="Entrar" onPress={handleLogin} />

      <TouchableOpacity onPress={() => router.navigate("/cadastro")}>
        <Text style={styles.link}>Não tem conta? Cadastre-se</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#E3F2FD",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  titulo: {
    fontSize: 24,
    marginBottom: 20,
  },
  input: {
    width: "100%",
    backgroundColor: "#fff",
    padding: 10,
    marginVertical: 8,
    borderRadius: 5,
    borderWidth: 1,
    borderColor: "#ccc",
  },
  link: {
    marginTop: 16,
    color: "#1976D2",
    fontWeight: "bold",
  },
});