// The sample invitations, in each language. The English ones live in their own files.
import { blessings, copy, type Language } from './copy';
import { findDesign } from './designs';
import { sampleBirthday } from './sample-birthday';
import { sampleShower } from './sample-shower';
import { sampleWedding } from './sample-wedding';
import type { BabyShowerInvitation, BirthdayInvitation, FamilyCard, Invitation, WeddingInvitation } from './types';

type Told = [when: string, title: string, text: string];

/** Keeps each chapter's painting and swaps its words. */
const retell = <Data extends Invitation>(data: Data, told: Told[]) =>
  data.story.map((chapter, i) => ({ ...chapter, when: told[i][0], title: told[i][1], text: told[i][2] }));

type Translated = { wedding: WeddingInvitation; birthday: BirthdayInvitation; shower: BabyShowerInvitation };

type Names = {
  wedding: {
    bride: [string, string];
    groom: [string, string];
    city: string;
    hosts: string;
    story: Told[];
    places: [place: string, dress: string][];
    captions: string[];
    venue: [string, string];
    /** Grandparents, village and mosal of the bride, then of the groom. */
    roots: [bride: [string, string, string], groom: [string, string, string]];
    card: FamilyCard;
  };
  birthday: { child: string; city: string; hosts: string; dress: string; story: Told[]; venue: [string, string] };
  shower: { mother: string; father: string; city: string; hosts: string; dress: string; story: Told[]; venue: [string, string]; card: FamilyCard };
};

const translate = (language: Language, words: Names): Translated => {
  const { wedding, birthday, shower } = words;
  const at = <Venue extends WeddingInvitation['venue']>(venue: Venue, [name, address]: [string, string]) => ({ ...venue, name, address });
  const person = ([name, family]: [string, string], [grandparents, home, mosal]: [string, string, string]) => ({
    name,
    family,
    grandparents,
    home,
    mosal,
  });
  return {
    wedding: {
      ...sampleWedding,
      language,
      blessing: blessings[language],
      bride: person(wedding.bride, wedding.roots[0]),
      groom: person(wedding.groom, wedding.roots[1]),
      card: wedding.card,
      city: wedding.city,
      hosts: wedding.hosts,
      story: retell(sampleWedding, wedding.story),
      events: sampleWedding.events.map((event, i) => ({
        ...event,
        name: copy[language].events[event.kind],
        place: wedding.places[i][0],
        dressCode: wedding.places[i][1],
      })),
      photos: wedding.captions.map((caption) => ({ caption })),
      venue: at(sampleWedding.venue, wedding.venue),
    },
    birthday: {
      ...sampleBirthday,
      language,
      child: birthday.child,
      city: birthday.city,
      hosts: birthday.hosts,
      dressCode: birthday.dress,
      story: retell(sampleBirthday, birthday.story),
      venue: at(sampleBirthday.venue, birthday.venue),
    },
    shower: {
      ...sampleShower,
      language,
      blessing: blessings[language],
      card: shower.card,
      mother: shower.mother,
      father: shower.father,
      city: shower.city,
      hosts: shower.hosts,
      dressCode: shower.dress,
      story: retell(sampleShower, shower.story),
      venue: at(sampleShower.venue, shower.venue),
    },
  };
};

