import React, { useState, useEffect, useRef, useCallback } from "react";
import {
  Home as HomeIcon,
  ChefHat,
  Heart,
  ShoppingCart,
  User,
  Menu,
  X,
  Search,
  SendHorizontal,
  Clock,
  Signal,
  Check,
  Plus,
  Trash2,
  ArrowLeft,
  Sparkles,
  Users as UsersIcon,
} from "lucide-react";

/* ============================================================
   DESIGN TOKENS
   ============================================================ */
const C = {
  cream: "#FAF6EC",
  creamDark: "#F1E6D2",
  card: "#FFFFFF",
  terracotta: "#E07A47",
  terracottaDark: "#C4602F",
  terracottaLight: "#FBE4D2",
  green: "#8FA876",
  greenDark: "#66815A",
  greenLight: "#E7EEDF",
  ink: "#2B2118",
  inkSoft: "#7C6B5C",
  line: "#E9DECB",
  gold: "#D4A94A",
};

const fontStyles = `
@import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,500;9..144,600;9..144,700&family=Manrope:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600&display=swap');

.font-display { font-family: 'Fraunces', serif; }
.font-body { font-family: 'Manrope', sans-serif; }
.font-mono { font-family: 'JetBrains Mono', monospace; }

@keyframes riseIn {
  from { opacity: 0; transform: translateY(14px); }
  to { opacity: 1; transform: translateY(0); }
}
@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}
@keyframes popIn {
  from { opacity: 0; transform: scale(0.94) translateY(6px); }
  to { opacity: 1; transform: scale(1) translateY(0); }
}
.anim-rise { animation: riseIn 0.6s cubic-bezier(.22,1,.36,1) both; }
.anim-fade { animation: fadeIn 0.4s ease both; }
.anim-pop { animation: popIn 0.35s cubic-bezier(.22,1,.36,1) both; }

.ticket {
  background: #FFFDF8;
  border: 1.5px dashed ${C.line};
  position: relative;
}
.ticket::before, .ticket::after {
  content: "";
  position: absolute;
  width: 14px; height: 14px;
  background: ${C.cream};
  border-radius: 50%;
  top: -7px;
}
.ticket::before { left: -7px; }
.ticket::after { right: -7px; }

.scrollbar-thin::-webkit-scrollbar { width: 6px; height: 6px; }
.scrollbar-thin::-webkit-scrollbar-thumb { background: ${C.line}; border-radius: 999px; }
.scrollbar-thin::-webkit-scrollbar-track { background: transparent; }

.chip-hover:hover { transform: translateY(-2px) rotate(-0.5deg); }

.typing-dot { animation: typingBounce 1.2s infinite ease-in-out; }
.typing-dot:nth-child(2) { animation-delay: 0.15s; }
.typing-dot:nth-child(3) { animation-delay: 0.3s; }
@keyframes typingBounce {
  0%, 60%, 100% { transform: translateY(0); opacity: 0.5; }
  30% { transform: translateY(-4px); opacity: 1; }
}
`;

/* ============================================================
   DATA
   ============================================================ */
const CATEGORIES = [
  { key: "massas", label: "Massas", emoji: "🍝" },
  { key: "sobremesas", label: "Sobremesas", emoji: "🍰" },
  { key: "carnes", label: "Carnes", emoji: "🍗" },
  { key: "saudaveis", label: "Saudáveis", emoji: "🥗" },
  { key: "lanches", label: "Lanches", emoji: "🥪" },
  { key: "cafedamanha", label: "Café da manhã", emoji: "🍳" },
  { key: "almoco", label: "Almoço", emoji: "🍲" },
  { key: "bebidas", label: "Bebidas", emoji: "🥤" },
  { key: "rapidas", label: "Receitas rápidas", emoji: "⚡" },
];

