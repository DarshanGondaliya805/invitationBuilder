// A free converter from English letters to Gujarati or Hindi. It runs in the browser: no text is sent anywhere.
// Common names, surnames, places and venue words come from a list, so they are spelt the way families write them.
// Anything else is sounded out letter by letter. The result is a good first draft that the customer should check.

export type Script = 'gu' | 'hi';

/** Gujarati letters sit exactly 0x180 after the Devanagari ones, so one table serves both. */
const toGujarati = (text: string) =>
  [...text].map((char) => {
    const code = char.codePointAt(0)!;
    return code >= 0x0900 && code <= 0x097f && code !== 0x0964 && code !== 0x0965 ? String.fromCodePoint(code + 0x180) : char;
  }).join('');

/** Words spelt differently in the two languages: [Gujarati, Hindi]. */
const different: Record<string, [string, string]> = {
  and: ['અને', 'और'],
  with: ['સાથે', 'के साथ'],
  village: ['ગામ', 'गाँव'],
  gam: ['ગામ', 'गाँव'],
  gaam: ['ગામ', 'गाँव'],
  near: ['પાસે', 'के पास'],
  district: ['જિલ્લો', 'जिला'],
  late: ['સ્વ.', 'स्व.'],
  at: ['ખાતે', 'में'],
  mehta: ['મહેતા', 'मेहता'],
  on: ['', ''],
  of: ['', ''],
  the: ['', ''],
};

