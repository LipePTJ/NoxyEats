import { useState } from "react"
import {
  View,
  Text,
  TextInput,
  Pressable,
  FlatList,
  Image,
} from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"
import { colors } from "../../themes/colors"
import { PRODUCTS } from "../../data/mockData"
import { CardProduct } from "../../components/CardProduct"
import noxyVazio from "../../assets/noxy-carrinho-vazio.png"
import { styles } from "./style"

const FILTER_CATEGORIES = ["Todos", "Burgers", "Pizzas", "Sushi"]

export const CatalogScreen = ({ route, navigation }) => {
  const initialCategory = route?.params?.initialCategory || "Todos"
  const initialSearch = route?.params?.initialSearch || ""

  const [selectedCategory, setSelectedCategory] = useState(initialCategory)
  const [search, setSearch] = useState(initialSearch)

  const filteredProducts = PRODUCTS.filter((item) => {
    const matchesCategory =
      selectedCategory === "Todos" || item.category === selectedCategory
    const matchesSearch = item.name
      .toLowerCase()
      .includes(search.toLowerCase())
    return matchesCategory && matchesSearch
  })

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <View style={styles.topBar}>
          <Pressable style={styles.backButton} onPress={() => navigation.goBack()}>
            <Text style={styles.backText}>‹</Text>
          </Pressable>
          <Text style={styles.title}>Cardápio</Text>
        </View>

        <View style={styles.searchBox}>
          <TextInput
            style={styles.searchInput}
            placeholder="Buscar no cardápio..."
            placeholderTextColor={colors.colorGray}
            value={search}
            onChangeText={setSearch}
          />
        </View>

        <View style={styles.chipsContainer}>
          {FILTER_CATEGORIES.map((category) => {
            const isActive = selectedCategory === category
            return (
              <Pressable
                key={category}
                style={[styles.chip, isActive && styles.chipActive]}
                onPress={() => setSelectedCategory(category)}
              >
                <Text
                  style={[styles.chipText, isActive && styles.chipTextActive]}
                >
                  {category}
                </Text>
              </Pressable>
            )
          })}
        </View>
      </View>

      <FlatList
        data={filteredProducts}
        numColumns={2}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.gridContent}
        columnWrapperStyle={styles.columnWrapper}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={{ alignItems: "center", marginTop: 40 }}>
            <Image
              source={noxyVazio}
              style={{ width: 130, height: 130, resizeMode: "contain", marginBottom: 12 }}
            />
            <Text style={styles.emptyText}>Nenhum item encontrado.</Text>
          </View>
        }
        renderItem={({ item }) => (
          <CardProduct
            product={item}
            style={styles.gridCard}
            onPress={() => navigation.navigate("details", { product: item })}
            onAddPress={() => navigation.navigate("details", { product: item })}
          />
        )}
      />
    </SafeAreaView>
  )
}