const RECIPES = [
  {
    id: "macarrao-cremoso",
    emoji: "🍝",
    name: "Macarrão cremoso",
    description: "Uma receita rápida e fácil para o almoço.",
    category: "massas",
    time: 25,
    difficulty: "Fácil",
    servings: 4,
    suggested: true,
    ingredients: [
      { name: "Macarrão", amount: "300", unit: "g" },
      { name: "Creme de leite", amount: "1", unit: "cup" },
      { name: "Alho", amount: "2", unit: "dentes" },
      { name: "Queijo parmesão", amount: "50", unit: "g" },
      { name: "Manteiga", amount: "1", unit: "tbsp" },
    ],
    steps: [
      { title: "Cozinhe o macarrão", content: "Cozinhe o macarrão em água salgada até ficar al dente." },
      { title: "Doure o alho", content: "Na manteiga, doure o alho picado até soltar aroma." },
      { title: "Monte o creme", content: "Adicione o creme de leite e deixe engrossar em fogo baixo." },
      { title: "Finalize", content: "Misture o macarrão, junte o parmesão e sirva quente." },
    ],
    tips: "Reserve um pouco da água do cozimento — ela ajuda a deixar o creme ainda mais liso.",
  },
  {
    id: "bolo-chocolate",
    emoji: "🍫",
    name: "Bolo de chocolate",
    description: "Clássico, simples e perfeito para o café da tarde.",
    category: "sobremesas",
    time: 45,
    difficulty: "Médio",
    servings: 8,
    suggested: true,
    ingredients: [
      { name: "Farinha de trigo", amount: "2", unit: "cup" },
      { name: "Açúcar", amount: "1.5", unit: "cup" },
      { name: "Chocolate em pó", amount: "0.75", unit: "cup" },
      { name: "Ovo", amount: "3", unit: "unidades grandes" },
      { name: "Leite", amount: "1", unit: "cup" },
      { name: "Fermento em pó", amount: "1", unit: "tbsp" },
    ],
    steps: [
      { title: "Misture os secos", content: "Peneire farinha, açúcar, chocolate em pó e fermento numa tigela." },
      { title: "Adicione os úmidos", content: "Junte os ovos e o leite, misturando até obter uma massa lisa." },
      { title: "Asse", content: "Despeje numa forma untada e asse a 180°C por cerca de 35 minutos." },
      { title: "Espere esfriar", content: "Deixe esfriar antes de desenformar e, se quiser, cubra com cobertura." },
    ],
    tips: "Faça o teste do palito: se sair limpo, o bolo está pronto.",
  },
  {
    id: "panqueca-banana",
    emoji: "🥞",
    name: "Panqueca de banana",
    description: "Uma opção prática para o café da manhã.",
    category: "cafedamanha",
    time: 15,
    difficulty: "Fácil",
    servings: 2,
    suggested: true,
    ingredients: [
      { name: "Banana", amount: "2", unit: "unidades maduras" },
      { name: "Ovo", amount: "2", unit: "unidades" },
      { name: "Farinha de aveia", amount: "0.5", unit: "cup" },
      { name: "Canela", amount: "1", unit: "pinch" },
    ],
    steps: [
      { title: "Amasse a banana", content: "Amasse bem as bananas com um garfo até virar um purê." },
      { title: "Misture", content: "Adicione os ovos, a aveia e a canela, misturando bem." },
      { title: "Frite", content: "Frite pequenas porções numa frigideira antiaderente até dourar dos dois lados." },
    ],
    tips: "Sirva com mel ou frutas picadas por cima.",
  },
  {
    id: "frango-cremoso",
    emoji: "🍗",
    name: "Frango cremoso",
    description: "Uma receita saborosa para o almoço.",
    category: "carnes",
    time: 35,
    difficulty: "Fácil",
    servings: 4,
    suggested: true,
    ingredients: [
      { name: "Peito de frango", amount: "500", unit: "g" },
      { name: "Cebola", amount: "1", unit: "unidade" },
      { name: "Tomate", amount: "1", unit: "unidade" },
      { name: "Creme de leite", amount: "1", unit: "cup" },
      { name: "Queijo", amount: "100", unit: "g" },
    ],
    steps: [
      { title: "Prepare o frango", content: "Corte o frango em pequenos pedaços e tempere a gosto." },
      { title: "Refogue", content: "Refogue a cebola até ficar transparente e adicione o frango." },
      { title: "Acrescente os ingredientes", content: "Junte o tomate picado e deixe cozinhar por alguns minutos." },
      { title: "Finalize", content: "Acrescente o creme de leite e o queijo, mexendo até derreter." },
    ],
    tips: "Sirva com arroz branco para aproveitar bem o molho cremoso.",
  },
  {
    id: "salada-grao-de-bico",
    emoji: "🥗",
    name: "Salada de grão-de-bico",
    description: "Leve, nutritiva e cheia de cor para o dia a dia.",
    category: "saudaveis",
    time: 20,
    difficulty: "Fácil",
    servings: 3,
    ingredients: [
      { name: "Grão-de-bico cozido", amount: "2", unit: "cup" },
      { name: "Pepino", amount: "1", unit: "unidade" },
      { name: "Tomate", amount: "1", unit: "unidade" },
      { name: "Limão", amount: "1", unit: "unidade" },
      { name: "Azeite", amount: "2", unit: "tbsp" },
    ],
    steps: [
      { title: "Corte os vegetais", content: "Corte o pepino e o tomate em cubos pequenos." },
      { title: "Misture", content: "Junte com o grão-de-bico numa tigela grande." },
      { title: "Tempere", content: "Regue com azeite, suco de limão, sal e pimenta a gosto." },
    ],
    tips: "Deixe descansar 10 minutos na geladeira antes de servir — os sabores se misturam melhor.",
  },
  {
    id: "sanduiche-natural-frango",
    emoji: "🥪",
    name: "Sanduíche natural de frango",
    description: "Prático para o lanche e ótimo para levar de casa.",
    category: "lanches",
    time: 15,
    difficulty: "Fácil",
    servings: 2,
    ingredients: [
      { name: "Peito de frango", amount: "200", unit: "g" },
      { name: "Pão de forma", amount: "4", unit: "fatias" },
      { name: "Alface", amount: "4", unit: "folhas" },
      { name: "Maionese", amount: "2", unit: "tbsp" },
    ],
    steps: [
      { title: "Cozinhe e desfie o frango", content: "Cozinhe o peito de frango e desfie com um garfo." },
      { title: "Tempere", content: "Misture o frango desfiado com a maionese." },
      { title: "Monte", content: "Monte o sanduíche com o pão, alface e o recheio." },
    ],
    tips: "Troque a maionese por iogurte natural para uma versão mais leve.",
  },
  {
    id: "omelete-queijo",
    emoji: "🍳",
    name: "Omelete de queijo",
    description: "Rápido, simples e cheio de proteína para começar o dia.",
    category: "cafedamanha",
    time: 10,
    difficulty: "Fácil",
    servings: 1,
    ingredients: [
      { name: "Ovo", amount: "3", unit: "unidades" },
      { name: "Queijo", amount: "50", unit: "g" },
      { name: "Sal", amount: "1", unit: "pinch" },
    ],
    steps: [
      { title: "Bata os ovos", content: "Bata os ovos com uma pitada de sal." },
      { title: "Frite", content: "Despeje numa frigideira quente com um fio de óleo." },
      { title: "Recheie e dobre", content: "Adicione o queijo, dobre ao meio e sirva assim que derreter." },
    ],
    tips: "Fogo baixo é o segredo para uma omelete macia por dentro.",
  },
  {
    id: "suco-verde-detox",
    emoji: "🥤",
    name: "Suco verde detox",
    description: "Refrescante e cheio de nutrientes para qualquer hora do dia.",
    category: "bebidas",
    time: 10,
    difficulty: "Fácil",
    servings: 2,
    ingredients: [
      { name: "Couve", amount: "2", unit: "folhas" },
      { name: "Maçã", amount: "1", unit: "unidade" },
      { name: "Limão", amount: "0.5", unit: "unidade" },
      { name: "Água", amount: "2", unit: "cup" },
    ],
    steps: [
      { title: "Bata tudo", content: "Bata todos os ingredientes no liquidificador." },
      { title: "Coe (opcional)", content: "Coe se preferir uma textura mais fina." },
      { title: "Sirva", content: "Sirva gelado, de preferência na hora." },
    ],
    tips: "Congele a maçã picada antes para um suco naturalmente mais gelado.",
  },
  {
    id: "arroz-forno-legumes",
    emoji: "🍚",
    name: "Arroz de forno com legumes",
    description: "Um prato completo que aproveita bem o que tiver na geladeira.",
    category: "almoco",
    time: 40,
    difficulty: "Médio",
    servings: 4,
    ingredients: [
      { name: "Arroz cozido", amount: "3", unit: "cup" },
      { name: "Cenoura", amount: "1", unit: "unidade" },
      { name: "Milho", amount: "0.5", unit: "cup" },
      { name: "Queijo", amount: "100", unit: "g" },
      { name: "Creme de leite", amount: "1", unit: "cup" },
    ],
    steps: [
      { title: "Misture a base", content: "Misture o arroz cozido com a cenoura ralada, o milho e o creme de leite." },
      { title: "Monte", content: "Coloque numa travessa untada e cubra com queijo ralado." },
      { title: "Asse", content: "Leve ao forno a 200°C até gratinar, cerca de 20 minutos." },
    ],
    tips: "Ótima receita para aproveitar arroz que sobrou do dia anterior.",
  },
  {
    id: "torrada-abacate",
    emoji: "🥑",
    name: "Torrada com abacate",
    description: "Lanche rápido, saudável e pronto em minutos.",
    category: "lanches",
    time: 10,
    difficulty: "Fácil",
    servings: 1,
    ingredients: [
      { name: "Pão", amount: "2", unit: "fatias" },
      { name: "Abacate", amount: "0.5", unit: "unidade" },
      { name: "Limão", amount: "1", unit: "pinch" },
      { name: "Sal", amount: "1", unit: "pinch" },
    ],
    steps: [
      { title: "Toste o pão", content: "Toste as fatias de pão até ficarem crocantes." },
      { title: "Amasse o abacate", content: "Amasse o abacate com limão e sal." },
      { title: "Monte", content: "Espalhe sobre a torrada e sirva na hora." },
    ],
    tips: "Uma pitada de pimenta-do-reino dá um toque especial.",
  },
  {
    id: "camarao-alho-oleo",
    emoji: "🍤",
    name: "Camarão ao alho e óleo",
    description: "Rápido, saboroso e pronto em poucos minutos.",
    category: "carnes",
    time: 15,
    difficulty: "Fácil",
    servings: 2,
    ingredients: [
      { name: "Camarão", amount: "400", unit: "g" },
      { name: "Alho", amount: "4", unit: "dentes" },
      { name: "Azeite", amount: "3", unit: "tbsp" },
      { name: "Limão", amount: "0.5", unit: "unidade" },
      { name: "Salsa", amount: "1", unit: "tbsp" },
    ],
    steps: [
      { title: "Tempere", content: "Tempere o camarão com sal e limão." },
      { title: "Doure o alho", content: "Doure o alho fatiado no azeite em fogo médio." },
      { title: "Finalize", content: "Adicione o camarão e salteie até rosar, salpique salsa." },
    ],
    tips: "Não deixe o camarão passar do ponto — ele fica borrachudo rapidinho.",
  },
  {
    id: "batata-doce-assada",
    emoji: "🍠",
    name: "Batata doce assada com ervas",
    description: "Acompanhamento simples, nutritivo e fácil de assar.",
    category: "saudaveis",
    time: 40,
    difficulty: "Fácil",
    servings: 3,
    ingredients: [
      { name: "Batata doce", amount: "3", unit: "unidades" },
      { name: "Azeite", amount: "2", unit: "tbsp" },
      { name: "Alecrim", amount: "1", unit: "tsp" },
      { name: "Sal", amount: "1", unit: "pinch" },
    ],
    steps: [
      { title: "Corte", content: "Corte a batata doce em cubos ou rodelas." },
      { title: "Tempere", content: "Misture com azeite, alecrim e sal." },
      { title: "Asse", content: "Asse a 200°C por cerca de 30 minutos até dourar." },
    ],
    tips: "Vire as batatas na metade do tempo para assar por igual.",
  },
  {
    id: "quinoa-com-legumes",
    emoji: "🥣",
    name: "Quinoa com legumes salteados",
    description: "Prato leve, colorido e cheio de textura.",
    category: "saudaveis",
    time: 25,
    difficulty: "Fácil",
    servings: 3,
    ingredients: [
      { name: "Quinoa", amount: "1", unit: "cup" },
      { name: "Abobrinha", amount: "1", unit: "unidade" },
      { name: "Cenoura", amount: "1", unit: "unidade" },
      { name: "Azeite", amount: "1", unit: "tbsp" },
      { name: "Limão", amount: "0.5", unit: "unidade" },
    ],
    steps: [
      { title: "Cozinhe a quinoa", content: "Cozinhe a quinoa em água até soltar os grãos." },
      { title: "Salteie os legumes", content: "Salteie abobrinha e cenoura picadas no azeite." },
      { title: "Misture", content: "Junte tudo, finalize com limão e sal a gosto." },
    ],
    tips: "Lave bem a quinoa antes de cozinhar para tirar o amargor natural.",
  },
  {
    id: "sopa-de-legumes",
    emoji: "🍲",
    name: "Sopa de legumes reconfortante",
    description: "Perfeita para dias frios, leve e fácil de adaptar.",
    category: "almoco",
    time: 35,
    difficulty: "Fácil",
    servings: 4,
    ingredients: [
      { name: "Batata", amount: "2", unit: "unidades" },
      { name: "Cenoura", amount: "1", unit: "unidade" },
      { name: "Abóbora", amount: "200", unit: "g" },
      { name: "Cebola", amount: "1", unit: "unidade" },
      { name: "Água", amount: "1", unit: "l" },
    ],
    steps: [
      { title: "Refogue", content: "Refogue a cebola até dourar levemente." },
      { title: "Cozinhe", content: "Adicione os demais legumes picados e a água." },
      { title: "Finalize", content: "Cozinhe até amaciar e, se quiser, bata no liquidificador." },
    ],
    tips: "Congela muito bem — faça uma porção extra para a semana.",
  },
  {
    id: "carne-de-porco-assada",
    emoji: "🍖",
    name: "Lombo de porco assado",
    description: "Prato completo para almoços especiais em família.",
    category: "carnes",
    time: 60,
    difficulty: "Médio",
    servings: 5,
    ingredients: [
      { name: "Lombo de porco", amount: "800", unit: "g" },
      { name: "Alho", amount: "3", unit: "dentes" },
      { name: "Mostarda", amount: "1", unit: "tbsp" },
      { name: "Azeite", amount: "2", unit: "tbsp" },
      { name: "Alecrim", amount: "1", unit: "tsp" },
    ],
    steps: [
      { title: "Tempere", content: "Tempere a carne com alho, mostarda e alecrim." },
      { title: "Sele", content: "Sele todos os lados numa frigideira quente." },
      { title: "Asse", content: "Asse coberto a 180°C por cerca de 40 minutos." },
    ],
    tips: "Deixe a carne descansar 10 minutos antes de fatiar.",
  },
  {
    id: "risoto-de-cogumelos",
    emoji: "🍄",
    name: "Risoto de cogumelos",
    description: "Cremoso, elegante e surpreendentemente simples de fazer.",
    category: "massas",
    time: 35,
    difficulty: "Médio",
    servings: 3,
    ingredients: [
      { name: "Arroz arbóreo", amount: "1.5", unit: "cup" },
      { name: "Cogumelo", amount: "200", unit: "g" },
      { name: "Cebola", amount: "0.5", unit: "unidade" },
      { name: "Parmesão", amount: "50", unit: "g" },
      { name: "Manteiga", amount: "1", unit: "tbsp" },
    ],
    steps: [
      { title: "Refogue", content: "Refogue a cebola e os cogumelos na manteiga." },
      { title: "Cozinhe o arroz", content: "Adicione o arroz e vá acrescentando caldo aos poucos." },
      { title: "Finalize", content: "Quando cremoso, misture o parmesão e sirva." },
    ],
    tips: "Mexa sempre em fogo baixo — é o segredo da cremosidade do risoto.",
  },
  {
    id: "mousse-de-maracuja",
    emoji: "🍮",
    name: "Mousse de maracujá",
    description: "Sobremesa refrescante, rápida e com poucos ingredientes.",
    category: "sobremesas",
    time: 15,
    difficulty: "Fácil",
    servings: 4,
    ingredients: [
      { name: "Polpa de maracujá", amount: "1", unit: "cup" },
      { name: "Leite condensado", amount: "1", unit: "lata" },
      { name: "Creme de leite", amount: "1", unit: "cup" },
    ],
    steps: [
      { title: "Bata tudo", content: "Bata todos os ingredientes no liquidificador." },
      { title: "Refrigere", content: "Leve à geladeira por pelo menos 2 horas." },
      { title: "Sirva", content: "Sirva bem gelado, puro ou com calda." },
    ],
    tips: "Coe a polpa antes de bater se preferir uma textura mais lisa.",
  },
  {
    id: "vitamina-de-abacate",
    emoji: "🥑",
    name: "Vitamina de abacate",
    description: "Cremosa, nutritiva e ótima para o café da manhã.",
    category: "bebidas",
    time: 5,
    difficulty: "Fácil",
    servings: 2,
    ingredients: [
      { name: "Abacate", amount: "0.5", unit: "unidade" },
      { name: "Leite", amount: "1", unit: "cup" },
      { name: "Açúcar", amount: "1", unit: "tbsp" },
      { name: "Gelo", amount: "3", unit: "pedras" },
    ],
    steps: [
      { title: "Bata tudo", content: "Bata todos os ingredientes no liquidificador até ficar cremoso." },
      { title: "Ajuste", content: "Ajuste o açúcar conforme o gosto." },
      { title: "Sirva", content: "Sirva imediatamente, bem gelado." },
    ],
    tips: "Use abacate maduro para uma vitamina mais doce e cremosa.",
  },
];

