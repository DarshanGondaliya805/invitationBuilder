import type { Language } from './copy';

/** A short line in each of the three languages. */
export type Words = Record<Language, string>;

export type CardCategoryId = 'birthday' | 'anniversary' | 'opening' | 'griha' | 'baby' | 'puja' | 'party';

export type CardTemplateId =
  | 'balloons'
  | 'milestone'
  | 'golden'
  | 'silver'
  | 'ribbon'
  | 'deco'
  | 'griha'
  | 'royal'
  | 'godh'
  | 'naming'
  | 'satsang'
  | 'pichwai'
  | 'party';

export type CardCategory = {
  id: CardCategoryId;
  name: string;
  /** One line for the storefront. */
  blurb: string;
  /** What the main name box is for. */
  nameLabel: string;
  namePlaceholder: string;
  nameHint: string;
  /** The small line under the name: age, years together... */
  detailLabel: string;
  detailPlaceholder: string;
  /** An extra labelled line, such as the chief guest. */
  special?: { label: Words; field: string; placeholder: string };
  /** Who is inviting, as a hint. */
  hostsPlaceholder: string;
  /** Example programme lines for the second page. */
  schedule: string[];
};

export const categories: CardCategory[] = [
  {
    id: 'birthday',
    name: 'Birthday',
    blurb: 'Kids’ parties and milestone birthdays',
    nameLabel: 'Whose birthday?',
    namePlaceholder: 'Aarav',
    nameHint: 'One name, or two for twins.',
    detailLabel: 'Turning (optional)',
    detailPlaceholder: 'Turning 5',
    hostsPlaceholder: 'With love, Mummy and Papa',
    schedule: ['5:00 pm: Welcome and games', '6:30 pm: Cake cutting', '7:00 pm: Dinner'],
  },
  {
    id: 'anniversary',
    name: 'Anniversary',
    blurb: 'Silver, golden and every year in between',
    nameLabel: 'The couple',
    namePlaceholder: 'Rajesh and Meera',
    nameHint: 'Both names, the way you like them printed.',
    detailLabel: 'Years together (optional)',
    detailPlaceholder: '25 years together',
    hostsPlaceholder: 'Hosted by your children, Aarav and Diya',
    schedule: ['7:00 pm: Welcome drinks', '8:00 pm: Cake and blessings', '8:30 pm: Dinner'],
  },
  {
    id: 'opening',
    name: 'Shop opening',
    blurb: 'Shops, clinics, offices and showrooms',
    nameLabel: 'Name of the shop or business',
    namePlaceholder: 'Shree Sai Sweets',
    nameHint: 'The name written on your board.',
    detailLabel: 'What you sell, or a tagline (optional)',
    detailPlaceholder: 'Sweets, snacks and gifts',
    special: { label: { en: 'Chief guest', gu: 'મુખ્ય મહેમાન', hi: 'मुख्य अतिथि' }, field: 'special', placeholder: 'Shri Rameshbhai Patel' },
    hostsPlaceholder: 'Mehta family',
    schedule: ['10:00 am: Ribbon cutting', '10:30 am: Blessings and aarti', '11:00 am: Refreshments'],
  },
  {
    id: 'griha',
    name: 'Griha Pravesh',
    blurb: 'Housewarming with puja and lunch',
    nameLabel: 'Family name',
    namePlaceholder: 'The Patel family',
    nameHint: 'Shown as “the new home of …”.',
    detailLabel: 'Name of the new home (optional)',
    detailPlaceholder: 'Shiv Krupa',
    special: { label: { en: 'Muhurat', gu: 'શુભ મુહૂર્ત', hi: 'शुभ मुहूर्त' }, field: 'special', placeholder: '8:41 am' },
    hostsPlaceholder: 'Patel family',
    schedule: ['8:00 am: Ganesh puja', '8:41 am: Griha pravesh', '12:30 pm: Prasad and lunch'],
  },
  {
    id: 'baby',
    name: 'Baby',
    blurb: 'Godh bharai and naming ceremony',
    nameLabel: 'Mother-to-be or the baby’s name',
    namePlaceholder: 'Priya',
    nameHint: 'For a naming ceremony, write the family name.',
    detailLabel: 'A short line (optional)',
    detailPlaceholder: 'Blessings for our little one',
    hostsPlaceholder: 'Shah and Desai families',
    schedule: ['4:00 pm: Welcome', '4:30 pm: Godh bharai rituals', '6:30 pm: Dinner'],
  },
  {
    id: 'puja',
    name: 'Puja and satsang',
    blurb: 'Satyanarayan katha, bhajan and havan',
    nameLabel: 'Name of the puja',
    namePlaceholder: 'Satyanarayan Katha',
    nameHint: 'You can also type the family’s name.',
    detailLabel: 'A short line (optional)',
    detailPlaceholder: 'At the home of Shri Mehta family',
    special: { label: { en: 'Aarti', gu: 'આરતી', hi: 'आरती' }, field: 'special', placeholder: '7:30 pm' },
    hostsPlaceholder: 'Mehta family',
    schedule: ['5:00 pm: Katha begins', '7:30 pm: Aarti', '8:00 pm: Prasad'],
  },
  {
    id: 'party',
    name: 'Party',
    blurb: 'Get-togethers, farewells and reunions',
    nameLabel: 'Name of the party',
    namePlaceholder: 'Summer Get-together',
    nameHint: 'Anything you like: Farewell Night, Reunion, Kitty Party.',
    detailLabel: 'A short line (optional)',
    detailPlaceholder: 'Food, music and good company',
    hostsPlaceholder: 'Hosted by Neha and Jay',
    schedule: ['7:00 pm: Welcome', '8:00 pm: Music and dance', '9:30 pm: Dinner'],
  },
];

