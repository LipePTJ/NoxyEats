import { useState } from "react"
import {
  View,
  Text,
  TextInput,
  Pressable,
  ScrollView,
  Image,
  FlatList,
} from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"
import { colors } from "../../themes/colors"
import { CATEGORIES, PRODUCTS } from "../../data/mockData"
import { CardProduct } from "../../components/CardProduct"
import logo from "../../assets/noxy-logo.png"
import noxyBusca from "../../assets/noxy-busca.png"
import { styles } from "./style"

export const HomeScreen = ({ navigation }) => {
  const [search, setSearch] = useState("")

  const bestSellers = PRODUCTS.filter((item) => item.bestSeller)

  const handleSearchSubmit = () => {
    navigation.navigate("products", { initialSearch: search })
    setSearch("")
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <View>
            <Text style={styles.deliverLabel}>ENTREGAR EM</Text>
            <Text style={styles.addressText}>Rua do Ze Ninguem 67 ▾</Text>
          </View>

          <Pressable
            style={styles.avatarContainer}
            onPress={() => navigation.replace("login")}
          >
            <Image source={logo} style={styles.avatarImage} />
          </Pressable>
        </View>

        <View style={styles.searchBox}>
          <TextInput
            style={styles.searchInput}
            placeholder="Buscar comidas..."
            placeholderTextColor={colors.colorGray}
            value={search}
            onChangeText={setSearch}
            returnKeyType="search"
            onSubmitEditing={handleSearchSubmit}
          />
        </View>

        <View style={styles.banner}>
          <View style={styles.bannerContent}>
            <Text style={styles.bannerTitle}>Fome de quê?</Text>
            <Text style={styles.bannerSubtitle}>
              Peça agora e receba em casa.
            </Text>
            <Pressable
              style={({ pressed }) => [styles.bannerButton, pressed && { opacity: 0.85 }]}
              onPress={() => navigation.navigate("products")}
            >
              <Text style={styles.bannerButtonText}>Pedir agora</Text>
            </Pressable>
          </View>

          <Image source={noxyBusca} style={styles.bannerMascot} />
        </View>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Categorias</Text>
          <Pressable onPress={() => navigation.navigate("products")}>
            <Text style={styles.seeAllText}>Ver todas ›</Text>
          </Pressable>
        </View>

        <View style={styles.categoriesRow}>
          {CATEGORIES.map((category) => (
            <Pressable
              key={category.id}
              style={({ pressed }) => [styles.categoryCard, pressed && { opacity: 0.85 }]}
              onPress={() =>
                navigation.navigate("products", { initialCategory: category.name })
              }
            >
              <Image
                source={{ uri: category.image }}
                style={styles.categoryImage}
              />
              <Text style={styles.categoryName}>{category.name}</Text>
            </Pressable>
          ))}
        </View>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Mais vendidos</Text>
        </View>

        <FlatList
          data={bestSellers}
          horizontal
          showsHorizontalScrollIndicator={false}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{ gap: 12, paddingVertical: 4 }}
          renderItem={({ item }) => (
            <CardProduct
              product={item}
              onPress={() => navigation.navigate("details", { product: item })}
              onAddPress={() => navigation.navigate("details", { product: item })}
            />
          )}
        />
      </ScrollView>
    </SafeAreaView>
  )
}