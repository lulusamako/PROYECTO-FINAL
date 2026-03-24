// ============================================================
// KANTU — Datos de pictogramas y categorías
// Imágenes extraídas del Figma PROYECTO-TEA
// ============================================================

const FIGMA_BASE = 'https://www.figma.com/api/mcp/asset/';

const CATEGORIES = [
  { id: 'all',       label: 'Todos',               emoji: '🔍' },
  { id: 'alimentos', label: 'Alimentos',            emoji: '🍕' },
  { id: 'personas',  label: 'Personas',             emoji: '👨‍👩‍👧' },
  { id: 'lugares',   label: 'Lugares',              emoji: '🏠' },
  { id: 'apoyos',    label: 'Apoyos y servicios',   emoji: '🏥' },
  { id: 'custom',    label: 'Mis pictogramas',       emoji: '⭐' },
];

const DEFAULT_PICTOGRAMS = [
  // ── ALIMENTOS ──────────────────────────────────────────────
  { id:'pic_pizza',        label:'Pizza',            image: FIGMA_BASE+'dfcc75ba-8e99-4cf7-8d4f-f160fbe9851f', tts:'Pizza',            category:'alimentos', order:1  },
  { id:'pic_api',          label:'Api',              image: FIGMA_BASE+'386dea27-a859-4a88-be9e-72a7b6966b18', tts:'Api',              category:'alimentos', order:2  },
  { id:'pic_marraqueta',   label:'Marraqueta',       image: FIGMA_BASE+'0b78e2c4-b4de-4917-9e3d-937df8a49583', tts:'Marraqueta',       category:'alimentos', order:3  },
  { id:'pic_mocochinchi',  label:'Mocochinchi',      image: FIGMA_BASE+'0b2aaad4-e392-423f-9a34-1e34e21f5a7c', tts:'Mocochinchi',      category:'alimentos', order:4  },
  { id:'pic_mantequilla',  label:'Mantequilla',      image: FIGMA_BASE+'4459b7af-eb8f-4ffe-b703-04179a714e67', tts:'Mantequilla',      category:'alimentos', order:5  },
  { id:'pic_sopa',         label:'Sopa',             image: FIGMA_BASE+'5fe26574-f778-4e03-a50c-714762d7968a', tts:'Sopa',             category:'alimentos', order:6  },
  { id:'pic_leche',        label:'Leche',            image: FIGMA_BASE+'ea6f4d80-c8c5-46f6-a4d8-e4f3009a2782', tts:'Leche',            category:'alimentos', order:7  },
  { id:'pic_queso',        label:'Queso',            image: FIGMA_BASE+'e3a69e13-a696-43e2-9479-bd763db790d3', tts:'Queso',            category:'alimentos', order:8  },
  { id:'pic_pan',          label:'Pan',              image: FIGMA_BASE+'92118307-bbdf-4988-9a04-2ed89397ac3c', tts:'Pan',              category:'alimentos', order:9  },
  { id:'pic_choripan',     label:'Choripan',         image: FIGMA_BASE+'eb2fe57c-f934-420e-b469-5a51752400bf', tts:'Choripán',         category:'alimentos', order:10 },
  { id:'pic_agua',         label:'Agua',             image: FIGMA_BASE+'5413111b-50da-466a-83d8-6373495032d3', tts:'Agua',             category:'alimentos', order:11 },
  { id:'pic_arroz',        label:'Arroz',            image: FIGMA_BASE+'aea5668a-b81c-4f9a-a25e-be640b7d2097', tts:'Arroz',            category:'alimentos', order:12 },
  { id:'pic_fruta',        label:'Fruta',            image: FIGMA_BASE+'fb134dbc-e7b9-4ffc-ab4a-4ce900f5a25e', tts:'Fruta',            category:'alimentos', order:13 },
  { id:'pic_verduras',     label:'Verduras',         image: FIGMA_BASE+'6bdf0e7a-bd0c-4695-92cb-eefbce521d09', tts:'Verduras',         category:'alimentos', order:14 },
  { id:'pic_helado',       label:'Helado',           image: FIGMA_BASE+'23dfd162-49f4-4009-b521-6f5964d7ba37', tts:'Helado',           category:'alimentos', order:15 },
  { id:'pic_chocolate',    label:'Chocolate',        image: FIGMA_BASE+'a2eba6ea-9f54-4be9-9593-41fb9b86197b', tts:'Chocolate',        category:'alimentos', order:16 },
  { id:'pic_huevo',        label:'Huevo',            image: FIGMA_BASE+'bb89a834-164c-43cf-a1c9-68802c86fc51', tts:'Huevo',            category:'alimentos', order:17 },
  { id:'pic_saltena',      label:'Salteña',          image: FIGMA_BASE+'4a897589-01a2-4b77-99fb-c716cbb32103', tts:'Salteña',          category:'alimentos', order:18 },
  { id:'pic_torta',        label:'Torta',            image: FIGMA_BASE+'b5084f56-3164-4668-9ab7-96e6e44b2837', tts:'Torta',            category:'alimentos', order:19 },
  { id:'pic_relleno_papa', label:'Relleno de papa',  image: FIGMA_BASE+'90eee669-b610-45bb-8243-dc32e786a6da', tts:'Relleno de papa',  category:'alimentos', order:20 },
  { id:'pic_arroz_leche',  label:'Arroz con leche',  image: FIGMA_BASE+'dfdf1be7-c171-434a-89ce-62dc35c5207b', tts:'Arroz con leche',  category:'alimentos', order:21 },
  { id:'pic_sonso',        label:'Sonso',            image: FIGMA_BASE+'a4463d93-462b-49b4-930e-2741df50b282', tts:'Sonso',            category:'alimentos', order:22 },

  // ── PERSONAS ───────────────────────────────────────────────
  { id:'pic_mama',         label:'Mamá',             image: FIGMA_BASE+'11090384-8c53-4f13-a652-57a01da20e45', tts:'Mamá',             category:'personas', order:1 },
  { id:'pic_papa',         label:'Papá',             image: FIGMA_BASE+'5255ad84-266d-4022-b700-53730e594cc6', tts:'Papá',             category:'personas', order:2 },
  { id:'pic_tia',          label:'Tía',              image: FIGMA_BASE+'000d52c2-b29c-4901-805a-70470dfcd082', tts:'Tía',              category:'personas', order:3 },
  { id:'pic_hermana',      label:'Hermana',          image: FIGMA_BASE+'4907d650-349f-4b9f-a5a8-91c3d71fd8a6', tts:'Hermana',          category:'personas', order:4 },
  { id:'pic_hermano',      label:'Hermano',          image: FIGMA_BASE+'6c262887-2302-4eda-8368-77c38f8592bc', tts:'Hermano',          category:'personas', order:5 },
  { id:'pic_el',           label:'Él',               image: FIGMA_BASE+'1b0cb588-56ed-4e4b-a90d-01e89d39a967', tts:'Él',               category:'personas', order:6 },
  { id:'pic_yo',           label:'Yo',               image: FIGMA_BASE+'e85a6969-82f7-405d-a7f3-334a5d61b110', tts:'Yo',               category:'personas', order:7 },
  { id:'pic_abuela',       label:'Abuela',           image: FIGMA_BASE+'6784e945-8dbb-41e0-867d-a448dd815f07', tts:'Abuela',           category:'personas', order:8 },
  { id:'pic_abuelo',       label:'Abuelo',           image: FIGMA_BASE+'ddd831ab-d478-48fe-9a27-bfe7cf34f937', tts:'Abuelo',           category:'personas', order:9 },
  { id:'pic_profesora',    label:'Profesora',        image: FIGMA_BASE+'307c6cbe-f206-4636-9866-d5d4fc7411a1', tts:'Profesora',        category:'personas', order:10 },
  { id:'pic_profesor',     label:'Profesor',         image: FIGMA_BASE+'389f3d2e-bb6d-4365-b86b-53691c03052d', tts:'Profesor',         category:'personas', order:11 },

  // ── APOYOS ─────────────────────────────────────────────────
  { id:'pic_fonoaudiologo',label:'Fonoaudiólogo',    image: FIGMA_BASE+'b4915d7b-76fa-4c8a-be01-c4d577f1bc75', tts:'Fonoaudiólogo',    category:'apoyos', order:1 },
  { id:'pic_carnet',       label:'Carnet discap.',   image: FIGMA_BASE+'c327cef1-55b8-48c1-baaf-d3cf04fda775', tts:'Carnet de discapacidad', category:'apoyos', order:2 },
  { id:'pic_psicopedagoga',label:'Psicopedagoga',    image: FIGMA_BASE+'65b1fdaa-d885-4fba-852b-ff3c304b5f99', tts:'Psicopedagoga',    category:'apoyos', order:3 },

  // ── LUGARES ────────────────────────────────────────────────
  { id:'pic_parque',       label:'Parque',           image: FIGMA_BASE+'03d22d89-b795-43fd-9e0b-39b678f0e5c5', tts:'Parque',           category:'lugares', order:1 },
  { id:'pic_teleferico',   label:'Teleférico',       image: FIGMA_BASE+'8f7400b9-cb52-43ea-baff-befab2390eba', tts:'Teleférico',       category:'lugares', order:2 },
  { id:'pic_casa',         label:'Casa',             image: FIGMA_BASE+'c973344e-e72e-4907-9cf4-157b25dc77a1', tts:'Casa',             category:'lugares', order:3 },
  { id:'pic_micro',        label:'Micro',            image: FIGMA_BASE+'a076d4cd-6326-4fc8-97ea-77071c16ee5e', tts:'Micro',            category:'lugares', order:4 },
  { id:'pic_minibus',      label:'Minibús',          image: FIGMA_BASE+'189e8ec1-b12a-4a4c-bd0f-d55e9eeeec42', tts:'Minibús',          category:'lugares', order:5 },
  { id:'pic_restaurante',  label:'Restaurante',      image: FIGMA_BASE+'d5511e32-1614-4f9a-b89a-d6d6ce618ff2', tts:'Restaurante',      category:'lugares', order:6 },
];
