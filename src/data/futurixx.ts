export interface BusinessDocument {
  id: string;
  label: string;
  value: string;
  status: "ok" | "pendente";
}

export interface BusinessItem {
  id: string;
  number: string;
  indexLabel: string;
  name: string;
  category: string;
  location: string;
  shortDescription: string;
  statement: string;
  description: string;
  metadata: string[];
  featuredQuantity?: {
    value: string;
    label: string;
  };
  primaryActionLabel: string;
  primaryActionUrl: string;
  documents: BusinessDocument[];
  media: {
    src: string;
    alt: string;
    slotLabel: string;
    width: number;
    height: number;
  };
  accentHex: string;
  glowRgba: string;
}

export const SITE_DATA = {
  brand: {
    name: "Futurixx",
    wordmark: "FUTURIXX",
    footerStatement: "Hospitalidade, varejo e experiências sob uma só marca.",
    legal: "© 2026 Futurixx. Todos os direitos reservados.",
  },
  navigation: [
    { label: "Negócios", target: "#negocios" },
    { label: "Sobre", target: "#sobre" },
    { label: "Contato", target: "#contato" },
  ],
  hero: {
    headline: "O FUTURO REÚNE EXPERIÊNCIAS.",
    supportingCopy:
      "Holding de hospitalidade, short stay e varejo. Cada operação com marca, equipe e site próprios.",
  },
  about: {
    eyebrow: "SOBRE A FUTURIXX",
    headline: "Independência para cada marca. Visão integrada para o grupo.",
    body: "A Futurixx é a holding que reúne operações de hospitalidade, short stay e varejo. Cada negócio tem marca, equipe e site próprios.",
    secondary:
      "A holding responde pela gestão, pelo padrão de operação e pela estratégia do grupo.",
    pillars: [
      {
        number: "01",
        title: "Gestão",
        desc: "Governança financeira, alocação de capital e suporte executivo para cada unidade operar com autonomia.",
      },
      {
        number: "02",
        title: "Padrão de operação",
        desc: "Consistência de serviço, hospitalidade e experiência física e digital em todas as pontas do grupo.",
      },
      {
        number: "03",
        title: "Estratégia",
        desc: "Posicionamento de marca, expansão imobiliária e sinergia entre hospitalidade, entretenimento e varejo.",
      },
    ],
  },
  contact: {
    eyebrow: "CONTATO",
    headline: "Vamos criar a próxima experiência.",
    supportingCopy: "Fale diretamente com a holding Futurixx.",
    email: "contato@futurixx.com.br",
    phone: "(11) 0000-0000",
    region: "São Paulo, SP",
  },
};