/** Written once in Devanagari; Gujarati is made from it. */
const common: Record<string, string> = {
  // titles and relations
  shri: 'श्री', shree: 'श्री', smt: 'श्रीमती', shrimati: 'श्रीमती', sau: 'सौ', chi: 'चि.', ayu: 'आयु.', kumari: 'कुमारी', dr: 'डॉ.',
  bhai: 'भाई', ben: 'बेन', behen: 'बेन', kaka: 'काका', kaki: 'काकी', mama: 'मामा', mami: 'मामी', dada: 'दादा', dadi: 'दादी',
  nana: 'नाना', nani: 'नानी', fua: 'फूफा', foi: 'फोई', son: 'सुपुत्र', daughter: 'सुपुत्री', family: 'परिवार', families: 'परिवार',
  parivar: 'परिवार', grandson: 'पौत्र', granddaughter: 'पौत्री',
  // gods
  ganesh: 'गणेश', ganpati: 'गणपति', ambe: 'अंबे', amba: 'अंबा', maa: 'माँ', mata: 'माता', mataji: 'माताजी', khodiyar: 'खोडियार', krishna: 'कृष्ण', ram: 'राम',
  sita: 'सीता', shiva: 'शिव', hanuman: 'हनुमान', laxmi: 'लक्ष्मी', lakshmi: 'लक्ष्मी', saraswati: 'सरस्वती', dwarkadhish: 'द्वारकाधीश',
  somnath: 'सोमनाथ', umiya: 'उमिया', ashapura: 'आशापुरा', chamunda: 'चामुंडा', randal: 'रांदल', bahuchar: 'बहुचर', meldi: 'मेलडी',
  // places and venue words
  road: 'रोड', street: 'स्ट्रीट', society: 'सोसायटी', nagar: 'नगर', park: 'पार्क', hall: 'हॉल', party: 'पार्टी', plot: 'प्लॉट',
  banquet: 'बैंक्वेट', resort: 'रिसॉर्ट', farm: 'फार्म', house: 'हाउस', wadi: 'वाडी', bhavan: 'भवन', mandir: 'मंदिर', temple: 'टेम्पल',
  garden: 'गार्डन', club: 'क्लब', palace: 'पैलेस', lawn: 'लॉन', marriage: 'मैरिज', home: 'होम', residence: 'रेसिडेंस', taluka: 'तालुका',
  ahmedabad: 'अहमदाबाद', surat: 'सूरत', vadodara: 'वडोदरा', baroda: 'बड़ौदा', rajkot: 'राजकोट', bhavnagar: 'भावनगर', jamnagar: 'जामनगर',
  gandhinagar: 'गांधीनगर', junagadh: 'जूनागढ', nadiad: 'नडियाद', mehsana: 'मेहसाणा', morbi: 'मोरबी', bharuch: 'भरूच', navsari: 'नवसारी',
  valsad: 'वलसाड', bhuj: 'भुज', gandhidham: 'गांधीधाम', porbandar: 'पोरबंदर', amreli: 'अमरेली', palanpur: 'पालनपुर', patan: 'पाटण',
  himmatnagar: 'हिम्मतनगर', mumbai: 'मुंबई', pune: 'पुणे', delhi: 'दिल्ली', jaipur: 'जयपुर', udaipur: 'उदयपुर', gujarat: 'गुजरात',
  sunrise: 'सनराइज', royal: 'रॉयल', grand: 'ग्रैंड', green: 'ग्रीन', heritage: 'हेरिटेज', orchid: 'ऑर्किड', pearl: 'पर्ल', lotus: 'लोटस',
  crystal: 'क्रिस्टल', star: 'स्टार', imperial: 'इम्पीरियल', vatika: 'वाटिका', avenue: 'एवेन्यू', residency: 'रेजीडेंसी', heights: 'हाइट्स',
  complex: 'कॉम्प्लेक्स', centre: 'सेंटर', center: 'सेंटर', city: 'सिटी', vesu: 'वेसु', adajan: 'अडाजण', vapi: 'वापी', anand: 'आनंद', kutch: 'कच्छ', mandvi: 'मांडवी', botad: 'बोटाद', surendranagar: 'सुरेन्द्रनगर', godhra: 'गोधरा',
  // women
  aarti: 'आरती', aditi: 'अदिति', aishwarya: 'ऐश्वर्या', ananya: 'अनन्या', anjali: 'अंजलि', ankita: 'अंकिता', archana: 'अर्चना', asha: 'आशा',
  bhavna: 'भावना', bhumi: 'भूमि', bhoomi: 'भूमि', binal: 'बिनल', charmi: 'चार्मी', dhara: 'धारा', dhruvi: 'ध्रुवी', dhwani: 'ध्वनि',
  dipali: 'दीपाली', divya: 'दिव्या', disha: 'दिशा', drashti: 'दृष्टि', falguni: 'फाल्गुनी', foram: 'फोरम', gauri: 'गौरी', hetal: 'हेतल',
  hina: 'हिना', hiral: 'हीरल', isha: 'ईशा', janvi: 'जान्हवी', jigna: 'जिज्ञा', jinal: 'जिनल', kajal: 'काजल', kavita: 'कविता',
  khushbu: 'खुशबू', khushi: 'खुशी', kinjal: 'किंजल', komal: 'कोमल', krisha: 'कृषा', krupa: 'कृपा', kruti: 'कृति', krina: 'क्रिना',
  lata: 'लता', mansi: 'मानसी', mayuri: 'मयूरी', meera: 'मीरा', mira: 'मीरा', mital: 'मितल', monika: 'मोनिका', neha: 'नेहा', nidhi: 'निधि',
  nikita: 'निकिता', nirali: 'निराली', nisha: 'निशा', payal: 'पायल', pinal: 'पिनल', pooja: 'पूजा', puja: 'पूजा', prachi: 'प्राची',
  pragya: 'प्रज्ञा', pratiksha: 'प्रतीक्षा', priya: 'प्रिया', priyanka: 'प्रियंका', purvi: 'पूर्वी', rashmi: 'रश्मि', riddhi: 'रिद्धि',
  riya: 'रिया', ruchi: 'रुचि', rupal: 'रूपल', rutvi: 'ऋत्वी', saloni: 'सलोनी', sapna: 'सपना', shital: 'शीतल', shraddha: 'श्रद्धा',
  shruti: 'श्रुति', shweta: 'श्वेता', smita: 'स्मिता', sneha: 'स्नेहा', sonal: 'सोनल', sonam: 'सोनम', swati: 'स्वाति', tanvi: 'तन्वी',
  trupti: 'तृप्ति', urvi: 'उर्वी', vaishali: 'वैशाली', vaishnavi: 'वैष्णवी', vanshika: 'वंशिका', vidhi: 'विधि', yashvi: 'यशवी',
  zalak: 'झलक', rekha: 'रेखा', sunita: 'सुनीता', sangita: 'संगीता', geeta: 'गीता', usha: 'उषा', jyoti: 'ज्योति', madhuri: 'माधुरी',
  // men
  aarav: 'आरव', abhishek: 'अभिषेक', aditya: 'आदित्य', ajay: 'अजय', akash: 'आकाश', amit: 'अमित', anil: 'अनिल', ankit: 'अंकित',
  ankur: 'अंकुर', arjun: 'अर्जुन', arvind: 'अरविंद', ashish: 'आशीष', ashok: 'अशोक', bharat: 'भरत', bhargav: 'भार्गव', bhavesh: 'भावेश',
  bipin: 'बिपिन', chetan: 'चेतन', chirag: 'चिराग', darshan: 'दर्शन', darshil: 'दर्शिल', deep: 'दीप', deepak: 'दीपक', dev: 'देव',
  dhaval: 'धवल', dharmesh: 'धर्मेश', dhruv: 'ध्रुव', dilip: 'दिलीप', dinesh: 'दिनेश', dipesh: 'दीपेश', divyesh: 'दिव्येश',
  ganeshbhai: 'गणेशभाई', gaurav: 'गौरव', girish: 'गिरीश', gunvant: 'गुणवंत', hardik: 'हार्दिक', harsh: 'हर्ष', harshad: 'हर्षद',
  hasmukh: 'हसमुख', hemal: 'हेमल', hemant: 'हेमंत', hiren: 'हिरेन', hitesh: 'हितेश', ishan: 'ईशान', jagdish: 'जगदीश', jaimin: 'जैमिन',
  jainam: 'जैनम', jatin: 'जतिन', jay: 'जय', jayesh: 'जयेश', jignesh: 'जिग्नेश', jitendra: 'जितेन्द्र', kalpesh: 'कल्पेश', karan: 'करण',
  ketan: 'केतन', keval: 'केवल', kirtan: 'कीर्तन', kishor: 'किशोर', krunal: 'कृणाल', kunal: 'कुणाल', mahesh: 'महेश', manan: 'मनन',
  manish: 'मनीष', mansukh: 'मनसुख', mayur: 'मयूर', mehul: 'मेहुल', milan: 'मिलन', mitesh: 'मितेश', mitul: 'मितुल', mohan: 'मोहन',
  mukesh: 'मुकेश', narendra: 'नरेन्द्र', naresh: 'नरेश', natvar: 'नटवर', nayan: 'नयन', neel: 'नील', nikhil: 'निखिल', nilesh: 'नीलेश',
  nirav: 'निरव', om: 'ओम', pankaj: 'पंकज', parth: 'पार्थ', pavan: 'पवन', piyush: 'पीयूष', prakash: 'प्रकाश', pranav: 'प्रणव',
  prashant: 'प्रशांत', pratap: 'प्रताप', pratik: 'प्रतीक', praful: 'प्रफुल्ल', pravin: 'प्रवीण', rahul: 'राहुल', raj: 'राज', rajesh: 'राजेश',
  rajendra: 'राजेन्द्र', rakesh: 'राकेश', ramesh: 'रमेश', rasik: 'रसिक', ratilal: 'रतिलाल', ravi: 'रवि', rohit: 'रोहित', rushabh: 'ऋषभ',
  sachin: 'सचिन', sagar: 'सागर', sandip: 'संदीप', sandeep: 'संदीप', sanjay: 'संजय', shailesh: 'शैलेश', shiv: 'शिव', siddharth: 'सिद्धार्थ',
  smit: 'स्मित', suresh: 'सुरेश', tirth: 'तीर्थ', tushar: 'तुषार', umesh: 'उमेश', utsav: 'उत्सव', vasant: 'वसंत', vijay: 'विजय',
  vikram: 'विक्रम', vimal: 'विमल', vinay: 'विनय', vinod: 'विनोद', vipul: 'विपुल', viraj: 'विराज', vishal: 'विशाल', vivek: 'विवेक',
  yash: 'यश', yogesh: 'योगेश', kantilal: 'कांतिलाल', manoj: 'मनोज', rajiv: 'राजीव', sunil: 'सुनील',
  // surnames
  patel: 'पटेल', shah: 'शाह', desai: 'देसाई', joshi: 'जोशी', sharma: 'शर्मा', trivedi: 'त्रिवेदी', dave: 'दवे',
  bhatt: 'भट्ट', pandya: 'पंड्या', parmar: 'परमार', solanki: 'सोलंकी', chauhan: 'चौहान', rathod: 'राठोड', jadeja: 'जाडेजा', vyas: 'व्यास',
  thakkar: 'ठक्कर', thakor: 'ठाकोर', modi: 'मोदी', gandhi: 'गांधी', zaveri: 'झवेरी', soni: 'सोनी', panchal: 'पांचाल', prajapati: 'प्रजापति',
  gajjar: 'गज्जर', amin: 'अमीन', kothari: 'कोठारी', doshi: 'दोशी', parekh: 'पारेख', vora: 'वोरा', sheth: 'शेठ', chokshi: 'चोक्सी',
  dalal: 'दलाल', raval: 'रावल', brahmbhatt: 'ब्रह्मभट्ट', bhavsar: 'भावसार', suthar: 'सुथार', barot: 'बारोट', makwana: 'मकवाणा',
  chavda: 'चावडा', vaghela: 'वाघेला', zala: 'झाला', gohil: 'गोहिल', rabari: 'रबारी', ahir: 'अहीर', kapadia: 'कापडिया', nayak: 'नायक',
  mistry: 'मिस्त्री', lakhani: 'लाखाणी', savaliya: 'सावलिया', kheni: 'खेनी', vaghani: 'वाघाणी', dhameliya: 'धामेलिया', sojitra: 'सोजित्रा',
  ghelani: 'घेलाणी', gadhiya: 'गढिया', bhuva: 'भुवा', tank: 'टांक', agrawal: 'अग्रवाल', gupta: 'गुप्ता', verma: 'वर्मा', yadav: 'यादव',
  kumar: 'कुमार', singh: 'सिंह', sinh: 'सिंह', lal: 'लाल', rana: 'राणा', jani: 'जानी', vasava: 'वसावा', dholakia: 'ढोलकिया', kanani: 'कानाणी',
};