const HOME_SUGGESTED = RECIPES.filter((r) => r.suggested);

const DIFFICULTY_DOT = {
  "Fácil": "🟢",
  "Médio": "🟡",
  "Difícil": "🔴",
};

const INGREDIENT_DICTIONARY = [
  "arroz", "frango", "peito de frango", "coxa de frango", "carne moída", "carne bovina", "carne de porco",
  "costela", "picanha", "alcatra", "patinho", "acém", "tomate", "cebola", "cebola roxa",
  "queijo", "mussarela", "parmesão", "queijo coalho", "queijo minas", "requeijão", "ricota",
  "ovo", "farinha de trigo", "farinha de aveia", "farinha de mandioca", "farinha de milho", "farinha",
  "leite", "leite condensado", "banana", "batata", "batata doce", "batata inglesa", "mandioca", "aipim",
  "inhame", "alho", "azeite", "óleo", "sal", "pimenta", "pimenta do reino", "macarrão", "espaguete",
  "molho de tomate", "extrato de tomate", "cenoura", "brócolis", "couve-flor", "espinafre", "rúcula",
  "alface", "repolho", "pepino", "chuchu", "abóbora", "limão", "laranja", "açúcar", "açúcar mascavo",
  "manteiga", "margarina", "creme de leite", "leite de coco", "fermento", "chocolate", "chocolate em pó",
  "cacau", "aveia", "granola", "iogurte", "mel", "canela", "baunilha", "noz-moscada", "presunto",
  "mortadela", "salame", "pão", "pão de forma", "pão francês", "abacate", "feijão", "feijão preto",
  "grão-de-bico", "lentilha", "milho", "ervilha", "abobrinha", "berinjela", "pimentão", "cogumelo",
  "champignon", "camarão", "lula", "polvo", "peixe", "tilápia", "atum", "sardinha", "salmão", "bacalhau",
  "bacon", "linguiça", "salsicha", "vinagre", "mostarda", "maionese", "ketchup", "shoyu", "molho inglês",
  "coentro", "salsa", "cebolinha", "orégano", "manjericão", "alecrim", "tomilho", "gengibre", "curry",
  "cominho", "páprica", "couve", "maçã", "pera", "morango", "manga", "abacaxi", "uva", "melancia",
  "mamão", "água", "amendoim", "castanha", "castanha de caju", "nozes", "quinoa", "tapioca", "polvilho",
  "creme de leite fresco", "chantilly", "gelatina", "fubá", "coco ralado", "azeitona", "alcaparra",
  "vagem", "beterraba", "rabanete", "aspargo", "erva-doce", "hortelã", "manjerona", "cravo",
];

