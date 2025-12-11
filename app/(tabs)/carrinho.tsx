import React, { useState, useEffect, useCallback } from "react";
import {
  View,
  Text,
  Button,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Alert,
  Image,
} from "react-native";
import { router } from "expo-router";

interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  image: string; // Nome do arquivo da imagem, ex: "bruschetta.jpg"
}

// Mapeamento dos nomes de arquivo para os 'require' das imagens
const imageSources: { [key: string]: any } = {
  "bruschetta.jpg": require("../../assets/images/bruschetta.jpg"),
  "empada.jpg": require("../../assets/images/empada.jpg"),
  "coxinha.jpg": require("../../assets/images/coxinha.jpg"),
  "carbonara.jpg": require("../../assets/images/carbonara.jpg"),
  "feijoada.jpg": require("../../assets/images/feijoada.jpg"),
  "bolo_chocolate.jpg": require("../../assets/images/bolo_chocolate.jpg"),
  "pudim.jpg": require("../../assets/images/pudim.jpg"),
  // Adicione mais imagens aqui conforme necessário
};

const parsePrice = (priceString: string): number => {
  const cleanedString = priceString.replace("R$", "").replace(",", ".").trim();
  const price = parseFloat(cleanedString);
  return isNaN(price) ? 0 : price; // Retorna 0 se não for um número válido
};

// Itens do menu como base (poderiam vir de um serviço/API)
const initialMenuItems: Omit<CartItem, "quantity">[] = [
  {
    id: "pp002",
    name: "Feijoada Completa",
    price: parsePrice("R$ 55,00"),
    image: "feijoada.jpg",
  },
  {
    id: "ent001",
    name: "Bruschetta Clássica",
    price: parsePrice("R$ 25,00"),
    image: "bruschetta.jpg",
  },
  {
    id: "pp001",
    name: "Spaghetti Carbonara",
    price: parsePrice("R$ 48,50"),
    image: "carbonara.jpg",
  },
  {
    id: "sal001",
    name: "Empada de Palmito",
    price: parsePrice("R$ 8,00"),
    image: "empada.jpg",
  }, // Exemplo de nome mais descritivo
  {
    id: "sob002",
    name: "Bolo de Chocolate",
    price: parsePrice("R$ 18,00"),
    image: "bolo_chocolate.jpg",
  },
  {
    id: "beb001",
    name: "Pudim de Leite",
    price: parsePrice("R$ 12,00"),
    image: "pudim.jpg",
  },
  {
    id: "ent003",
    name: "Coxinha de Frango",
    price: parsePrice("R$ 6,00"),
    image: "coxinha.jpg",
  },
];

// Adiciona a propriedade quantity a cada item do menu para inicializar o carrinho
const menuItemsWithQuantity: CartItem[] = initialMenuItems.map((item) => ({
  ...item,
  quantity: 0,
}));

