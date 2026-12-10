import { View, Text, Image, Pressable } from "react-native"
import { styles } from "./style"

export const CardProduct = ({ product, onPress, onAddPress, style }) => {
    return(
        <Pressable style={[styles.card, style]} onPress={onPress}>
            <View style={styles.imageContainer}>
                <Image source={{ uri: product.image }} style={styles.image} />
            </View>

            <Text style={styles.name} numberOfLines={1}>
                {product.name}
            </Text>

            <View style={styles.footer}>
                <Text style={styles.price}>
                    R$ {product.price.toFixed(2).replace('.', ',')}
                </Text>

                <Pressable style={styles.addButton} onPress={onAddPress}>
                    <Text style={styles.addButtonText}>+</Text>
                </Pressable>
            </View>
        </Pressable>
    )
}