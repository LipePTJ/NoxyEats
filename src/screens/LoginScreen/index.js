import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
  Image,
} from 'react-native';
import { colors } from '../../themes/colors';
import { ButtonPrimary } from '../../components/ButtonPrimary';
import { ButtonOutline } from '../../components/ButtonOutline';
import { styles } from './style';

export const LoginScreen = ({ navigation }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.content}
      >
        <View style={styles.header}>
          <Image
            source={require('../../assets/noxy-logo.png')}
            style={styles.mascotLogo}
          />

          <Text style={styles.logoText}>
            NO<Text style={{ color: colors.primary }}>XY</Text>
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
            placeholderTextColor={colors.textSecondary}
            keyboardType="email-address"
            autoCapitalize="none"
            value={email}
            onChangeText={setEmail}
          />

          <Text style={styles.label}>Senha</Text>
          <TextInput
            style={styles.input}
            placeholder="••••••••"
            placeholderTextColor={colors.textSecondary}
            secureTextEntry
            value={password}
            onChangeText={setPassword}
          />

          <TouchableOpacity style={styles.forgotPassword}>
            <Text style={styles.forgotPasswordText}>Esqueci minha senha</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.actions}>
          <ButtonPrimary
            title="Entrar"
            onPress={() => navigation.replace('MainTabs')}
          />

          <ButtonOutline
            title="Criar conta"
            onPress={() => navigation.navigate('Register')}
          />

          <TouchableOpacity
            style={styles.ghostButton}
            onPress={() => navigation.replace('MainTabs')}
          >
            <Text style={styles.ghostButtonText}>Explorar Menu</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};