function normalize(str) {
  return (str || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function extractIngredients(text) {
  const norm = normalize(text);
  const dictHits = INGREDIENT_DICTIONARY.filter((item) => norm.includes(normalize(item)));
  const freeform = extractFreeformIngredients(text);
  return Array.from(new Set([...dictHits, ...freeform]));
}

const FREEFORM_STOPWORDS = new Set([
  "em", "casa", "aqui", "na", "no", "geladeira", "armario", "armário", "pouco", "poucos", "um",
  "uma", "uns", "umas", "algumas", "alguns", "de", "do", "da", "dos", "das", "os", "as", "o", "a",
  "so", "so tenho", "apenas", "tambem", "ai", "ainda", "ja", "hoje", "restante", "resto", "sobrou",
  "pra", "para", "fazer", "cozinhar", "cozinha", "isso", "esses", "essas", "tudo", "mais", "nada",
  "que", "nao", "sei", "outros", "outras", "coisas",
]);

function extractFreeformIngredients(text) {
  const norm = normalize(text);
  const triggerMatch = norm.match(
    /(?:tenho|possuo|so tenho|apenas tenho|ficou|sobrou|tem|ha)\s+(.+)/
  );
  let listPart = triggerMatch ? triggerMatch[1] : norm;
  listPart = listPart.split(/[.!?]/)[0];

  const rawItems = listPart
    .split(/,| e | com | mais | tambem | \+ /)
    .map((s) => s.trim())
    .filter(Boolean);

  return rawItems
    .map((item) =>
      item
        .replace(/^(um|uma|uns|umas|alguns|algumas|pouco de|pouco|um pouco de)\s+/, "")
        .replace(/[^a-z0-9\sçãõáéíóúâêôü-]/gi, "")
        .trim()
    )
    .filter((item) => item.length > 2 && item.length < 30 && !FREEFORM_STOPWORDS.has(item));
}

function computeMatch(recipeIngredients, userIngredientTokens) {
  if (!userIngredientTokens || userIngredientTokens.length === 0) return null;
  const have = [];
  const missing = [];
  recipeIngredients.forEach((ing) => {
    const n = normalize(ing.name);
    const found = userIngredientTokens.some((tok) => n.includes(tok) || tok.includes(n));
    if (found) have.push(ing);
    else missing.push(ing);
  });
  const total = have.length + missing.length;
  const pct = total === 0 ? 0 : Math.round((have.length / total) * 100);
  let medal = "🥉";
  if (pct === 100) medal = "🥇";
  else if (pct >= 75) medal = "🥈";
  return { have, missing, pct, medal };
}

/* ============================================================
   AI CALL
   ============================================================ */
const SYSTEM_PROMPT_BASE = `Você é "Chef IA", o assistente virtual do site "O Que Eu Tenho?". Você é especializado EXCLUSIVAMENTE em culinária, alimentos, ingredientes, receitas, técnicas de preparo e nutrição básica de receitas.

REGRAS OBRIGATÓRIAS:
1. Se a mensagem do usuário não tiver relação alguma com culinária ou alimentação, responda com "off_topic": true e um "reply" curto (1 frase) explicando que você só ajuda com culinária, e "recipes": [].
2. Se o usuário mencionar QUALQUER ingrediente que possui — mesmo um único ingrediente específico, incomum, regional ou que você não reconheça de imediato (ex: "tenho batata doce", "só tenho camarão", "tenho jiló", "tenho quinoa") — você DEVE sugerir EXATAMENTE 3 receitas reais, coerentes e variadas entre si (tipos de prato diferentes: técnicas, categorias ou estilos diferentes) que tenham esse ingrediente como protagonista. Use seu conhecimento geral de culinária brasileira e internacional para criar receitas plausíveis mesmo com ingredientes menos comuns — nunca diga que não conhece o ingrediente ou que não é possível sugerir algo. Nunca peça mais informações antes de responder: sempre proponha algo, completando com itens básicos comuns (sal, óleo, cebola, alho, ovo, farinha etc.) se precisar.
3. Evite sempre repetir os mesmos pratos genéricos (ex. sempre "arroz com frango"). Seja criativo: varie entre saladas, sopas, assados, refogados, doces, lanches, conforme fizer sentido com o ingrediente.
4. Se o usuário apenas conversar (cumprimento, dúvida geral) sem citar ingredientes, responda em "reply" (1-2 frases) e deixe "recipes": [].
4. "difficulty" deve ser exatamente uma destas strings: "Fácil", "Médio" ou "Difícil".
5. "category" deve ser uma destas: massas, sobremesas, carnes, saudaveis, lanches, cafedamanha, almoco, bebidas.
6. Cada receita deve ter NO MÁXIMO 3 "steps", cada "title" com no máximo 3 palavras e "content" com no máximo 10 palavras.
7. "ingredients" deve ter NO MÁXIMO 5 itens, cada um com name, amount e unit bem curtos.
8. "description" deve ter no máximo 10 palavras. NÃO inclua "tips". "reply" deve ter no máximo 20 palavras.
9. SEJA ECONÔMICO COM O TEXTO — a resposta inteira precisa ser curta o suficiente para caber em uma única mensagem, sem cortar o JSON pela metade. Isso é mais importante do que ser detalhado.
10. Responda SOMENTE com um JSON válido, compacto (sem quebras de linha ou espaços desnecessários), sem markdown, sem texto fora do JSON, sem crases. Use exatamente este formato:

{"off_topic": false, "reply": "texto curto e simpático aqui", "recipes": [{"name": "Nome da receita", "emoji": "🍗", "description": "descrição curta", "time_minutes": 30, "difficulty": "Fácil", "servings": 4, "category": "almoco", "ingredients": [{"name": "Arroz", "amount": "2", "unit": "xícaras"}], "steps": [{"title": "Prepare", "content": "instrução curta"}]}]}`;

function buildSystemPrompt(avoidNames) {
  if (!avoidNames || avoidNames.length === 0) return SYSTEM_PROMPT_BASE;
  return `${SYSTEM_PROMPT_BASE}

IMPORTANTE — VARIEDADE: nesta conversa você já sugeriu estas receitas: ${avoidNames.join(", ")}. NÃO repita nenhuma delas — traga sempre pratos diferentes.`;
}

async function callChefAI(history, avoidNames) {
  const messages = history.map((m) => ({
    role: m.role,
    content: m.role === "user" ? m.text : m.rawReply || m.text,
  }));

  const response = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      model: "claude-sonnet-4-6",
      max_tokens: 1000,
      system: buildSystemPrompt(avoidNames),
      messages,
    }),
  });

  if (!response.ok) {
    const errText = await response.text().catch(() => "");
    throw new Error(`Falha na resposta da API (${response.status}): ${errText}`);
  }
  const data = await response.json();
  const textBlock = (data.content || []).find((b) => b.type === "text");
  const raw = textBlock ? textBlock.text : "";
  let cleaned = raw.replace(/```json/g, "").replace(/```/g, "").trim();

  // Extrai apenas o bloco { ... } caso venha algum texto extra antes/depois
  const firstBrace = cleaned.indexOf("{");
  const lastBrace = cleaned.lastIndexOf("}");
  if (firstBrace !== -1 && lastBrace !== -1 && lastBrace > firstBrace) {
    cleaned = cleaned.slice(firstBrace, lastBrace + 1);
  }

  try {
    const parsed = JSON.parse(cleaned);
    return { parsed, raw };
  } catch (parseErr) {
    console.error("Falha ao interpretar JSON da IA:", parseErr, "\nTexto recebido:", raw);
    // Resposta pode ter sido cortada (JSON incompleto). Tenta recuperar tentando
    // fechar arrays/objetos em aberto antes de desistir.
    let repaired = cleaned;
    const openBraces = (repaired.match(/\{/g) || []).length;
    const closeBraces = (repaired.match(/\}/g) || []).length;
    const openBrackets = (repaired.match(/\[/g) || []).length;
    const closeBrackets = (repaired.match(/\]/g) || []).length;
    // remove uma possível vírgula ou aspas soltas no final antes de fechar
    repaired = repaired.replace(/,\s*$/, "").replace(/"\s*$/, '"');
    for (let i = 0; i < openBrackets - closeBrackets; i++) repaired += "]";
    for (let i = 0; i < openBraces - closeBraces; i++) repaired += "}";
    try {
      const parsed = JSON.parse(repaired);
      return { parsed, raw };
    } catch (secondErr) {
      // Última tentativa falhou: devolve o texto puro como resposta, sem receitas,
      // em vez de travar a conversa com um erro genérico.
      return {
        parsed: { off_topic: false, reply: raw.slice(0, 400) || "Não consegui montar a resposta agora, pode tentar de novo?", recipes: [] },
        raw,
      };
    }
  }
}

/* ============================================================
   SMALL UI PRIMITIVES
   ============================================================ */
function Pill({ children, style, className = "" }) {
  return (
    <span
      className={`font-mono text-xs uppercase tracking-wide px-2.5 py-1 rounded-full inline-flex items-center gap-1 ${className}`}
      style={{ background: C.creamDark, color: C.inkSoft, ...style }}
    >
      {children}
    </span>
  );
}

function DifficultyBadge({ level }) {
  return (
    <Pill>
      {DIFFICULTY_DOT[level] || "🟢"} {level}
    </Pill>
  );
}

function CompatBadge({ match }) {
  if (!match) return null;
  return (
    <Pill style={{ background: C.terracottaLight, color: C.terracottaDark }}>
      {match.medal} {match.pct}% compatível
    </Pill>
  );
}

/* ============================================================
   RECIPE CARD
   ============================================================ */
function RecipeCard({ recipe, isFavorite, onToggleFavorite, onOpen, match }) {
  return (
    <div
      className="anim-rise chip-hover rounded-3xl overflow-hidden flex flex-col transition-transform duration-300"
      style={{ background: C.card, border: `1px solid ${C.line}`, boxShadow: "0 8px 24px -12px rgba(43,33,24,0.18)" }}
    >
      <div
        className="h-32 flex items-center justify-center text-5xl relative"
        style={{ background: `linear-gradient(135deg, ${C.terracottaLight}, ${C.greenLight})` }}
      >
        {recipe.emoji}
        <button
          onClick={() => onToggleFavorite(recipe)}
          aria-label="Favoritar receita"
          className="absolute top-3 right-3 w-9 h-9 rounded-full flex items-center justify-center transition-transform hover:scale-110"
          style={{ background: "rgba(255,255,255,0.85)" }}
        >
          <Heart
            size={18}
            fill={isFavorite ? C.terracotta : "none"}
            color={isFavorite ? C.terracotta : C.inkSoft}
          />
        </button>
        {match && (
          <div className="absolute bottom-2 left-3">
            <CompatBadge match={match} />
          </div>
        )}
      </div>
      <div className="p-4 flex flex-col gap-2 flex-1">
        <h3 className="font-display text-lg font-semibold" style={{ color: C.ink }}>
          {recipe.name}
        </h3>
        <p className="font-body text-sm leading-snug flex-1" style={{ color: C.inkSoft }}>
          {recipe.description}
        </p>
        <div className="flex flex-wrap gap-2 mt-1">
          <Pill>
            <Clock size={12} /> {recipe.time} min
          </Pill>
          <DifficultyBadge level={recipe.difficulty} />
        </div>
        <button
          onClick={() => onOpen(recipe, match)}
          className="font-body text-sm font-semibold mt-3 rounded-full py-2.5 transition-colors"
          style={{ background: C.terracotta, color: "#fff" }}
        >
          Ver receita
        </button>
      </div>
    </div>
  );
}

