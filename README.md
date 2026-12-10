# NoxyEats 🍔🍕🍣

Aplicativo mobile de delivery de comida desenvolvido em **React Native** com **Expo**, focado em uma experiência rápida, intuitiva e com identidade visual própria.

---

## 📱 Funcionalidades

* **Autenticação (`login` e `register`):** Telas de login, cadastro de usuário e acesso rápido para explorar o cardápio.
* **Tela Inicial (`home`):** Exibição do endereço de entrega, barra de busca integrada, banner promocional, acesso rápido por categorias e vitrine horizontal de itens mais vendidos.
* **Cardápio Completo (`products`):** Catálogo em grade com busca em tempo real e filtro dinâmico por categorias (*Todos*, *Burgers*, *Pizzas* e *Sushi*).
* **Detalhes do Produto (`details`):** Visualização completa do prato com avaliação, descrição, seleção de adicionais extras, controle de quantidade e cálculo automático do valor total do pedido.

---

## 🛠️ Tecnologias Utilizadas

* **React Native** & **Expo**
* **React Navigation** (`@react-navigation/native` e `@react-navigation/native-stack`)
* **React Native Safe Area Context**

---

## 📂 Estrutura de Pastas

```text
src/
├── assets/        # Imagens e ilustrações do mascote Noxy
├── components/    # Componentes reutilizáveis (ButtonPrimary, ButtonOutline, CardProduct)
├── data/          # Base de dados mockada de categorias e produtos
├── routes/        # Configuração de navegação em pilha (Stack Navigator)
├── screens/       # Telas do aplicativo (Login, Register, Home, Catalog, ProductDetails)
└── themes/        # Paleta de cores padronizada do projeto
