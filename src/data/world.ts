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
    description: 'Vardhena é o continente central de Aethrion. Uma vasta massa de terras de naturezas diversas, marcada por grandes cadeias montanhosas ao norte, extensas planícies agrícolas no centro, rios caudalosos, florestas antigas e diferentes zonas climáticas. Suas terras ainda guardam as cicatrizes do Colapso Arcano, que moldou seus povos, reinos e impérios.',
    formation: 'Massa continental',
    relief: 'Montanhas, planícies, florestas, rios e vales',
    hydrography: 'Extensa e estratégica',
    economy: 'Agricultura, mineração, comércio e produção imperial',
    regions: [
      { name: 'Terras do Norte', detail: 'Territórios de clima rigoroso, fortalezas antigas e povos de tradição militar.' },
      { name: 'Ghanivart', detail: 'Antigo reino, hoje integrado ao domínio de Mortis Aurea.' },
      { name: 'Mortis Aurea', detail: 'Coração do continente e sede do Império, fundada sobre as ruínas de Arkhavel.' },
      { name: 'Principado de Valthera', detail: 'Território anexado ao Império, com importante porto no sul, protegido por uma baía hidrográfica natural.' },
    ],
  },
  {
    slug: 'eryndor',
    name: 'Eryndor',
    epithet: 'O arquipélago das rotas',
    position: 'A leste de Vardhena',
    description: 'Eryndor é um continente-arquipélago a leste de Vardhena, formado por centenas de ilhas e canais, sem uma massa continental contínua. Suas ilhas variam em tamanho; algumas sustentam cidades, enquanto outras podem desaparecer sob a maré. Muitos povos e línguas se conectam sobretudo pelo comércio, e grande parte do arquipélago e de suas rotas permanece fora dos registros conhecidos.',
    formation: 'Arquipélago',
    relief: 'Ilhas vulcânicas, rochosas e litorâneas',
    hydrography: 'Canais, estreitos e rotas marítimas complexas',
    economy: 'Comércio, navegação, estaleiros e rotas marítimas',
    regions: [
      { name: 'Luminar', detail: 'Maior ilha e principal centro portuário, mercante e naval de Eryndor, governada por um Conselho das Casas Mercantes e dos Capitães.' },
      { name: 'Mirialis Selevim', detail: 'Casa influente de Eryndor, com forte atuação sobre as rotas marítimas, tanto oficiais quanto não oficiais.' },
    ],
  },
];

export const characters = [
  { slug: 'kai', name: 'Kai', role: 'O protagonista', note: 'Um homem que se tornou Imperador.', portrait: null },
  { slug: 'althea-valtheris', name: 'Althea Valtheris', role: 'A princesa', note: 'Uma coroa em meio às ruínas.', portrait: null },
  { slug: 'edric', name: 'Edric', role: 'O aliado', note: 'Força ao lado de Kai.', portrait: null },
  { slug: 'maerwen', name: 'Maerwen', role: 'A costureira', note: 'As mãos que uniram o povo.', portrait: null },
  { slug: 'ludwig-lathar', name: 'Ludwig Lathar', role: 'O nobre', note: 'Um amigo, um aliado.', portrait: null },
  { slug: 'valerius-noxus', name: 'Valerius Noxus', role: 'O rival', note: 'A sombra do Norte.', portrait: null },
  { slug: 'criatura-da-floresta', name: 'A Criatura da Floresta', role: 'O monstro', note: 'O terror das matas.', portrait: null },
];