/* ============================================================
   RECIPE MODAL
   ============================================================ */
function RecipeModal({ recipe, match, isFavorite, onToggleFavorite, onClose, onAddMissingToShopping }) {
  if (!recipe) return null;
  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-6 anim-fade"
      style={{ background: "rgba(43,33,24,0.45)" }}
      onClick={onClose}
    >
      <div
        className="anim-pop w-full sm:max-w-lg max-h-[92vh] overflow-y-auto scrollbar-thin rounded-t-3xl sm:rounded-3xl"
        style={{ background: C.cream }}
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className="h-36 flex items-center justify-center text-6xl relative"
          style={{ background: `linear-gradient(135deg, ${C.terracottaLight}, ${C.greenLight})` }}
        >
          {recipe.emoji}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-9 h-9 rounded-full flex items-center justify-center"
            style={{ background: "rgba(255,255,255,0.85)" }}
            aria-label="Fechar"
          >
            <X size={18} color={C.ink} />
          </button>
          <button
            onClick={() => onToggleFavorite(recipe)}
            className="absolute top-4 left-4 w-9 h-9 rounded-full flex items-center justify-center"
            style={{ background: "rgba(255,255,255,0.85)" }}
            aria-label="Favoritar"
          >
            <Heart size={18} fill={isFavorite ? C.terracotta : "none"} color={isFavorite ? C.terracotta : C.inkSoft} />
          </button>
        </div>

        <div className="p-6 flex flex-col gap-5">
          <div>
            <h2 className="font-display text-2xl font-bold" style={{ color: C.ink }}>
              {recipe.name}
            </h2>
            {recipe.description && (
              <p className="font-body text-sm mt-1" style={{ color: C.inkSoft }}>
                {recipe.description}
              </p>
            )}
          </div>

          <div className="flex flex-wrap gap-2">
            <Pill>
              <Clock size={12} /> {recipe.time} minutos
            </Pill>
            <DifficultyBadge level={recipe.difficulty} />
            <Pill>
              <UsersIcon size={12} /> {recipe.servings} porções
            </Pill>
            {match && <CompatBadge match={match} />}
          </div>

          {match && match.missing.length > 0 && (
            <div className="ticket rounded-2xl p-4">
              <p className="font-mono text-xs uppercase tracking-wide mb-2" style={{ color: C.inkSoft }}>
                Você possui
              </p>
              <div className="flex flex-wrap gap-x-4 gap-y-1 mb-3">
                {match.have.map((ing, i) => (
                  <span key={i} className="font-body text-sm flex items-center gap-1" style={{ color: C.greenDark }}>
                    ✅ {ing.name}
                  </span>
                ))}
                {match.have.length === 0 && (
                  <span className="font-body text-sm" style={{ color: C.inkSoft }}>
                    Nenhum ainda
                  </span>
                )}
              </div>
              <p className="font-mono text-xs uppercase tracking-wide mb-2" style={{ color: C.inkSoft }}>
                Está faltando
              </p>
              <div className="flex flex-wrap gap-x-4 gap-y-1 mb-3">
                {match.missing.map((ing, i) => (
                  <span key={i} className="font-body text-sm flex items-center gap-1" style={{ color: C.terracottaDark }}>
                    ❌ {ing.name}
                  </span>
                ))}
              </div>
              <p className="font-body text-xs italic mb-3" style={{ color: C.inkSoft }}>
                Você ainda consegue preparar essa receita se tiver substitutos adequados.
              </p>
              <button
                onClick={() => onAddMissingToShopping(match.missing)}
                className="font-body text-sm font-semibold rounded-full py-2.5 px-4 w-full flex items-center justify-center gap-2"
                style={{ background: C.green, color: "#fff" }}
              >
                <ShoppingCart size={16} /> Adicionar faltantes à lista de compras
              </button>
            </div>
          )}

          <div>
            <h3 className="font-display text-base font-semibold mb-2" style={{ color: C.ink }}>
              Ingredientes
            </h3>
            <ul className="flex flex-col gap-1.5">
              {recipe.ingredients.map((ing, i) => (
                <li key={i} className="font-body text-sm flex gap-2" style={{ color: C.inkSoft }}>
                  <span style={{ color: C.terracotta }}>•</span>
                  {ing.amount} {ing.unit} de {ing.name}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-base font-semibold mb-3" style={{ color: C.ink }}>
              Modo de preparo
            </h3>
            <div className="flex flex-col gap-3">
              {recipe.steps.map((step, i) => (
                <div key={i} className="flex gap-3">
                  <div
                    className="font-mono text-xs w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0"
                    style={{ background: C.terracottaLight, color: C.terracottaDark }}
                  >
                    {i + 1}
                  </div>
                  <div>
                    <p className="font-body text-sm font-semibold" style={{ color: C.ink }}>
                      {step.title}
                    </p>
                    <p className="font-body text-sm" style={{ color: C.inkSoft }}>
                      {step.content}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {recipe.tips && (
            <div className="ticket rounded-2xl p-4">
              <p className="font-body text-sm font-semibold mb-1" style={{ color: C.ink }}>
                Dicas do Chef 👨‍🍳
              </p>
              <p className="font-body text-sm" style={{ color: C.inkSoft }}>
                {recipe.tips}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* ============================================================
   HEADER / NAV
   ============================================================ */
const NAV_ITEMS = [
  { key: "home", label: "Início", icon: HomeIcon },
  { key: "chat", label: "Receitas", icon: ChefHat },
  { key: "favorites", label: "Favoritos", icon: Heart },
  { key: "shopping", label: "Lista de compras", icon: ShoppingCart },
  { key: "profile", label: "Perfil", icon: User },
];

function Header({ view, setView, mobileOpen, setMobileOpen }) {
  return (
    <header
      className="sticky top-0 z-40 backdrop-blur-md"
      style={{ background: "rgba(250,246,236,0.92)", borderBottom: `1px solid ${C.line}` }}
    >
      <div className="max-w-6xl mx-auto px-5 py-3.5 flex items-center justify-between">
        <button
          onClick={() => setView("home")}
          className="flex items-center gap-2 font-display text-lg font-bold"
          style={{ color: C.ink }}
        >
          <span
            className="w-9 h-9 rounded-full flex items-center justify-center text-base"
            style={{ background: C.terracotta }}
          >
            🍳
          </span>
          O Que Eu Tenho?
        </button>

        <nav className="hidden md:flex items-center gap-1">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = view === item.key;
            return (
              <button
                key={item.key}
                onClick={() => setView(item.key)}
                className="font-body text-sm font-semibold px-3.5 py-2 rounded-full flex items-center gap-1.5 transition-colors"
                style={{
                  background: active ? C.terracotta : "transparent",
                  color: active ? "#fff" : C.inkSoft,
                }}
              >
                <Icon size={15} />
                {item.label}
              </button>
            );
          })}
        </nav>

        <button
          className="md:hidden w-9 h-9 flex items-center justify-center rounded-full"
          style={{ background: C.creamDark }}
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Abrir menu"
        >
          {mobileOpen ? <X size={18} color={C.ink} /> : <Menu size={18} color={C.ink} />}
        </button>
      </div>

      {mobileOpen && (
        <div className="md:hidden px-5 pb-4 flex flex-col gap-1 anim-fade">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = view === item.key;
            return (
              <button
                key={item.key}
                onClick={() => {
                  setView(item.key);
                  setMobileOpen(false);
                }}
                className="font-body text-sm font-semibold px-4 py-3 rounded-2xl flex items-center gap-2.5 text-left"
                style={{
                  background: active ? C.terracotta : C.creamDark,
                  color: active ? "#fff" : C.ink,
                }}
              >
                <Icon size={16} />
                {item.label}
              </button>
            );
          })}
        </div>
      )}
    </header>
  );
}

/* ============================================================
   HOME VIEW
   ============================================================ */
function Hero({ onSubmit }) {
  const [text, setText] = useState("");
  const chips = ["ovos, farinha e leite", "arroz e frango", "batata e queijo", "banana e aveia"];

  const submit = () => {
    if (!text.trim()) return;
    onSubmit(text.trim());
  };

  return (
    <section className="max-w-3xl mx-auto px-5 pt-14 pb-10 text-center anim-rise">
      <Pill style={{ background: C.greenLight, color: C.greenDark }} className="mb-4 inline-flex">
        <Sparkles size={12} /> Assistente culinário com IA
      </Pill>
      <h1 className="font-display text-4xl sm:text-5xl font-bold leading-tight" style={{ color: C.ink }}>
        O que você tem na cozinha hoje?
      </h1>
      <p className="font-body text-base sm:text-lg mt-4 max-w-xl mx-auto" style={{ color: C.inkSoft }}>
        Conte para nossa IA quais ingredientes você tem em casa e descubra receitas deliciosas que você pode preparar.
      </p>

      <div
        className="mt-8 rounded-3xl p-2 flex flex-col sm:flex-row gap-2 items-stretch"
        style={{ background: C.card, border: `1px solid ${C.line}`, boxShadow: "0 12px 32px -16px rgba(43,33,24,0.25)" }}
      >
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              submit();
            }
          }}
          rows={1}
          placeholder="Ex: tenho ovos, farinha, leite e banana..."
          className="font-body flex-1 resize-none bg-transparent outline-none px-4 py-3 text-sm sm:text-base"
          style={{ color: C.ink }}
        />
        <button
          onClick={submit}
          className="font-body text-sm font-semibold rounded-2xl px-5 py-3 flex items-center justify-center gap-2 flex-shrink-0"
          style={{ background: C.terracotta, color: "#fff" }}
        >
          <Sparkles size={16} /> Encontrar receitas
        </button>
      </div>

      <div className="flex flex-wrap justify-center gap-2 mt-4">
        {chips.map((c) => (
          <button
            key={c}
            onClick={() => setText(`Tenho ${c}.`)}
            className="font-mono text-xs px-3 py-1.5 rounded-full transition-transform chip-hover"
            style={{ background: C.creamDark, color: C.inkSoft }}
          >
            {c}
          </button>
        ))}
      </div>
    </section>
  );
}