const gu = translate('gu', {
  wedding: {
    bride: ['મીરા', 'શ્રીમતી કવિતાબેન અને શ્રી રાજેશભાઈ શર્માની સુપુત્રી'],
    groom: ['આરવ', 'શ્રીમતી સુનીતાબેન અને શ્રી મહેશભાઈ મહેતાના સુપુત્ર'],
    city: 'ઉદયપુર',
    hosts: 'શર્મા અને મહેતા પરિવાર',
    story: [
      ['ચોમાસું 2022', 'એક છત્રી, બે અજાણ્યા', 'લાઇબ્રેરીની બહાર અચાનક વરસાદ. આરવ પાસે છત્રી હતી, અને મીરાને ક્યાંક પહોંચવું હતું.'],
      ['શિયાળો 2023', 'ખૂટે નહીં એવી ચા', 'એક કપ રોજની સાંજની ટેવ બની ગયો. ચાવાળા કાકા બે ગ્લાસ અલગ રાખવા લાગ્યા.'],
      ['દિવાળી 2025', 'એ સવાલ', 'દીવાથી ઝગમગતી અગાશી પર, ધ્રૂજતા હાથે એણે પૂછ્યું. સવાલ પૂરો થાય તે પહેલાં જ હા.'],
      ['ફેબ્રુઆરી 2027', 'સાત પગલાં સાથે', 'અને હવે અમે ઇચ્છીએ છીએ કે એ ઘડીએ આપ અમારી સાથે હો.'],
    ],
    places: [
      ['કમળ ચોક', 'લીલા રંગનાં કપડાં'],
      ['ગલગોટા લૉન', 'પીળા રંગનાં કપડાં'],
      ['દરબાર હૉલ', 'ગરબે ઘૂમવા તૈયાર'],
      ['સરોવર મંડપ', 'પરંપરાગત'],
      ['ચાંદની અગાશી', 'સાંજના ઔપચારિક'],
    ],
    captions: ['પહેલો વરસાદ', 'અમારી ચાની જગ્યા', 'એ હા', 'સગાઈનો દિવસ'],
    venue: ['નીલકમલ પેલેસ ગાર્ડન', 'લેક રોડ, ઉદયપુર, રાજસ્થાન'],
    roots: [
      ['શ્રીમતી શાંતાબેન અને શ્રી મોહનલાલ શર્મા', 'જયપુર', 'શ્રી દિનેશભાઈ જોષી, અજમેર'],
      ['શ્રીમતી કમળાબેન અને શ્રી હરિલાલ મહેતા', 'અમદાવાદ', 'શ્રી પ્રકાશભાઈ શાહ, સુરત'],
    ],
    card: {
      deity: 'અંબે માતાજી',
      tithi: 'વિક્રમ સંવત ૨૦૮૩, મહા સુદ છઠ્ઠ',
      inviters: ['શ્રી રાજેશભાઈ શર્મા', 'શ્રીમતી કવિતાબેન શર્મા', 'શ્રી મહેશભાઈ મહેતા', 'શ્રીમતી સુનીતાબેન મહેતા'],
      welcomers: ['રોહન શર્મા', 'નેહા શર્મા', 'કુણાલ મહેતા', 'પૂજા મહેતા'],
      children: ['વિવાન', 'અનાયા'],
      tahuko: 'અમારા કાકા અને ફોઈના લગ્નમાં જરૂર જરૂર આવજો!',
      contacts: ['રાજેશભાઈ - 00000 00000', 'મહેશભાઈ - 00000 00000'],
      memory: ['સ્વ. શ્રી મોહનલાલ શર્મા'],
      noGifts: true,
    },
  },
  birthday: {
    child: 'આન્યા',
    city: 'અમદાવાદ',
    hosts: 'પ્રિયા અને રાહુલ પટેલ',
    dress: 'રંગબેરંગી કપડાં',
    story: [
      ['પહેલો દિવસ', 'કેમ છો, દુનિયા', 'નાનકડી, ઊંઘણશી, અને ઘરની સૌથી મોટી બોસ.'],
      ['3 મહિના', 'પહેલું સ્મિત', 'એક ખિલખિલાટ, ને કોઈની નજર હટે નહીં.'],
      ['1 વર્ષ', 'પહેલાં પગલાં', 'ત્રણ ડગમગતાં પગલાં, ને સીધી પપ્પાની બાથમાં.'],
      ['આજે', 'રમત જ રમત', 'પરપોટા, ચિત્રો અને નાસ્તા પહેલાં સો સવાલ.'],
    ],
    venue: ['લિટલ ઓક પાર્ટી લૉન', 'સિંધુ ભવન રોડ, અમદાવાદ'],
  },
  shower: {
    mother: 'રિદ્ધિ',
    father: 'હર્ષ',
    city: 'વડોદરા',
    hosts: 'શાહ અને દેસાઈ પરિવાર',
    dress: 'લીલા રંગનાં કપડાં',
    story: [
      ['પહેલો મહિનો', 'ખુશીના સમાચાર', 'ટેબલ પર બે નાનકડી મોજડી, ને સૌની આંખ ભીની.'],
      ['ચોથો મહિનો', 'ઓરડો સજ્યો', 'હર્ષે તારા દોર્યા. રિદ્ધિએ નાનાં નાનાં કપડાં વાળ્યાં.'],
      ['સાતમો મહિનો', 'બગીચામાં ધીમી લટાર', 'રોજ સાંજે મોગરા વચ્ચે એક આંટો વધારે.'],
      ['હવે', 'ઘોડિયા પાસે રાહ', 'ઘોડિયું તૈયાર છે. બસ આપના આશીર્વાદ જોઈએ.'],
    ],
    venue: ['આનંદ વાટિકા હૉલ', 'જૂનો પાદરા રોડ, વડોદરા'],
    card: { inviters: ['શાહ પરિવાર', 'દેસાઈ પરિવાર'], children: ['વિવાન', 'અનાયા'], contacts: ['હર્ષ - 00000 00000'] },
  },
});