// Typing a name with a word of respect stuck on the end is normal: Rajeshbhai, Kavitaben.
const endings: Record<string, string> = { bhai: 'भाई', ben: 'बेन', behen: 'बेन', kumar: 'कुमार', sinh: 'सिंह', singh: 'सिंह', lal: 'लाल' };

const consonants: [string, string][] = [
  ['ksh', 'क्ष'], ['chh', 'छ'], ['gny', 'ज्ञ'], ['kh', 'ख'], ['gh', 'घ'], ['ch', 'च'], ['jh', 'झ'], ['th', 'थ'], ['dh', 'ध'],
  ['ph', 'फ'], ['bh', 'भ'], ['sh', 'श'], ['gn', 'ज्ञ'], ['gy', 'ज्ञ'],
  ['k', 'क'], ['g', 'ग'], ['c', 'क'], ['j', 'ज'], ['t', 'त'], ['d', 'द'], ['n', 'न'], ['p', 'प'], ['b', 'ब'], ['m', 'म'],
  ['y', 'य'], ['r', 'र'], ['l', 'ल'], ['v', 'व'], ['w', 'व'], ['s', 'स'], ['h', 'ह'], ['f', 'फ'], ['z', 'ज'], ['q', 'क'], ['x', 'क्स'],
];

/** [independent letter, sign after a consonant] */
const vowels: [string, string, string][] = [
  ['aa', 'आ', 'ा'], ['ai', 'ऐ', 'ै'], ['au', 'औ', 'ौ'], ['ee', 'ई', 'ी'], ['ii', 'ई', 'ी'], ['oo', 'ऊ', 'ू'], ['uu', 'ऊ', 'ू'],
  ['ou', 'औ', 'ौ'], ['a', 'अ', ''], ['i', 'इ', 'ि'], ['u', 'उ', 'ु'], ['e', 'ए', 'े'], ['o', 'ओ', 'ो'],
];