function CategoriesGrid({ activeCategory, onSelect }) {
  return (
    <section className="max-w-6xl mx-auto px-5 py-8">
      <h2 className="font-display text-xl font-bold mb-4" style={{ color: C.ink }}>
        Categorias
      </h2>
      <div className="flex flex-wrap gap-2.5">
        <button
          onClick={() => onSelect(null)}
          className="font-body text-sm font-semibold px-4 py-2.5 rounded-full transition-transform chip-hover"
          style={{
            background: activeCategory === null ? C.terracotta : C.card,
            color: activeCategory === null ? "#fff" : C.ink,
            border: `1px solid ${activeCategory === null ? C.terracotta : C.line}`,
          }}
        >
          Todas
        </button>
        {CATEGORIES.map((cat) => {
          const active = activeCategory === cat.key;
          return (
            <button
              key={cat.key}
              onClick={() => onSelect(cat.key)}
              className="font-body text-sm font-semibold px-4 py-2.5 rounded-full transition-transform chip-hover flex items-center gap-1.5"
              style={{
                background: active ? C.terracotta : C.card,
                color: active ? "#fff" : C.ink,
                border: `1px solid ${active ? C.terracotta : C.line}`,
              }}
            >
              <span>{cat.emoji}</span> {cat.label}
            </button>
          );
        })}
      </div>
    </section>
  );
}

function HomeView({ onHeroSubmit, favorites, onToggleFavorite, onOpenRecipe }) {
  const [category, setCategory] = useState(null);
  const [search, setSearch] = useState("");

  const filtered = RECIPES.filter((r) => {
    const matchesCategory =
      category === null ? true : category === "rapidas" ? r.time <= 20 : r.category === category;
    const matchesSearch = search.trim()
      ? normalize(r.name).includes(normalize(search)) ||
        normalize(r.description).includes(normalize(search)) ||
        r.ingredients.some((i) => normalize(i.name).includes(normalize(search)))
      : true;
    return matchesCategory && matchesSearch;
  });

  const isFav = (id) => favorites.some((f) => f.id === id);

  return (
    <div>
      <Hero onSubmit={onHeroSubmit} />

      <section className="max-w-6xl mx-auto px-5 pt-4 pb-2">
        <div
          className="flex items-center gap-2 rounded-full px-4 py-2.5 max-w-md"
          style={{ background: C.card, border: `1px solid ${C.line}` }}
        >
          <Search size={16} color={C.inkSoft} />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Pesquise uma receita..."
            className="font-body text-sm bg-transparent outline-none flex-1"
            style={{ color: C.ink }}
          />
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-5 py-8">
        <h2 className="font-display text-2xl font-bold" style={{ color: C.ink }}>
          Que tal cozinhar hoje?
        </h2>
        <p className="font-body text-sm mt-1 mb-6" style={{ color: C.inkSoft }}>
          Confira algumas ideias para começar.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {(search || category ? filtered : HOME_SUGGESTED).map((r) => (
            <RecipeCard
              key={r.id}
              recipe={r}
              isFavorite={isFav(r.id)}
              onToggleFavorite={onToggleFavorite}
              onOpen={(rec) => onOpenRecipe(rec, null)}
            />
          ))}
          {(search || category) && filtered.length === 0 && (
            <p className="font-body text-sm col-span-full" style={{ color: C.inkSoft }}>
              Nenhuma receita encontrada. Que tal perguntar ao Chef IA?
            </p>
          )}
        </div>
      </section>

      <CategoriesGrid activeCategory={category} onSelect={setCategory} />

      <section className="max-w-3xl mx-auto px-5 py-14 text-center">
        <div
          className="ticket rounded-3xl p-8"
          style={{ background: C.card }}
        >
          <p className="font-display text-xl font-semibold mb-2" style={{ color: C.ink }}>
            Você me diz o que tem. Eu descubro o que você pode cozinhar. 👨‍🍳
          </p>
          <p className="font-body text-sm" style={{ color: C.inkSoft }}>
            Converse com o Chef IA e receba receitas completas na hora.
          </p>
        </div>
      </section>
    </div>
  );
}

/* ============================================================
   CHAT VIEW
   ============================================================ */
function TypingIndicator() {
  return (
    <div className="flex gap-1.5 items-center px-4 py-3">
      <span className="w-2 h-2 rounded-full typing-dot" style={{ background: C.terracotta }} />
      <span className="w-2 h-2 rounded-full typing-dot" style={{ background: C.terracotta }} />
      <span className="w-2 h-2 rounded-full typing-dot" style={{ background: C.terracotta }} />
    </div>
  );
}

function ChatRecipeCard({ recipe, match, isFavorite, onToggleFavorite, onOpen }) {
  return (
    <div
      className="ticket rounded-2xl p-4 anim-rise"
      style={{ background: C.card }}
    >
      <div className="flex items-start justify-between gap-2 mb-1">
        <p className="font-display text-base font-semibold flex items-center gap-1.5" style={{ color: C.ink }}>
          <span>{recipe.emoji}</span> {recipe.name}
        </p>
        <button onClick={() => onToggleFavorite(recipe)} aria-label="Favoritar">
          <Heart size={16} fill={isFavorite ? C.terracotta : "none"} color={isFavorite ? C.terracotta : C.inkSoft} />
        </button>
      </div>
      <p className="font-body text-sm mb-2" style={{ color: C.inkSoft }}>
        {recipe.description}
      </p>
      <div className="flex flex-wrap gap-1.5 mb-3">
        <Pill>
          <Clock size={11} /> {recipe.time} min
        </Pill>
        <DifficultyBadge level={recipe.difficulty} />
        {match && <CompatBadge match={match} />}
      </div>
      <button
        onClick={() => onOpen(recipe, match)}
        className="font-body text-sm font-semibold rounded-full py-2 w-full"
        style={{ background: C.terracotta, color: "#fff" }}
      >
        Ver receita completa
      </button>
    </div>
  );
}