export const BUSINESSES: BusinessItem[] = [
  {
    id: "hotel-chilli",
    number: "01",
    indexLabel: "01 / 03",
    name: "Hotel Chilli",
    category: "Hotel e entretenimento",
    location: "Santa Cecília, São Paulo",
    shortDescription: "Hospitalidade e entretenimento em uma experiência própria.",
    statement:
      "Hospitalidade, lazer e entretenimento adulto voltados ao público masculino.",
    description:
      "O Hotel Chilli reúne hospedagem e entretenimento adulto voltados ao público masculino, em Santa Cecília, São Paulo. No site oficial estão a estrutura da casa, a programação e as informações de acesso.",
    metadata: [
      "Santa Cecília, São Paulo",
      "Público masculino adulto",
      "Hospedagem e lazer",
    ],
    primaryActionLabel: "Visitar Hotel Chilli",
    primaryActionUrl: "https://hotelchilli.com.br",
    documents: [
      {
        id: "hc-holding",
        label: "Vínculo societário",
        value: "Operação integrante da holding Futurixx",
        status: "ok",
      },
      {
        id: "hc-url",
        label: "Site oficial",
        value: "https://hotelchilli.com.br",
        status: "ok",
      },
      {
        id: "hc-loc",
        label: "Praça / Unidade",
        value: "Santa Cecília, São Paulo — SP",
        status: "ok",
      },
      {
        id: "hc-scope",
        label: "Atuação & governança",
        value: "Hospedagem e entretenimento com equipe e gestão próprias",
        status: "ok",
      },
    ],
    media: {
      src: "/images/hotel-chilli.jpg",
      alt: "Ambiente arquitetônico noturno com pedra escura e reflexos quentes representando o Hotel Chilli",
      slotLabel: "AMBIENTE • 01",
      width: 1600,
      height: 1000,
    },
    accentHex: "#FB7185",
    glowRgba: "rgba(251, 113, 133, 0.34)",
  },
  {
    id: "chilli-store",
    number: "02",
    indexLabel: "02 / 03",
    name: "Chilli Store",
    category: "Varejo da marca",
    location: "E-commerce nacional",
    shortDescription: "A identidade Chilli transformada em produtos e expressão.",
    statement: "A identidade do Hotel Chilli transformada em roupas e acessórios.",
    description:
      "A Chilli Store é o varejo da marca Hotel Chilli na internet. Na loja estão as roupas e os acessórios da marca, com pagamento online e frete calculado pelo CEP.",
    metadata: [
      "Loja online",
      "Marca Hotel Chilli",
      "Entrega em todo o Brasil",
    ],
    primaryActionLabel: "Visitar Chilli Store",
    primaryActionUrl: "https://shop.hotelchilli.com.br",
    documents: [
      {
        id: "cs-holding",
        label: "Vínculo societário",
        value: "Operação integrante da holding Futurixx",
        status: "ok",
      },
      {
        id: "cs-url",
        label: "Site oficial",
        value: "https://shop.hotelchilli.com.br",
        status: "ok",
      },
      {
        id: "cs-loc",
        label: "Canal & cobertura",
        value: "E-commerce próprio com entrega nacional",
        status: "ok",
      },
      {
        id: "cs-scope",
        label: "Atuação & governança",
        value: "Varejo oficial da marca Chilli com operação independente",
        status: "ok",
      },
    ],
    media: {
      src: "/images/chilli-store.jpg",
      alt: "Camisa polo preta da coleção Chilli Store",
      slotLabel: "COLEÇÃO • 02",
      width: 1200,
      height: 1380,
    },
    accentHex: "#C084FC",
    glowRgba: "rgba(192, 132, 252, 0.38)",
  },
  {
    id: "edificio-barbarella",
    number: "03",
    indexLabel: "03 / 03",
    name: "Edifício Barbarella",
    category: "Short stay",
    location: "Copacabana, Rio de Janeiro",
    shortDescription: "Estadias curtas com autonomia, arquitetura e presença.",
    statement: "Dezessete apartamentos para estadias curtas com autonomia.",
    description:
      "O Edifício Barbarella reúne 17 apartamentos de short stay em Copacabana, Rio de Janeiro. No site oficial estão as unidades, a disponibilidade e a reserva direta.",
    metadata: [
      "Copacabana, Rio de Janeiro",
      "17 apartamentos",
      "Reserva direta",
    ],
    featuredQuantity: {
      value: "17",
      label: "apartamentos",
    },
    primaryActionLabel: "Visitar Edifício Barbarella",
    primaryActionUrl: "https://edificiobarbarella.com.br",
    documents: [
      {
        id: "eb-holding",
        label: "Vínculo societário",
        value: "Operação integrante da holding Futurixx",
        status: "ok",
      },
      {
        id: "eb-url",
        label: "Site oficial",
        value: "https://edificiobarbarella.com.br",
        status: "ok",
      },
      {
        id: "eb-loc",
        label: "Ativo imobiliário",
        value: "Copacabana, Rio de Janeiro — RJ",
        status: "ok",
      },
      {
        id: "eb-scope",
        label: "Inventário & governança",
        value: "17 apartamentos de short stay com reserva direta",
        status: "ok",
      },
    ],
    media: {
      src: "/images/edificio-barbarella.jpg",
      alt: "Fachada arquitetônica contemporânea do Edifício Barbarella em Copacabana",
      slotLabel: "FACHADA • 03",
      width: 1600,
      height: 1200,
    },
    accentHex: "#38BDF8",
    glowRgba: "rgba(56, 189, 248, 0.34)",
  },
];
