export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  image: string;
  colors: string[];
  isNew?: boolean;
  description?: string;
}

export const categories = ["Todos", "Bolsas", "Calçados", "Acessórios", "Lançamentos"];

export const products: Product[] = [
  {
    id: "PJ_AMALFI_CHOCOLATE",
    name: "Bolsa Amalfi Chocolate",
    category: "Bolsas",
    price: 299.99,
    image: "https://i.postimg.cc/QdJWs5YK/Bolsa-Petite-Jolie-Amalfi-Chocolate-R-299-99.jpg",
    colors: ["#5C4033"],
    description: "Bolsa Sacola Amalfi – Shopping bag feminina em J-Lastic A Amalfi é a shopping bag feminina que simplifica a rotina com estilo. Com design clean e contemporâneo, essa bolsa de ombro grande é feita em J-Lastic, material exclusivo da marca, leve, resistente e fácil de limpar. O acabamento fosco traz um toque moderno e sofisticado, enquanto as alças largas e confortáveis, com detalhes em ilhoses e fivelas, garantem praticidade e conforto no dia a dia. O amplo espaço interno e o fechamento em botão ímã tornam a Amalfi perfeita para quem busca uma shopping bag versátil, que combina com diferentes estilos e acompanha o ritmo da cidade, do trabalho aos momentos de lazer, sem perder o charme nem o conforto.",
    isNew: true,
  },
  {
    id: "PJ_AMALFI_DOCE_DE_LEITE",
    name: "Bolsa Amalfi Doce de Leite",
    category: "Bolsas",
    price: 299.99,
    image: "https://i.postimg.cc/nhGQZ7SC/Bolsa-Petite-Jolie-Amalfi-Doce-de-Leite-R-299-99.jpg",
    colors: ["#D2B48C"],
    description: "Bolsa Sacola Amalfi – Shopping bag feminina em J-Lastic A Amalfi é a shopping bag feminina que simplifica a rotina com estilo. Com design clean e contemporâneo, essa bolsa de ombro grande é feita em J-Lastic, material exclusivo da marca, leve, resistente e fácil de limpar. O acabamento fosco traz um toque moderno e sofisticado, enquanto as alças largas e confortáveis, com detalhes em ilhoses e fivelas, garantem praticidade e conforto no dia a dia. O amplo espaço interno e o fechamento em botão ímã tornam a Amalfi perfeita para quem busca uma shopping bag versátil, que combina com diferentes estilos e acompanha o ritmo da cidade, do trabalho aos momentos de lazer, sem perder o charme nem o conforto.",
    isNew: true,
  },
  {
    id: "PJ_AMALFI_PRETA",
    name: "Bolsa Amalfi Preta",
    category: "Bolsas",
    price: 299.99,
    image: "https://i.postimg.cc/vZt6M92D/Bolsa-Petite-Jolie-Amalfi-Preta-R-299-99.jpg",
    colors: ["#000000"],
    description: "Bolsa Sacola Amalfi – Shopping bag feminina em J-Lastic A Amalfi é a shopping bag feminina que simplifica a rotina com estilo. Com design clean e contemporâneo, essa bolsa de ombro grande é feita em J-Lastic, material exclusivo da marca, leve, resistente e fácil de limpar. O acabamento fosco traz um toque moderno e sofisticado, enquanto as alças largas e confortáveis, com detalhes em ilhoses e fivelas, garantem praticidade e conforto no dia a dia. O amplo espaço interno e o fechamento em botão ímã tornam a Amalfi perfeita para quem busca uma shopping bag versátil, que combina com diferentes estilos e acompanha o ritmo da cidade, do trabalho aos momentos de lazer, sem perder o charme nem o conforto.",
    isNew: true,
  },
  {
    id: "PJ_LAUREN_PRETA",
    name: "Bolsa Lauren Preta",
    category: "Bolsas",
    price: 269.99,
    image: "https://i.postimg.cc/QdJWs5YB/Bolsa-Petite-Jolie-Lauren-preta-R-269-99.jpg",
    colors: ["#000000"],
    description: "Bolsa shape baú estruturada com efeito canelado. Possui fechamento por zíper, bolso frontal com zíper e alça tiracolo em gorgorão. Ideal para uso diário.",
    isNew: true,
  },
  {
    id: "PJ_MAY_199",
    name: "Bolsa May Média",
    category: "Bolsas",
    price: 199.99,
    image: "https://i.postimg.cc/L83ZRfQf/Bolsa-Petite-Jolie-May-R-199-99.jpg",
    colors: ["#000000"],
    description: "O clássico shape baguete ganha um upgrade moderno na Bolsa May Média, que une a sofisticação do acabamento fosco à praticidade do J-Lastic. O material leve e resistente garante um visual clean e fácil de limpar, ideal para o ritmo do dia a dia. Com fechamento por botão ímã e divisória interna, o modelo organiza seus essenciais com estilo e funcionalidade. Sua versatilidade transita do look urbano ao elegante, com alças de mão ou tiracolo regulável que se adaptam ao seu momento. Para personalizar o visual, o lenço e o mini case em J-Lastic são acessórios removíveis. O mini case pode ser usado de diferentes formas, inclusive como porta fone de ouvido. Já o lenço adiciona charme e personalidade à bolsa e também pode ser usado separadamente para compor o look, ampliando as possibilidades de styling.",
    isNew: true,
  },
  {
    id: "PJ_MAY_269",
    name: "Bolsa May Grande",
    category: "Bolsas",
    price: 269.99,
    image: "https://i.postimg.cc/Sxfzq81W/Bolsa-Petite-Jolie-May-R-269-99.jpg",
    colors: ["#000000"],
    description: "A May é uma bolsa média em J-Lastic estilo baguete, com tampa e fechamento por botão ímã. O enfeite de corrente na alça adiciona um toque fashion ao visual, enquanto a divisória interna garante organização prática dos itens pessoais. O modelo conta com duas opções de alça: uma de ombro e outra estendida.",
    isNew: true,
  },
  {
    id: "PJ_SECRET_PRETA",
    name: "Bolsa Secret Preta",
    category: "Bolsas",
    price: 299.99,
    image: "https://i.postimg.cc/L83ZRfQN/Bolsa-Petite-Jolie-modelo-Secret-Preta-R-299-99.jpg",
    colors: ["#000000"],
    description: "A Secret é uma bolsa feminina tamanho médio que une praticidade e estilo em um design atemporal. Feita em J-Lastic com acabamento fosco, ela tem shape estruturado estilo tote, alça de mão com detalhes em ilhoses e alça tiracolo removível e ajustável, perfeita para diferentes formas de uso. O fechamento por lapela com botão ímã garante fácil acesso aos itens do dia a dia, enquanto a divisória interna cria três compartimentos espaçosos, ideais para manter tudo bem organizado. Versátil e funcional, a Secret é a escolha certa para quem busca uma bolsa elegante e prática para acompanhar a rotina.",
    isNew: true,
  },
  {
    id: "PJ_MOON",
    name: "Bolsa Moon",
    category: "Bolsas",
    price: 199.99,
    image: "https://i.postimg.cc/CxsfYDr4/Bolsa-Petite-Jolie-Moon-R-199-99.jpg",
    colors: ["#000000"],
    description: "Bolsa Moon hobo compacta em J-Lastic com acabamento polido A Moon é a hobo compacta da Petite Jolie que une estilo e funcionalidade em um formato meia-lua cheio de personalidade. Feita em J-Lastic com acabamento polido, ela traz um visual moderno e sofisticado. A alça única de ombro com regulagem garante conforto, enquanto o fechamento em zíper oferece praticidade no dia a dia. O destaque fica por conta da lapela com ilhoses e fivela, que adiciona um toque fashion ao design minimalista. Com interior aberto e amplo o suficiente para os itens essenciais, a Moon é a bolsa feminina perfeita para compor produções urbanas com leveza e atitude.",
    isNew: true,
  },
  {
    id: "PJ_PRETA_199",
    name: "Bolsa Petite Jolie Moon Preto",
    category: "Bolsas",
    price: 199.99,
    image: "https://i.postimg.cc/P5Q8hZVS/Bolsa-Petite-Jolie-Preta-R-199-99.jpg",
    colors: ["#000000"],
    description: "Descrição moderna e minimalista do formato de meia lua foi atribuída a bolsa Moon.",
    isNew: true,
  },
  {
    id: "PJ_SECRET_CHOCOLATE",
    name: "Bolsa Secret Chocolate",
    category: "Bolsas",
    price: 299.99,
    image: "https://i.postimg.cc/KYc3YzCB/Bolsa-Petite-Jolie-Secret-Chocolate-R-299-99.jpg",
    colors: ["#5C4033"],
    description: "A Secret é uma bolsa feminina tamanho médio que une praticidade e estilo em um design atemporal. Feita em J-Lastic com acabamento fosco, ela tem shape estruturado estilo tote, alça de mão com detalhes em ilhoses e alça tiracolo removível e ajustável, perfeita para diferentes formas de uso. O fechamento por lapela com botão ímã garante fácil acesso aos itens do dia a dia, enquanto a divisória interna cria três compartimentos espaçosos, ideais para manter tudo bem organizado. Versátil e funcional, a Secret é a escolha certa para quem busca uma bolsa elegante e prática para acompanhar a rotina.",
    isNew: true,
  },
  {
    id: "PJ_SECRET_CREME",
    name: "Bolsa Secret Creme",
    category: "Bolsas",
    price: 299.99,
    image: "https://i.postimg.cc/JzLB9Kxm/Bolsa-Petite-Jolie-Secret-Creme-R-299-99.jpg",
    colors: ["#FFFDD0"],
    description: "A Secret é uma bolsa feminina tamanho médio que une praticidade e estilo em um design atemporal. Feita em J-Lastic com acabamento fosco, ela tem shape estruturado estilo tote, alça de mão com detalhes em ilhoses e alça tiracolo removível e ajustável, perfeita para diferentes formas de uso. O fechamento por lapela com botão ímã garante fácil acesso aos itens do dia a dia, enquanto a divisória interna cria três compartimentos espaçosos, ideais para manter tudo bem organizado. Versátil e funcional, a Secret é a escolha certa para quem busca uma bolsa elegante e prática para acompanhar a rotina.",
    isNew: true,
  }
];