export type CardTemplate = {
  id: CardTemplateId;
  category: CardCategoryId;
  name: string;
  hint: string;
  /** The painting, a file under public/. */
  painting: string;
  /** How the words sit on it: the clear paper, in millimetres on the A5 page, or a panel drawn over a busy painting. */
  inset: string;
  panel?: boolean;
  /** The lettering family: script (calligraphy), serif, fun (rounded) or festive. */
  tone: 'script' | 'serif' | 'fun' | 'festive';
  headline: Words;
  invite: Words;
  /** The colour of the big words and of the small ones. */
  deep: string;
  ink: string;
  accent: string;
};

const art = (name: string) => `/art/cards/${name}.webp`;

export const templates: CardTemplate[] = [
  {
    id: 'balloons',
    tone: 'fun',
    category: 'birthday',
    name: 'Balloon Party',
    hint: 'Bright balloons for children',
    painting: '/art/balloon-party/sky.webp',
    inset: '40mm 14mm 36mm',
    panel: true,
    headline: { en: 'Birthday Party', gu: 'જન્મદિવસની પાર્ટી', hi: 'जन्मदिन पार्टी' },
    invite: { en: 'Come and celebrate with us', gu: 'ઉજવણીમાં આપ સૌને આમંત્રણ', hi: 'जश्न में आप सभी को निमंत्रण' },
    deep: '#c2336a',
    ink: '#3b2a5c',
    accent: '#e8731a',
  },
  {
    id: 'milestone',
    tone: 'serif',
    category: 'birthday',
    name: 'Golden Milestone',
    hint: 'Navy and gold, for big birthdays',
    painting: art('milestone'),
    inset: '36mm 22mm 46mm',
    headline: { en: 'Birthday Celebration', gu: 'જન્મદિવસની ઉજવણી', hi: 'जन्मदिन समारोह' },
    invite: { en: 'Please join us to celebrate', gu: 'ઉજવણીમાં જોડાવા હાર્દિક નિમંત્રણ', hi: 'उत्सव में शामिल होने का हार्दिक निमंत्रण' },
    deep: '#1c2a5c',
    ink: '#2a2c45',
    accent: '#a9761f',
  },
  {
    id: 'golden',
    tone: 'script',
    category: 'anniversary',
    name: 'Golden Roses',
    hint: 'Ivory roses and wedding rings',
    painting: art('golden'),
    inset: '48mm 22mm 54mm',
    headline: { en: 'Wedding Anniversary', gu: 'લગ્ન વર્ષગાંઠ', hi: 'विवाह वर्षगांठ' },
    invite: { en: 'You are warmly invited to celebrate', gu: 'ઉજવણી માટે આપને પ્રેમભર્યું નિમંત્રણ', hi: 'उत्सव के लिए आपको प्रेम भरा निमंत्रण' },
    deep: '#8a5a12',
    ink: '#4a3a24',
    accent: '#a9761f',
  },
  {
    id: 'silver',
    tone: 'script',
    category: 'anniversary',
    name: 'Silver Lilies',
    hint: 'Soft pink and rose-gold',
    painting: art('silver'),
    inset: '42mm 26mm 50mm',
    headline: { en: 'Wedding Anniversary', gu: 'લગ્ન વર્ષગાંઠ', hi: 'विवाह वर्षगांठ' },
    invite: { en: 'You are warmly invited to celebrate', gu: 'ઉજવણી માટે આપને પ્રેમભર્યું નિમંત્રણ', hi: 'उत्सव के लिए आपको प्रेम भरा निमंत्रण' },
    deep: '#9b4b6a',
    ink: '#4a3340',
    accent: '#b07a73',
  },
  {
    id: 'ribbon',
    tone: 'serif',
    category: 'opening',
    name: 'Red Ribbon',
    hint: 'Marigolds and a ribbon to cut',
    painting: art('ribbon'),
    inset: '46mm 20mm 46mm',
    headline: { en: 'Grand Opening', gu: 'ભવ્ય ઉદ્ઘાટન', hi: 'भव्य उद्घाटन' },
    invite: { en: 'With God’s blessings, you are invited to the opening of', gu: 'પ્રભુકૃપાથી, આપને ઉદ્ઘાટનમાં પધારવા નિમંત્રણ', hi: 'प्रभु कृपा से, उद्घाटन में पधारने का निमंत्रण' },
    deep: '#b3261e',
    ink: '#3d2a1a',
    accent: '#d97a12',
  },
  {
    id: 'deco',
    tone: 'serif',
    category: 'opening',
    name: 'Emerald Deco',
    hint: 'Modern green and gold',
    painting: art('deco'),
    inset: '38mm 22mm 40mm',
    headline: { en: 'Grand Opening', gu: 'ભવ્ય ઉદ્ઘાટન', hi: 'भव्य उद्घाटन' },
    invite: { en: 'You are invited to the launch of', gu: 'આપને શુભારંભમાં પધારવા નિમંત્રણ', hi: 'आपको शुभारंभ में पधारने का निमंत्रण' },
    deep: '#0f5a3c',
    ink: '#24352c',
    accent: '#a9761f',
  },
  {
    id: 'griha',
    tone: 'festive',
    category: 'griha',
    name: 'Kalash and Rangoli',
    hint: 'Mango toran and clay lamps',
    painting: art('griha'),
    inset: '40mm 14mm 56mm',
    headline: { en: 'Griha Pravesh', gu: 'ગૃહ પ્રવેશ', hi: 'गृह प्रवेश' },
    invite: { en: 'With God’s blessings, you are invited to our new home', gu: 'પ્રભુકૃપાથી, અમારા નવા ઘરના શુભ પ્રવેશમાં આપને નિમંત્રણ', hi: 'प्रभु कृपा से, हमारे नए घर के शुभ प्रवेश में आपको निमंत्रण' },
    deep: '#b3361a',
    ink: '#4a2a14',
    accent: '#c27a10',
  },
  {
    id: 'royal',
    tone: 'script',
    category: 'griha',
    name: 'Royal Palace',
    hint: 'Maroon and gold, Rajasthani style',
    painting: '/art/kankotri/royal-page.webp',
    inset: '20mm 16mm 48mm',
    headline: { en: 'Griha Pravesh', gu: 'ગૃહ પ્રવેશ', hi: 'गृह प्रवेश' },
    invite: { en: 'With God’s blessings, you are invited to our new home', gu: 'પ્રભુકૃપાથી, અમારા નવા ઘરના શુભ પ્રવેશમાં આપને નિમંત્રણ', hi: 'प्रभु कृपा से, हमारे नए घर के शुभ प्रवेश में आपको निमंत्रण' },
    deep: '#7d1220',
    ink: '#3d1510',
    accent: '#a9761f',
  },
  {
    id: 'godh',
    tone: 'festive',
    category: 'baby',
    name: 'Godh Bharai',
    hint: 'Marigold courtyard',
    painting: '/art/godh-bharai/courtyard.webp',
    inset: '38mm 14mm 34mm',
    panel: true,
    headline: { en: 'Godh Bharai', gu: 'ગોદ ભરાઈ', hi: 'गोद भराई' },
    invite: { en: 'Please bless the mother-to-be with your presence', gu: 'આપની ઉપસ્થિતિથી આશીર્વાદ આપવા પધારશો', hi: 'अपनी उपस्थिति से आशीर्वाद देने पधारें' },
    deep: '#b3361a',
    ink: '#4a2a14',
    accent: '#d97a12',
  },
  {
    id: 'naming',
    tone: 'script',
    category: 'baby',
    name: 'Soft Garden',
    hint: 'Pale flowers, for a naming ceremony',
    painting: '/art/kankotri/floral-page.webp',
    inset: '20mm 16mm 50mm',
    headline: { en: 'Naming Ceremony', gu: 'નામકરણ વિધિ', hi: 'नामकरण संस्कार' },
    invite: { en: 'Please come and bless our little one', gu: 'અમારા નાના બાળકને આશીર્વાદ આપવા પધારશો', hi: 'हमारे नन्हे बच्चे को आशीर्वाद देने पधारें' },
    deep: '#9c2f57',
    ink: '#2f4034',
    accent: '#6f8a5c',
  },
  {
    id: 'satsang',
    tone: 'festive',
    category: 'puja',
    name: 'Marigold and Lamps',
    hint: 'Saffron glow for katha and bhajan',
    painting: art('satsang'),
    inset: '36mm 22mm 60mm',
    headline: { en: 'Puja and Satsang', gu: 'પૂજા અને સત્સંગ', hi: 'पूजा और सत्संग' },
    invite: { en: 'You are invited with devotion to', gu: 'ભક્તિભાવ સાથે આપને નિમંત્રણ', hi: 'भक्ति भाव से आपको निमंत्रण' },
    deep: '#b3480e',
    ink: '#4a2a14',
    accent: '#c27a10',
  },
  {
    id: 'pichwai',
    tone: 'script',
    category: 'puja',
    name: 'Pichwai Lotus',
    hint: 'Midnight blue and gold lotus',
    painting: '/art/kankotri/pichwai-page.webp',
    inset: '30mm 16mm 34mm',
    headline: { en: 'Puja and Satsang', gu: 'પૂજા અને સત્સંગ', hi: 'पूजा और सत्संग' },
    invite: { en: 'You are invited with devotion to', gu: 'ભક્તિભાવ સાથે આપને નિમંત્રણ', hi: 'भक्ति भाव से आपको निमंत्रण' },
    deep: '#1b2a5e',
    ink: '#1d2442',
    accent: '#9a6a1c',
  },
  {
    id: 'party',
    tone: 'fun',
    category: 'party',
    name: 'Party Lights',
    hint: 'Plum, confetti and fairy lights',
    painting: art('party'),
    inset: '44mm 22mm 40mm',
    headline: { en: 'You are invited', gu: 'આપ સૌને નિમંત્રણ', hi: 'आप सभी को निमंत्रण' },
    invite: { en: 'Come and have a good time with us', gu: 'આવો, સાથે મળીને આનંદ કરીએ', hi: 'आइए, साथ मिलकर आनंद करें' },
    deep: '#7a1f6b',
    ink: '#33203a',
    accent: '#d9561c',
  },
];

export const findTemplate = (id: unknown) => templates.find((template) => template.id === id) ?? templates[0];

export const findCategory = (id: unknown) => categories.find((category) => category.id === id);

export const templatesOf = (category: CardCategoryId) => templates.filter((template) => template.category === category);

/** The small words every card uses. */
export const labels = {
  date: { en: 'Date', gu: 'તારીખ', hi: 'दिनांक' },
  time: { en: 'Time', gu: 'સમય', hi: 'समय' },
  venue: { en: 'Venue', gu: 'સ્થળ', hi: 'स्थान' },
  programme: { en: 'Programme', gu: 'કાર્યક્રમ', hi: 'कार्यक्रम' },
  contact: { en: 'Contact', gu: 'સંપર્ક', hi: 'संपर्क' },
  hosts: { en: 'Invited by', gu: 'નિમંત્રક', hi: 'निमंत्रक' },
  dress: { en: 'Dress code', gu: 'પોશાક', hi: 'पोशाक' },
} satisfies Record<string, Words>;
