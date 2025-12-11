import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  FlatList,
  Button,
} from "react-native";
import { router } from "expo-router";
import menuData from "../../data/menu.json"; // Importa os dados do JSON

interface Produto {
  id: string;
  name: string;
  description: string;
  price: string;
  image: string;
}

export default function Cardapio() {
  function irParaCarrinho() {
    router.navigate("/carrinho");
  }

  // Função para renderizar cada item do produto
  const renderProdutoItem = ({ item }: { item: Produto }) => {
    return (
      <View style={styles.itemContainer}>
        {item.image ? (
          <Image
            source={menuData.find((produto) => produto.image === item.image) ? require(`../../assets/images/${item.image}`) : null}
            style={styles.itemImage}
          />
        ) : (
          <View style={styles.imagePlaceholder}>
            <Text style={styles.imagePlaceholderText}>Imagem não encontrada</Text>
          </View>
        )}
        <View style={styles.itemDetails}>
          <Text style={styles.itemName}>{item.name}</Text>
          <Text style={styles.itemDescription}>{item.description}</Text>
          <Text style={styles.itemPrice}>{item.price}</Text>
        </View>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.headerContainer}>
        <Text style={styles.nomeRestaurante}>Restaurante Saboroso</Text>
        <Text style={styles.descRestaurante}>
          Comida caseira com toque gourmet.
        </Text>
        <Text style={styles.horarioRestaurante}>Horário: 11h - 22h</Text>
      </View>

      {/* FlatList para renderizar os produtos */}
      <FlatList
        data={menuData[0].items} // Acessa os itens do JSON
        renderItem={renderProdutoItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContainer}
      />

      <View style={styles.buttonCarrinhoContainer}>
        <Button
          title="Ir para o Carrinho"
          onPress={irParaCarrinho}
          color="#FF6347"
        />
      </View>
      <View style={{ marginTop: 10 }}>
        <Button
          title="Voltar ao início"
          onPress={() => router.navigate("/(tabs)")}
          color="#D32F2F"
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFE5D9",
  },
  headerContainer: {
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: "#FFB997",
    borderBottomWidth: 1,
    borderBottomColor: "#D2691E",
    marginBottom: 10,
  },
  nomeRestaurante: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#8B4513",
    textAlign: "center",
  },
  descRestaurante: {
    fontSize: 16,
    color: "#8B4513",
    textAlign: "center",
    marginVertical: 4,
  },
  horarioRestaurante: {
    fontSize: 14,
    color: "#D2691E",
    textAlign: "center",
  },
  listContainer: {
    paddingHorizontal: 15,
    paddingBottom: 20,
  },
  itemContainer: {
    flexDirection: "row",
    backgroundColor: "#FFF5EE",
    borderRadius: 8,
    padding: 12,
    marginBottom: 12,
    elevation: 3,
    shadowColor: "#8B4513",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 1.41,
  },
  itemImage: {
    width: 80,
    height: 80,
    borderRadius: 8,
    marginRight: 12,
  },
  imagePlaceholder: {
    width: 80,
    height: 80,
    borderRadius: 8,
    marginRight: 12,
    backgroundColor: "#E0E0E0",
    justifyContent: "center",
    alignItems: "center",
  },
  imagePlaceholderText: {
    fontSize: 10,
    color: "#777",
    textAlign: "center",
  },
  itemDetails: {
    flex: 1,
    justifyContent: "center",
  },
  itemName: {
    fontSize: 17,
    fontWeight: "bold",
    color: "#8B4513",
  },
  itemDescription: {
    fontSize: 14,
    color: "#D2691E",
    marginVertical: 3,
  },
  itemPrice: {
    fontSize: 15,
    fontWeight: "bold",
    color: "#E85D04",
  },
  buttonCarrinhoContainer: {
    marginHorizontal: 20,
    marginVertical: 25,
  },
});