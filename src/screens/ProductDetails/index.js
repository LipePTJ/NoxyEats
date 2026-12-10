import { useState } from "react"
import {
  View,
  Text,
  Image,
  Pressable,
  ScrollView,
  Alert,
} from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"
import { PRODUCTS } from "../../data/mockData"
import { styles } from "./style"

export const ProductDetails = ({ route, navigation }) => {
  const product = route?.params?.product || PRODUCTS[0]

  const [quantity, setQuantity] = useState(1)
  const [selectedAddons, setSelectedAddons] = useState([])

  const toggleAddon = (addon) => {
    const exists = selectedAddons.some((item) => item.id === addon.id)
    if (exists) {
      setSelectedAddons(selectedAddons.filter((item) => item.id !== addon.id))
    } else {
      setSelectedAddons([...selectedAddons, addon])
    }
  }

  const addonsTotal = selectedAddons.reduce((sum, item) => sum + item.price, 0)
  const finalPrice = (product.price + addonsTotal) * quantity

  const handleAddToOrder = () => {
    Alert.alert(
      "Adicionado ao pedido!",
      `${quantity}x ${product.name} — Total: R$ ${finalPrice.toFixed(2).replace('.', ',')}`,
      [{ text: "OK", onPress: () => navigation.goBack() }]
    )
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.imageWrapper}>
          <Image source={{ uri: product.image }} style={styles.productImage} />

          <Pressable
            style={styles.backButton}
            onPress={() => navigation.goBack()}
          >
            <Text style={styles.backText}>‹</Text>
          </Pressable>
        </View>

        <View style={styles.content}>
          <View style={styles.titleRow}>
            <Text style={styles.productName}>{product.name}</Text>
            <Text style={styles.productPrice}>
              R$ {product.price.toFixed(2).replace('.', ',')}
            </Text>
          </View>

          <View style={styles.ratingRow}>
            <Text style={styles.starText}>★</Text>
            <Text style={styles.ratingText}>{product.rating}</Text>
            <Text style={styles.reviewsText}>
              ({product.reviews} avaliações)
            </Text>
          </View>

          <Text style={styles.description}>{product.description}</Text>

          {product.addons && product.addons.length > 0 && (
            <>
              <Text style={styles.sectionTitle}>Adicionais</Text>

              {product.addons.map((addon) => {
                const isSelected = selectedAddons.some(
                  (item) => item.id === addon.id
                )
                return (
                  <Pressable
                    key={addon.id}
                    style={[
                      styles.addonRow,
                      isSelected && styles.addonRowSelected,
                    ]}
                    onPress={() => toggleAddon(addon)}
                  >
                    <View style={styles.addonLeft}>
                      <View
                        style={[
                          styles.checkbox,
                          isSelected && styles.checkboxSelected,
                        ]}
                      >
                        {isSelected && <Text style={styles.checkmark}>✓</Text>}
                      </View>
                      <Text style={styles.addonName}>{addon.name}</Text>
                    </View>

                    <Text style={styles.addonPrice}>
                      + R$ {addon.price.toFixed(2).replace('.', ',')}
                    </Text>
                  </Pressable>
                )
              })}
            </>
          )}
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <View style={styles.quantityBox}>
          <Pressable
            style={styles.qtyButton}
            onPress={() => setQuantity((prev) => (prev > 1 ? prev - 1 : 1))}
          >
            <Text style={styles.qtyButtonText}>-</Text>
          </Pressable>

          <Text style={styles.qtyValue}>{quantity}</Text>

          <Pressable
            style={styles.qtyButton}
            onPress={() => setQuantity((prev) => prev + 1)}
          >
            <Text style={styles.qtyButtonText}>+</Text>
          </Pressable>
        </View>

        <Pressable style={styles.addOrderBtn} onPress={handleAddToOrder}>
          <Text style={styles.addOrderText}>
            Adicionar • R$ {finalPrice.toFixed(2).replace('.', ',')}
          </Text>
        </Pressable>
      </View>
    </SafeAreaView>
  )
}