export default function CarrinhoScreen() {
  // Renomeado para CarrinhoScreen para clareza
  const [cartItems, setCartItems] = useState<CartItem[]>(
    // Cria uma cópia profunda para evitar mutações no array original ao resetar
    JSON.parse(JSON.stringify(menuItemsWithQuantity))
  );
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState<
    string | null
  >(null);
  const [total, setTotal] = useState<number>(0);

  useEffect(() => {
    const newTotal = cartItems.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );
    setTotal(newTotal);
  }, [cartItems]);

  const handleIncreaseQuantity = (itemId: string) => {
    setCartItems((prevItems) =>
      prevItems.map((item) =>
        item.id === itemId ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  };

  const handleDecreaseQuantity = (itemId: string) => {
    setCartItems((prevItems) =>
      prevItems.map((item) =>
        item.id === itemId && item.quantity > 0
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
    );
  };

  const handleSelectPaymentMethod = (method: string) => {
    setSelectedPaymentMethod(method);
  };

  const handleConfirmOrder = () => {
    const itemsInOrder = cartItems.filter((item) => item.quantity > 0);
    if (itemsInOrder.length === 0) {
      Alert.alert(
        "Carrinho Vazio",
        "Adicione itens ao carrinho antes de confirmar."
      );
      return;
    }
    if (!selectedPaymentMethod) {
      Alert.alert("Pagamento", "Por favor, selecione uma forma de pagamento.");
      return;
    }
    Alert.alert(
      "Pedido Confirmado!",
      `Total: R$ ${total
        .toFixed(2)
        .replace(
          ".",
          ","
        )}\nPagamento: ${selectedPaymentMethod}\nObrigado por seu pedido!`,
      [
        {
          text: "OK",
          onPress: () => {
            // Reseta as quantidades dos itens para uma nova compra
            setCartItems(JSON.parse(JSON.stringify(menuItemsWithQuantity)));
            setSelectedPaymentMethod(null);
            router.navigate("/"); // Ou para uma tela de 'meus pedidos', etc.
          },
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <ScrollView
        style={styles.scrollContainer}
        contentContainerStyle={styles.scrollContentContainer}
      >
        <Text style={styles.titulo}>Seu Carrinho</Text>

        {/* Cabeçalho da Tabela de Itens */}
        <View style={styles.headerRow}>
          <View style={styles.headerImageColPlaceholder} />{" "}
          {/* Espaço para imagem */}
          <Text style={[styles.headerText, styles.headerNameCol]}>Produto</Text>
          <Text style={[styles.headerText, styles.headerPriceCol]}>
            Preço Unit.
          </Text>
          <Text style={[styles.headerText, styles.headerQuantityCol]}>
            Qtd.
          </Text>
        </View>

        {/* Lista de Itens no Carrinho */}
        {cartItems.map((item) => {
          const imageSrc = imageSources[item.image]; // Busca a imagem correspondente
          return (
            <View key={item.id} style={styles.itemRow}>
              {/* Coluna da Imagem */}
              <View style={styles.itemImageContainer}>
                {imageSrc ? (
                  <Image
                    source={imageSrc}
                    style={styles.itemImage}
                    resizeMode="cover"
                  />
                ) : (
                  <View style={styles.itemImagePlaceholder}>
                    <Text style={styles.placeholderText}>Sem Imagem</Text>
                  </View>
                )}
              </View>

              {/* Coluna do Nome */}
              <Text
                style={styles.itemNameCol}
                numberOfLines={2}
                ellipsizeMode="tail"
              >
                {item.name}
              </Text>

              {/* Coluna do Preço */}
              <Text style={styles.itemPriceCol}>
                R$ {item.price.toFixed(2).replace(".", ",")}
              </Text>

              {/* Coluna da Quantidade */}
              <View style={styles.quantidadeContainer}>
                <TouchableOpacity
                  onPress={() => handleDecreaseQuantity(item.id)}
                  style={styles.quantityButton}
                  disabled={item.quantity === 0} // Desabilita se quantidade for 0
                >
                  <Text style={styles.quantityButtonText}>-</Text>
                </TouchableOpacity>
                <Text style={styles.quantityText}>{item.quantity}</Text>
                <TouchableOpacity
                  onPress={() => handleIncreaseQuantity(item.id)}
                  style={styles.quantityButton}
                >
                  <Text style={styles.quantityButtonText}>+</Text>
                </TouchableOpacity>
              </View>
            </View>
          );
        })}

        {cartItems.every((item) => item.quantity === 0) && (
          <Text style={styles.emptyCartText}>
            Seu carrinho está vazio. Adicione itens do cardápio!
          </Text>
        )}

        <Text style={styles.total}>
          Total: R$ {total.toFixed(2).replace(".", ",")}
        </Text>
      </ScrollView>

      {/* Seção de Pagamento e Confirmação */}
      <View style={styles.paymentOptionsContainer}>
        <Text style={styles.pagamentoTitulo}>Forma de Pagamento</Text>
        {["Cartão de Crédito", "PIX", "Dinheiro"].map((method) => (
          <TouchableOpacity
            key={method}
            style={[
              styles.botaoPagamento,
              selectedPaymentMethod === method &&
                styles.botaoPagamentoSelecionado,
            ]}
            onPress={() => handleSelectPaymentMethod(method)}
          >
            <Text
              style={[
                styles.botaoTexto,
                selectedPaymentMethod === method &&
                  styles.botaoTextoSelecionado,
              ]}
            >
              {method}
            </Text>
          </TouchableOpacity>
        ))}
        <View style={styles.confirmButtonContainer}>
          <Button
            title="Confirmar Pedido"
            onPress={handleConfirmOrder}
            color="#D32F2F"
          />
          <View style={{ marginTop: 10 }}>
            {" "}
            {/* Adiciona espaço entre os botões */}
            <Button
              title="Voltar ao Cardápio"
              onPress={() => router.navigate("/cardapio")}
              color="#D32F2F"
            />
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFEEEB", // Um tom de pêssego claro
  },
  scrollContainer: {
    flex: 1,
  },
  scrollContentContainer: {
    padding: 10,
    paddingBottom: 20, // Espaço extra no final da rolagem
  },
  titulo: {
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 20, // Aumentado para mais espaço
    color: "#8B4513", // Marrom escuro
    textAlign: "center",
  },
  // Estilos do Cabeçalho da Tabela
  headerRow: {
    flexDirection: "row",
    paddingBottom: 10, // Aumentado
    borderBottomWidth: 2, // Aumentado para mais destaque
    borderBottomColor: "#D2691E", // Laranja queimado
    marginBottom: 10, // Aumentado
    alignItems: "center",
  },
  headerText: {
    fontSize: 14, // Aumentado
    fontWeight: "bold",
    color: "#B22222", // Vermelho tijolo
  },
  headerImageColPlaceholder: {
    // Placeholder para alinhar com a coluna da imagem
    width: 60, // Largura da imagem + margens laterais
    marginRight: 10,
  },
  headerNameCol: {
    flex: 2.5, // Proporção para nome do produto
    paddingHorizontal: 5,
  },
  headerPriceCol: {
    flex: 1.5, // Proporção para preço
    textAlign: "right",
    paddingHorizontal: 5,
  },
  headerQuantityCol: {
    flex: 1.2, // Proporção para quantidade, ajustada
    textAlign: "center",
  },
  // Estilos dos Itens da Tabela
  itemRow: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 8,
    paddingVertical: 10,
    backgroundColor: "#FFFFFF", // Fundo branco para cada item
    borderRadius: 10,
    elevation: 2, // Sombra para Android
    shadowColor: "#8B4513", // Sombra para iOS
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  itemImageContainer: {
    // Container para a imagem ou placeholder
    width: 60, // Largura fixa para a coluna da imagem
    height: 60, // Altura fixa
    justifyContent: "center",
    alignItems: "center",
    marginHorizontal: 5, // Margem horizontal original
    marginRight: 10, // Margem à direita da imagem
  },
  itemImage: {
    width: "100%",
    height: "100%",
    borderRadius: 8, // Bordas arredondadas para a imagem
  },
  itemImagePlaceholder: {
    width: "100%",
    height: "100%",
    borderRadius: 8,
    backgroundColor: "#E0E0E0", // Cinza claro para placeholder
    justifyContent: "center",
    alignItems: "center",
  },
  placeholderText: {
    fontSize: 10,
    color: "#757575", // Cinza escuro para texto do placeholder
  },
  itemNameCol: {
    flex: 2.5, // Mesma proporção do header
    fontSize: 15, // Aumentado
    fontWeight: "500",
    color: "#5D4037", // Marrom mais suave
    paddingHorizontal: 5,
  },
  itemPriceCol: {
    flex: 1.5, // Mesma proporção do header
    fontSize: 15, // Aumentado
    color: "#D2691E", // Laranja queimado
    textAlign: "right",
    paddingHorizontal: 5,
    fontWeight: "bold",
  },
  quantidadeContainer: {
    flex: 1.2, // Mesma proporção do header, ajustada
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around", // Distribui melhor os botões
  },
  quantityButton: {
    backgroundColor: "#FFCCBC", // Pêssego mais claro
    paddingHorizontal: 12, // Aumentado
    paddingVertical: 6, // Aumentado
    borderRadius: 20, // Mais arredondado
  },
  quantityButtonText: {
    fontSize: 18, // Aumentado
    fontWeight: "bold",
    color: "#8B4513", // Marrom escuro
  },
  quantityText: {
    fontSize: 16, // Aumentado
    fontWeight: "bold",
    color: "#3E2723", // Marrom bem escuro
    minWidth: 25, // Largura mínima para o número
    textAlign: "center",
  },
  emptyCartText: {
    textAlign: "center",
    fontSize: 16,
    color: "#8B4513",
    marginTop: 30,
    marginBottom: 20,
  },
  total: {
    fontSize: 22, // Aumentado
    fontWeight: "bold",
    marginVertical: 30, // Aumentado
    textAlign: "right",
    color: "#8B4513", // Marrom escuro
    paddingRight: 10,
  },
  // Estilos da Seção de Pagamento
  paymentOptionsContainer: {
    padding: 15, // Aumentado
    borderTopWidth: 2, // Aumentado
    borderTopColor: "#D2691E", // Laranja queimado
    backgroundColor: "#FFF8F5", // Um branco levemente rosado/pêssego
  },
  pagamentoTitulo: {
    fontSize: 20, // Aumentado
    fontWeight: "bold",
    marginBottom: 15, // Aumentado
    color: "#8B4513", // Marrom escuro
    textAlign: "center",
  },
  botaoPagamento: {
    backgroundColor: "#FFFFFF", // Fundo branco
    paddingVertical: 14, // Aumentado
    paddingHorizontal: 10,
    borderRadius: 8,
    marginBottom: 12, // Aumentado
    borderWidth: 1.5, // Aumentado
    borderColor: "#D2691E", // Laranja queimado
    alignItems: "center",
  },
  botaoPagamentoSelecionado: {
    backgroundColor: "#D2691E", // Laranja queimado
    borderColor: "#A0522D", // Borda um pouco mais escura quando selecionado
  },
  botaoTexto: {
    color: "#D2691E", // Laranja queimado
    textAlign: "center",
    fontWeight: "bold",
    fontSize: 16,
  },
  botaoTextoSelecionado: {
    color: "#FFFFFF", // Texto branco quando selecionado
  },
  confirmButtonContainer: {
    marginTop: 20,
  },
});
