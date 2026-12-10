import { useState } from "react"
import {
  View,
  Text,
  TextInput,
  Pressable,
  KeyboardAvoidingView,
  Platform,
  Image,
} from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"
import { colors } from "../../themes/colors"
import { ButtonPrimary } from "../../components/ButtonPrimary"
import { ButtonOutline } from "../../components/ButtonOutline"
import logo from "../../assets/noxy-logo.png"
import { styles } from "./style"

export const LoginScreen = ({ navigation }) => {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={styles.content}
      >
        <View style={styles.header}>
          <Image source={logo} style={styles.mascotLogo} />

          <Text style={styles.logoText}>
            NO<Text style={{ color: colors.colorOrange }}>XY</Text>
          </Text>
          <Text style={styles.welcomeTitle}>Bem-vindo!</Text>
          <Text style={styles.welcomeSubtitle}>
            Peça sua comida favorita com rapidez e praticidade.
          </Text>
        </View>

        <View style={styles.form}>
          <Text style={styles.label}>E-mail</Text>
          <TextInput
            style={styles.input}
            placeholder="seuemail@exemplo.com"
            placeholderTextColor={colors.colorGray}
            keyboardType="email-address"
            autoCapitalize="none"
            value={email}
            onChangeText={setEmail}
          />

          <Text style={styles.label}>Senha</Text>
          <TextInput
            style={styles.input}
            placeholder="••••••••"
            placeholderTextColor={colors.colorGray}
            secureTextEntry
            value={password}
            onChangeText={setPassword}
          />

          <Pressable style={styles.forgotPassword}>
            <Text style={styles.forgotPasswordText}>Esqueci minha senha</Text>
          </Pressable>
        </View>

        <View style={styles.actions}>
          <ButtonPrimary
            title="Entrar"
            onPress={() => navigation.replace("home")}
          />

          <ButtonOutline
            title="Criar conta"
            onPress={() => navigation.navigate("register")}
          />

          <Pressable
            style={styles.ghostButton}
            onPress={() => navigation.replace("home")}
          >
            <Text style={styles.ghostButtonText}>Explorar Menu</Text>
          </Pressable>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  )
}