const starters = 'kgcjtdpbsfzx';

/** Sounds a word out letter by letter. Written in Devanagari. */
const sound = (word: string) => {
  let out = '';
  let open = false; // the last letter was a consonant that has no vowel yet
  for (let i = 0; i < word.length; ) {
    const rest = word.slice(i);
    const consonant = consonants.find(([latin]) => rest.startsWith(latin));
    if (consonant) {
      const [latin, letter] = consonant;
      const next = word[i + latin.length];
      // A nasal before a hard consonant is written as a dot: Sandeep, Mandir.
      if ((latin === 'n' || latin === 'm') && !open && out && next && starters.includes(next)) {
        out += 'ं';
        i += latin.length;
        continue;
      }
      out += (open ? '्' : '') + letter;
      open = true;
      i += latin.length;
      continue;
    }
    const vowel = vowels.find(([latin]) => rest.startsWith(latin));
    if (!vowel) {
      i += 1;
      continue;
    }
    const [latin, letter, sign] = vowel;
    const last = i + latin.length >= word.length;
    // A short "a" inside a word is silent, and at the end of a word it is long: Kavita, Priya.
    // At the end of a word "a" and "i" are long: Kavita, Priya, Mansi.
    const finalSign = last && (latin === 'a' ? 'ा' : latin === 'i' ? 'ी' : '');
    out += open ? finalSign || sign : letter;
    open = false;
    i += latin.length;
  }
  return out;
};