function ChatView({ messages, onSend, loading, favorites, onToggleFavorite, onOpenRecipe, initialText }) {
  const [input, setInput] = useState(initialText || "");
  const scrollRef = useRef(null);
  const sentInitial = useRef(false);

  useEffect(() => {
    if (initialText && !sentInitial.current) {
      sentInitial.current = true;
      onSend(initialText);
      setInput("");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialText]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, loading]);

  const isFav = (id) => favorites.some((f) => f.id === id);

  const submit = () => {
    if (!input.trim() || loading) return;
    onSend(input.trim());
    setInput("");
  };

  return (
    <div className="max-w-2xl mx-auto flex flex-col" style={{ height: "calc(100vh - 68px)" }}>
      <div className="px-5 py-4 flex items-center gap-3" style={{ borderBottom: `1px solid ${C.line}` }}>
        <div
          className="w-11 h-11 rounded-full flex items-center justify-center text-xl"
          style={{ background: C.terracottaLight }}
        >
          👨‍🍳
        </div>
        <div>
          <p className="font-display text-base font-bold" style={{ color: C.ink }}>
            Converse com seu Chef IA
          </p>
          <p className="font-body text-xs" style={{ color: C.inkSoft }}>
            Especialista em culinária e receitas
          </p>
        </div>
      </div>

      <div ref={scrollRef} className="flex-1 overflow-y-auto scrollbar-thin px-5 py-5 flex flex-col gap-4">
        {messages.map((m, idx) => (
          <div key={idx} className={`flex flex-col gap-2 anim-rise ${m.role === "user" ? "items-end" : "items-start"}`}>
            <div
              className="max-w-[85%] rounded-2xl px-4 py-2.5 font-body text-sm"
              style={{
                background: m.role === "user" ? C.terracotta : C.card,
                color: m.role === "user" ? "#fff" : C.ink,
                border: m.role === "user" ? "none" : `1px solid ${C.line}`,
                borderBottomRightRadius: m.role === "user" ? 4 : 16,
                borderBottomLeftRadius: m.role === "user" ? 16 : 4,
              }}
            >
              {m.text}
            </div>
            {m.recipes && m.recipes.length > 0 && (
              <div className="flex flex-col gap-3 w-full max-w-[90%]">
                {m.recipes.map((r, i) => (
                  <ChatRecipeCard
                    key={i}
                    recipe={r}
                    match={r._match}
                    isFavorite={isFav(r.id)}
                    onToggleFavorite={onToggleFavorite}
                    onOpen={onOpenRecipe}
                  />
                ))}
              </div>
            )}
          </div>
        ))}
        {loading && (
          <div className="items-start flex">
            <div className="rounded-2xl" style={{ background: C.card, border: `1px solid ${C.line}` }}>
              <TypingIndicator />
            </div>
          </div>
        )}
      </div>

      <div className="px-5 py-4" style={{ borderTop: `1px solid ${C.line}` }}>
        <div
          className="flex items-end gap-2 rounded-2xl p-1.5"
          style={{ background: C.card, border: `1px solid ${C.line}` }}
        >
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                submit();
              }
            }}
            rows={1}
            placeholder="Conte quais ingredientes você tem..."
            className="font-body flex-1 resize-none bg-transparent outline-none px-3 py-2 text-sm"
            style={{ color: C.ink }}
          />
          <button
            onClick={submit}
            disabled={loading}
            className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 disabled:opacity-50"
            style={{ background: C.terracotta }}
            aria-label="Enviar"
          >
            <SendHorizontal size={16} color="#fff" />
          </button>
        </div>
      </div>
    </div>
  );
}

/* ============================================================
   FAVORITES / SHOPPING LIST / PROFILE VIEWS
   ============================================================ */
function FavoritesView({ favorites, onToggleFavorite, onOpenRecipe, setView }) {
  return (
    <div className="max-w-6xl mx-auto px-5 py-10">
      <h2 className="font-display text-2xl font-bold mb-1" style={{ color: C.ink }}>
        ❤️ Minhas receitas favoritas
      </h2>
      <p className="font-body text-sm mb-6" style={{ color: C.inkSoft }}>
        As receitas que você salvou para preparar depois.
      </p>
      {favorites.length === 0 ? (
        <div className="ticket rounded-2xl p-8 text-center" style={{ background: C.card }}>
          <p className="font-body text-sm mb-4" style={{ color: C.inkSoft }}>
            Você ainda não favoritou nenhuma receita.
          </p>
          <button
            onClick={() => setView("home")}
            className="font-body text-sm font-semibold rounded-full px-5 py-2.5"
            style={{ background: C.terracotta, color: "#fff" }}
          >
            Explorar receitas
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {favorites.map((r) => (
            <RecipeCard
              key={r.id}
              recipe={r}
              isFavorite={true}
              onToggleFavorite={onToggleFavorite}
              onOpen={(rec) => onOpenRecipe(rec, null)}
            />
          ))}
        </div>
      )}
    </div>
  );
}