const hi = translate('hi', {
  wedding: {
    bride: ['मीरा', 'श्रीमती कविता एवं श्री राजेश शर्मा की सुपुत्री'],
    groom: ['आरव', 'श्रीमती सुनीता एवं श्री महेश मेहता के सुपुत्र'],
    city: 'उदयपुर',
    hosts: 'शर्मा एवं मेहता परिवार',
    story: [
      ['मानसून 2022', 'एक छाता, दो अजनबी', 'पुस्तकालय के बाहर अचानक बारिश। आरव के पास छाता था, और मीरा को कहीं पहुँचना था।'],
      ['सर्दी 2023', 'कभी ख़त्म न होने वाली चाय', 'एक प्याली रोज़ की शाम की आदत बन गई। चायवाले भैया दो गिलास अलग रखने लगे।'],
      ['दीवाली 2025', 'वह सवाल', 'दीयों से सजी छत पर, काँपते हाथों से उसने पूछा। सवाल पूरा होने से पहले ही हाँ।'],
      ['फ़रवरी 2027', 'सात कदम साथ', 'और अब हम चाहते हैं कि उस घड़ी आप हमारे साथ हों।'],
    ],
    places: [
      ['कमल चौक', 'हरे रंग के कपड़े'],
      ['गेंदा लॉन', 'पीले रंग के कपड़े'],
      ['दरबार हॉल', 'नाचने को तैयार'],
      ['झील मंडप', 'पारंपरिक'],
      ['चाँदनी छत', 'शाम की औपचारिक'],
    ],
    captions: ['पहली बारिश', 'हमारा चाय का कोना', 'वह हाँ', 'सगाई का दिन'],
    venue: ['नीलकमल पैलेस गार्डन', 'लेक रोड, उदयपुर, राजस्थान'],
    roots: [
      ['श्रीमती शांता एवं श्री मोहनलाल शर्मा', 'जयपुर', 'श्री दिनेश जोशी, अजमेर'],
      ['श्रीमती कमला एवं श्री हरिलाल मेहता', 'अहमदाबाद', 'श्री प्रकाश शाह, सूरत'],
    ],
    card: {
      deity: 'अंबे माता',
      tithi: 'विक्रम संवत 2083, माघ शुक्ल षष्ठी',
      inviters: ['श्री राजेश शर्मा', 'श्रीमती कविता शर्मा', 'श्री महेश मेहता', 'श्रीमती सुनीता मेहता'],
      welcomers: ['रोहन शर्मा', 'नेहा शर्मा', 'कुणाल मेहता', 'पूजा मेहता'],
      children: ['विवान', 'अनाया'],
      contacts: ['राजेश जी - 00000 00000', 'महेश जी - 00000 00000'],
      memory: ['स्व. श्री मोहनलाल शर्मा'],
      noGifts: true,
    },
  },
  birthday: {
    child: 'आन्या',
    city: 'अहमदाबाद',
    hosts: 'प्रिया और राहुल पटेल',
    dress: 'रंग-बिरंगे कपड़े',
    story: [
      ['पहला दिन', 'नमस्ते, दुनिया', 'नन्ही, उनींदी, और घर की सबसे बड़ी बॉस।'],
      ['3 महीने', 'पहली मुस्कान', 'एक खिलखिलाहट, और कोई नज़र न हटा सका।'],
      ['1 साल', 'पहले कदम', 'तीन डगमगाते कदम, और सीधे पापा की बाँहों में।'],
      ['आज', 'खेल ही खेल', 'बुलबुले, चित्र और नाश्ते से पहले सौ सवाल।'],
    ],
    venue: ['लिटिल ओक पार्टी लॉन', 'सिंधु भवन रोड, अहमदाबाद'],
  },
  shower: {
    mother: 'रिद्धि',
    father: 'हर्ष',
    city: 'वडोदरा',
    hosts: 'शाह एवं देसाई परिवार',
    dress: 'हरे रंग के कपड़े',
    story: [
      ['पहला महीना', 'खुशखबरी', 'मेज़ पर दो नन्हे मोज़े, और हर आँख नम।'],
      ['चौथा महीना', 'कमरा सजने लगा', 'हर्ष ने तारे बनाए। रिद्धि ने नन्हे कपड़े सहेजे।'],
      ['सातवाँ महीना', 'बगिया की धीमी सैर', 'हर शाम मोगरे के बीच एक चक्कर और।'],
      ['अब', 'पालने के पास इंतज़ार', 'पालना तैयार है। बस आपका आशीर्वाद चाहिए।'],
    ],
    venue: ['आनंद वाटिका हॉल', 'ओल्ड पादरा रोड, वडोदरा'],
    card: { inviters: ['शाह परिवार', 'देसाई परिवार'], children: ['विवान', 'अनाया'], contacts: ['हर्ष - 00000 00000'] },
  },
});

const samples: Record<Language, Translated> = {
  en: { wedding: sampleWedding, birthday: sampleBirthday, shower: sampleShower },
  gu,
  hi,
};

export const sampleFor = (design: string, language: Language): Invitation => {
  const { wedding, birthday, shower } = samples[language];
  if (design === birthday.design) return birthday;
  if (design === shower.design) return shower;
  return { ...wedding, design: findDesign(design).id };
};