const lookup = (word: string, script: Script) => {
  const key = word.toLowerCase();
  if (key in different) return different[key][script === 'gu' ? 0 : 1];
  const found = common[key];
  if (found) return found;
  for (const [ending, mark] of Object.entries(endings)) {
    const head = key.slice(0, -ending.length);
    if (key.endsWith(ending) && head.length > 1) return (common[head] ?? sound(head)) + mark;
  }
  return sound(key);
};

/** True when there is something left to convert. */
export const hasLatin = (text: string) => /[A-Za-z]/.test(text);

const convert = (text: string, script: Script) => {
  const made = text
    .replace(/(smt|shri|shree|sau|dr)\./gi, '$1')
    .replace(/[A-Za-z]+/g, (word) => lookup(word, script))
    .replace(/\s{2,}/g, ' ')
    .replace(/\s+([,.])/g, '$1')
    .trim();
  return script === 'gu' ? toGujarati(made) : made;
};

/** Times such as "5:30 pm" stay as they are: only the words around them change. */
export const transliterate = (text: string, script: Script) =>
  text
    .split(/(\d{1,2}(?:[:.]\d{2})?\s*(?:am|pm)(?![a-z]))/gi)
    .map((part, index) => {
      if (index % 2) return part;
      const [, before, middle, after] = part.match(/^(\s*)([\s\S]*?)(\s*)$/)!;
      return before + convert(middle, script) + after;
    })
    .join('')
    .trim();