function ShoppingListView({ items, onToggle, onRemove, onAdd, onClear }) {
  const [newItem, setNewItem] = useState("");

  const submit = () => {
    if (!newItem.trim()) return;
    onAdd(newItem.trim());
    setNewItem("");
  };

  return (
    <div className="max-w-xl mx-auto px-5 py-10">
      <h2 className="font-display text-2xl font-bold mb-1" style={{ color: C.ink }}>
        🛒 Minha lista de compras
      </h2>
      <p className="font-body text-sm mb-6" style={{ color: C.inkSoft }}>
        Ingredientes que faltam para suas próximas receitas.
      </p>

      <div className="flex gap-2 mb-6">
        <input
          value={newItem}
          onChange={(e) => setNewItem(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && submit()}
          placeholder="Adicionar item manualmente..."
          className="font-body text-sm flex-1 rounded-full px-4 py-2.5 outline-none"
          style={{ background: C.card, border: `1px solid ${C.line}`, color: C.ink }}
        />
        <button
          onClick={submit}
          className="w-11 h-11 rounded-full flex items-center justify-center flex-shrink-0"
          style={{ background: C.terracotta }}
        >
          <Plus size={18} color="#fff" />
        </button>
      </div>

      {items.length === 0 ? (
        <div className="ticket rounded-2xl p-8 text-center" style={{ background: C.card }}>
          <p className="font-body text-sm" style={{ color: C.inkSoft }}>
            Sua lista está vazia. Adicione itens ou envie ingredientes faltantes direto de uma receita.
          </p>
        </div>
      ) : (
        <div className="ticket rounded-2xl p-2" style={{ background: C.card }}>
          {items.map((item) => (
            <div
              key={item.id}
              className="flex items-center gap-3 px-3 py-3"
              style={{ borderBottom: `1px solid ${C.creamDark}` }}
            >
              <button
                onClick={() => onToggle(item.id)}
                className="w-6 h-6 rounded-md flex items-center justify-center flex-shrink-0"
                style={{
                  background: item.checked ? C.green : "transparent",
                  border: `1.5px solid ${item.checked ? C.green : C.line}`,
                }}
                aria-label="Marcar como comprado"
              >
                {item.checked && <Check size={14} color="#fff" />}
              </button>
              <span
                className="font-body text-sm flex-1"
                style={{
                  color: item.checked ? C.inkSoft : C.ink,
                  textDecoration: item.checked ? "line-through" : "none",
                }}
              >
                {item.name}
              </span>
              <button onClick={() => onRemove(item.id)} aria-label="Remover item">
                <Trash2 size={15} color={C.inkSoft} />
              </button>
            </div>
          ))}
          <button
            onClick={onClear}
            className="font-body text-xs font-semibold w-full text-center py-3"
            style={{ color: C.terracottaDark }}
          >
            Limpar lista
          </button>
        </div>
      )}
    </div>
  );
}

const PREFERENCE_OPTIONS = [
  "Receitas vegetarianas",
  "Receitas rápidas",
  "Receitas econômicas",
  "Sobremesas",
  "Receitas saudáveis",
];

function ProfileView({ preferences, onTogglePreference }) {
  return (
    <div className="max-w-xl mx-auto px-5 py-10">
      <h2 className="font-display text-2xl font-bold mb-1" style={{ color: C.ink }}>
        👤 Perfil
      </h2>
      <p className="font-body text-sm mb-6" style={{ color: C.inkSoft }}>
        Suas preferências ajudam o Chef IA a sugerir receitas mais alinhadas com o seu gosto.
      </p>

      <div className="rounded-2xl p-6 mb-5" style={{ background: C.card, border: `1px solid ${C.line}` }}>
        <div
          className="w-16 h-16 rounded-full flex items-center justify-center text-2xl mb-3"
          style={{ background: C.terracottaLight }}
        >
          👤
        </div>
        <p className="font-body text-xs" style={{ color: C.inkSoft }}>
          Este é um protótipo — cadastro, login e histórico completo entram na próxima etapa do projeto.
        </p>
      </div>

      <div className="rounded-2xl p-6" style={{ background: C.card, border: `1px solid ${C.line}` }}>
        <p className="font-body text-sm font-semibold mb-4" style={{ color: C.ink }}>
          Preferências culinárias
        </p>
        <div className="flex flex-col gap-2">
          {PREFERENCE_OPTIONS.map((pref) => {
            const active = preferences.includes(pref);
            return (
              <button
                key={pref}
                onClick={() => onTogglePreference(pref)}
                className="flex items-center justify-between px-4 py-3 rounded-xl font-body text-sm"
                style={{ background: active ? C.greenLight : C.creamDark, color: C.ink }}
              >
                {pref}
                <div
                  className="w-5 h-5 rounded-md flex items-center justify-center"
                  style={{
                    background: active ? C.green : "transparent",
                    border: `1.5px solid ${active ? C.green : C.line}`,
                  }}
                >
                  {active && <Check size={12} color="#fff" />}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* ============================================================
   APP
   ============================================================ */
export default function App() {
  const [view, setView] = useState("home");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const [selectedMatch, setSelectedMatch] = useState(null);

  const [favorites, setFavorites] = useState([]);
  const [shoppingList, setShoppingList] = useState([]);
  const [preferences, setPreferences] = useState([]);
  const [storageReady, setStorageReady] = useState(false);

  const [chatMessages, setChatMessages] = useState([
    {
      role: "assistant",
      text: "Olá! 👋 Eu sou seu assistente culinário. Me conte quais ingredientes você tem em casa e vou descobrir o que você pode preparar!",
      recipes: [],
    },
  ]);
  const [chatLoading, setChatLoading] = useState(false);
  const [heroText, setHeroText] = useState(null);
  const userIngredientsRef = useRef([]);
  const suggestedNamesRef = useRef([]);

  // Load persisted data
  useEffect(() => {
    (async () => {
      try {
        const favRes = await window.storage.get("favorites");
        if (favRes) setFavorites(JSON.parse(favRes.value));
      } catch (e) {
        /* no favorites yet */
      }
      try {
        const shopRes = await window.storage.get("shopping-list");
        if (shopRes) setShoppingList(JSON.parse(shopRes.value));
      } catch (e) {
        /* no list yet */
      }
      try {
        const prefRes = await window.storage.get("preferences");
        if (prefRes) setPreferences(JSON.parse(prefRes.value));
      } catch (e) {
        /* no preferences yet */
      }
      setStorageReady(true);
    })();
  }, []);

  const persist = useCallback(async (key, value) => {
    try {
      await window.storage.set(key, JSON.stringify(value), false);
    } catch (e) {
      console.error("Erro ao salvar", key, e);
    }
  }, []);

  useEffect(() => {
    if (storageReady) persist("favorites", favorites);
  }, [favorites, storageReady, persist]);

  useEffect(() => {
    if (storageReady) persist("shopping-list", shoppingList);
  }, [shoppingList, storageReady, persist]);

  useEffect(() => {
    if (storageReady) persist("preferences", preferences);
  }, [preferences, storageReady, persist]);

  const toggleFavorite = (recipe) => {
    setFavorites((prev) => {
      const exists = prev.some((f) => f.id === recipe.id);
      if (exists) return prev.filter((f) => f.id !== recipe.id);
      return [...prev, recipe];
    });
  };

  const addMissingToShoppingList = (missingIngredients) => {
    setShoppingList((prev) => {
      const existingNames = new Set(prev.map((i) => normalize(i.name)));
      const additions = missingIngredients
        .filter((ing) => !existingNames.has(normalize(ing.name)))
        .map((ing) => ({ id: `${Date.now()}-${ing.name}`, name: ing.name, checked: false }));
      return [...prev, ...additions];
    });
    setView("shopping");
  };

  const toggleShoppingItem = (id) => {
    setShoppingList((prev) => prev.map((i) => (i.id === id ? { ...i, checked: !i.checked } : i)));
  };

  const removeShoppingItem = (id) => {
    setShoppingList((prev) => prev.filter((i) => i.id !== id));
  };

  const addShoppingItem = (name) => {
    setShoppingList((prev) => [...prev, { id: `${Date.now()}-${name}`, name, checked: false }]);
  };

  const clearShoppingList = () => setShoppingList([]);

  const togglePreference = (pref) => {
    setPreferences((prev) => (prev.includes(pref) ? prev.filter((p) => p !== pref) : [...prev, pref]));
  };

  const openRecipe = (recipe, match) => {
    setSelectedRecipe(recipe);
    setSelectedMatch(match);
  };

  const handleHeroSubmit = (text) => {
    setHeroText(text);
    setView("chat");
  };

  const localFallbackRecipes = (tokens, excludeNames) => {
    const excluded = new Set((excludeNames || []).map((n) => normalize(n)));
    return RECIPES.map((r) => ({ recipe: r, match: computeMatch(r.ingredients, tokens) }))
      .filter((x) => x.match && x.match.pct > 0 && !excluded.has(normalize(x.recipe.name)))
      .sort((a, b) => b.match.pct - a.match.pct)
      .slice(0, 3)
      .map((x) => ({ ...x.recipe, _match: x.match }));
  };

  const sendChatMessage = async (text) => {
    const newUserIngredients = extractIngredients(text);
    userIngredientsRef.current = Array.from(
      new Set([...userIngredientsRef.current, ...newUserIngredients.map(normalize)])
    );

    const userMsg = { role: "user", text };
    const nextMessages = [...chatMessages, userMsg];
    setChatMessages(nextMessages);
    setChatLoading(true);

    try {
      const { parsed, raw } = await callChefAI(nextMessages, suggestedNamesRef.current);
      let recipesWithMatch = (parsed.recipes || []).map((r, idx) => {
        const normalized = {
          id: `ai-${Date.now()}-${idx}`,
          emoji: r.emoji || "🍽️",
          name: r.name,
          description: r.description || "",
          category: r.category || "almoco",
          time: r.time_minutes || 30,
          difficulty: r.difficulty || "Fácil",
          servings: r.servings || 2,
          ingredients: r.ingredients || [],
          steps: r.steps || [],
          tips: r.tips || "",
        };
        const match = computeMatch(normalized.ingredients, userIngredientsRef.current);
        return { ...normalized, _match: match };
      });

      // Se a IA não trouxe receitas mas o usuário claramente mencionou ingredientes,
      // completa com receitas do catálogo local para nunca deixar a pergunta sem resposta útil.
      if (!parsed.off_topic && recipesWithMatch.length === 0 && newUserIngredients.length > 0) {
        recipesWithMatch = localFallbackRecipes(userIngredientsRef.current, suggestedNamesRef.current);
      }

      if (recipesWithMatch.length > 0) {
        suggestedNamesRef.current = Array.from(
          new Set([...suggestedNamesRef.current, ...recipesWithMatch.map((r) => r.name)])
        ).slice(-12);
      }

      setChatMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: parsed.reply,
          recipes: parsed.off_topic ? [] : recipesWithMatch,
          rawReply: raw,
        },
      ]);
    } catch (err) {
      console.error(err);
      const fallback = !err.message?.includes("400")
        ? localFallbackRecipes(userIngredientsRef.current, suggestedNamesRef.current)
        : [];
      if (fallback.length > 0) {
        suggestedNamesRef.current = Array.from(
          new Set([...suggestedNamesRef.current, ...fallback.map((r) => r.name)])
        ).slice(-12);
      }
      setChatMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text:
            fallback.length > 0
              ? "Tive um probleminha para pensar, mas separei algumas receitas com o que você mencionou:"
              : "Hmm, tive um problema para pensar na resposta agora. Pode tentar reformular os ingredientes que você tem?",
          recipes: fallback,
        },
      ]);
    } finally {
      setChatLoading(false);
      setHeroText(null);
    }
  };

  const openRecipeFromChat = (recipe, match) => {
    setSelectedRecipe(recipe);
    setSelectedMatch(match || recipe._match || null);
  };

  const isFav = (id) => favorites.some((f) => f.id === id);

  return (
    <div className="font-body min-h-screen" style={{ background: C.cream }}>
      <style>{fontStyles}</style>

      <Header view={view} setView={setView} mobileOpen={mobileOpen} setMobileOpen={setMobileOpen} />

      {view === "home" && (
        <HomeView
          onHeroSubmit={handleHeroSubmit}
          favorites={favorites}
          onToggleFavorite={toggleFavorite}
          onOpenRecipe={openRecipe}
        />
      )}

      {view === "chat" && (
        <ChatView
          messages={chatMessages}
          onSend={sendChatMessage}
          loading={chatLoading}
          favorites={favorites}
          onToggleFavorite={toggleFavorite}
          onOpenRecipe={openRecipeFromChat}
          initialText={heroText}
        />
      )}

      {view === "favorites" && (
        <FavoritesView
          favorites={favorites}
          onToggleFavorite={toggleFavorite}
          onOpenRecipe={openRecipe}
          setView={setView}
        />
      )}

      {view === "shopping" && (
        <ShoppingListView
          items={shoppingList}
          onToggle={toggleShoppingItem}
          onRemove={removeShoppingItem}
          onAdd={addShoppingItem}
          onClear={clearShoppingList}
        />
      )}

      {view === "profile" && <ProfileView preferences={preferences} onTogglePreference={togglePreference} />}

      {selectedRecipe && (
        <RecipeModal
          recipe={selectedRecipe}
          match={selectedMatch}
          isFavorite={isFav(selectedRecipe.id)}
          onToggleFavorite={toggleFavorite}
          onClose={() => setSelectedRecipe(null)}
          onAddMissingToShopping={addMissingToShoppingList}
        />
      )}
    </div>
  );
}
