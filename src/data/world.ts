export const site = {
  title: 'Aethrion',
  subtitle: 'O mundo conhecido',
  bookTitle: 'Crônicas do Negro e do Dourado',
  bookSubtitle: 'Cinzas do Passado, a Semente de um Novo Império',
  amazonUrl: 'https://www.amazon.com.br/dp/B0HV6X9HLR',
};

export const continents = [
  {
    slug: 'vardhena',
    name: 'Vardhena',
    epithet: 'O coração continental',
    position: 'Continente central',
    description: 'Vardhena é o cenário principal de Aethrion. Uma vasta massa continental com cadeias montanhosas ao norte, extensas planícies agrícolas e uma rede hidrográfica na região central. A oeste fica Ghanivart; ao sul, o território costeiro de Valthera. Na região central está Arkhavel, hoje Mortis Aurea. O leste permanece pouco explorado. Suas terras carregam as cicatrizes do Colapso Arcano.',
    formation: 'Massa continental',
    relief: 'Montanhas ao norte e planícies agrícolas centrais',
    hydrography: 'Rede hidrográfica na região central',
    economy: 'Agricultura, mineração, comércio e produção imperial',
    regions: [
      { name: 'Terras do Norte', detail: 'Cadeias montanhosas e territórios setentrionais. Os detalhes políticos e culturais serão ampliados conforme o texto canônico.' },
      { name: 'Ghanivart', detail: 'Antigo reino situado a oeste de Vardhena, hoje integrado ao domínio de Mortis Aurea.' },
      { name: 'Mortis Aurea', detail: 'Na região central do continente, sede do Império, erguida sobre as ruínas de Arkhavel.' },
      { name: 'Principado de Valthera', detail: 'Território costeiro ao sul, anexado ao Império e importante para o desenvolvimento portuário.' },
    ],
  },
  {
    slug: 'eryndor',
    name: 'Eryndor',
    epithet: 'O arquipélago das rotas',
    position: 'A leste de Vardhena',
    description: 'Eryndor é um continente-arquipélago a leste de Vardhena, formado por centenas de ilhas e canais, sem uma massa continental contínua. Algumas ilhas sustentam cidades; outras podem desaparecer sob a maré. Muitos povos e línguas se conectam sobretudo pelo comércio. Grande parte do arquipélago e de suas rotas permanece fora dos registros conhecidos.',
    formation: 'Arquipélago',
    relief: 'Ilhas, promontórios rochosos e baías profundas',
    hydrography: 'Canais, correntes, estreitos e rotas marítimas',
    economy: 'Comércio, navegação, estaleiros e rotas marítimas',
    regions: [
      { name: 'Luminar', detail: 'Cidade na maior ilha de Eryndor, junto a uma baía profunda protegida por promontórios de pedra. Seus estaleiros, galpões e docas sustentam o comércio marítimo. A cidade é governada por um Conselho das Casas Mercantes e dos Capitães. Sua influência nasce dos navios, dos estaleiros e do controle das passagens.' },
    ],
  },
];

export const characters = [
  { slug: 'kai', name: 'Kai', role: 'O protagonista', note: 'Sobreviveu ao Colapso de Arkhavel e se tornou o fundador de Mortis Aurea.', portrait: null },
  { slug: 'althea-valtheris', name: 'Althea Valtheris', role: 'A princesa', note: 'Princesa de Valthera, uma coroa em meio às ruínas.', portrait: null },
  { slug: 'edric', name: 'Edric', role: 'O aliado', note: 'Aliado de Kai.', portrait: null },
  { slug: 'maerwen', name: 'Maerwen', role: 'A costureira', note: 'A costureira cujas mãos aparecem na história da construção do estandarte.', portrait: null },
  { slug: 'ludwig-lathar', name: 'Ludwig Lathar', role: 'O nobre', note: 'Nobre e aliado de Kai.', portrait: null },
  { slug: 'valerius-noxus', name: 'Valerius Noxus', role: 'O rival', note: 'Senhor do Norte e rival político de Kai.', portrait: null },
  { slug: 'criatura-da-floresta', name: 'A Criatura da Floresta', role: 'O monstro', note: 'Uma criatura monstruosa que representa o terror das matas.', portrait: null },
  { slug: 'mirialis-selevim', name: 'Mirialis Selevim', role: 'A Casa Selevim', note: 'Figura ligada à Casa Selevim, influente nas rotas marítimas oficiais e não oficiais de Eryndor.', portrait: null },
];
