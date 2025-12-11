import * as FileSystem from "expo-file-system";

const usersFilePath = FileSystem.documentDirectory + "users.json";

// Conteúdo inicial do users.json que você forneceu
const initialUsers = [
  { username: "admin", password: "123456" },
  { username: "cliente", password: "123456" },
];

// Função para garantir que o arquivo users.json exista e tenha conteúdo inicial se necessário
async function ensureUsersFileExists() {
  const fileInfo = await FileSystem.getInfoAsync(usersFilePath);
  if (!fileInfo.exists) {
    console.log("users.json não encontrado. Criando com dados iniciais...");
    await FileSystem.writeAsStringAsync(
      usersFilePath,
      JSON.stringify(initialUsers)
    );
    return initialUsers;
  }
  return null; // Indica que o arquivo já existe
}

export async function buscarUsuarios() {
  await ensureUsersFileExists(); // Garante que o arquivo exista
  try {
    const json = await FileSystem.readAsStringAsync(usersFilePath);
    const users = JSON.parse(json);
    // Adiciona um log para verificar os usuários carregados
    // console.log("Usuários carregados:", users);
    return users;
  } catch (error) {
    console.error("Erro ao buscar usuários:", error);
    // Se houver erro na leitura, tenta recriar com os iniciais (caso corrompido)
    console.log("Tentando recriar users.json devido a erro de leitura.");
    await FileSystem.writeAsStringAsync(
      usersFilePath,
      JSON.stringify(initialUsers)
    );
    return initialUsers; // Retorna os usuários iniciais como fallback
  }
}

export async function salvarNovoUsuario(novoUsuario) {
  const usuarios = await buscarUsuarios(); // Carrega os usuários existentes

  const existe = usuarios.some(
    (u) => u.username.toLowerCase() === novoUsuario.username.toLowerCase()
  );

  if (existe) {
    return { success: false, message: "Usuário já existe." };
  }

  try {
    const usuariosAtualizados = [...usuarios, novoUsuario];
    await FileSystem.writeAsStringAsync(
      usersFilePath,
      JSON.stringify(usuariosAtualizados)
    );
    // console.log("Novo usuário salvo:", novoUsuario);
    // console.log("Todos os usuários agora:", usuariosAtualizados);
    return { success: true };
  } catch (error) {
    console.error("Erro ao salvar novo usuário:", error);
    return {
      success: false,
      message: "Erro ao salvar os dados. Tente novamente.",
    };
  }
}