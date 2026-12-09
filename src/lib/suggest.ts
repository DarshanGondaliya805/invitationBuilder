import type { Language } from '@/invitations/copy';

/** One tap-to-use idea for a form field, in each language the card can be written in. */
export type Suggestion = Record<Language, string>;

const same = (text: string): Suggestion => ({ en: text, gu: text, hi: text });

/** The ideas shown under a field while the customer fills in the PDF form. */
export const suggestions = {
  blessing: [
    { en: '॥ Shree Ganeshay Namah ॥', gu: '॥ શ્રી ગણેશાય નમઃ ॥', hi: '॥ श्री गणेशाय नमः ॥' },
    { en: '॥ Jai Shree Krishna ॥', gu: '॥ જય શ્રી કૃષ્ણ ॥', hi: '॥ जय श्री कृष्ण ॥' },
    same('॥ ૐ ॥'),
  ],
  deity: [
    { en: 'Ambe Mataji', gu: 'અંબે માતાજી', hi: 'अंबे माताजी' },
    { en: 'Khodiyar Mataji', gu: 'ખોડિયાર માતાજી', hi: 'खोडियार माताजी' },
    { en: 'Umiya Mataji', gu: 'ઉમિયા માતાજી', hi: 'उमिया माताजी' },
    { en: 'Ashapura Mataji', gu: 'આશાપુરા માતાજી', hi: 'आशापुरा माताजी' },
    { en: 'Chamunda Mataji', gu: 'ચામુંડા માતાજી', hi: 'चामुंडा माताजी' },
    { en: 'Randal Mataji', gu: 'રાંદલ માતાજી', hi: 'रांदल माताजी' },
  ],
  tithi: [
    {
      en: 'Vikram Samvat 2083, Maha Sud 5, Friday',
      gu: 'વિ.સં. ૨૦૮૩, મહા સુદ પાંચમ, શુક્રવાર',
      hi: 'विक्रम संवत 2083, माघ शुक्ल पंचमी, शुक्रवार',
    },
  ],
  dress: [
    { en: 'Traditional', gu: 'પરંપરાગત', hi: 'पारंपरिक' },
    { en: 'Ethnic wear', gu: 'એથનિક વેર', hi: 'एथनिक वेश' },
    { en: 'Indo-western', gu: 'ઇન્ડો-વેસ્ટર્ન', hi: 'इंडो-वेस्टर्न' },
    { en: 'Pastel colours', gu: 'પેસ્ટલ રંગો', hi: 'पेस्टल रंग' },
  ],
  tahuko: [
    {
      en: 'Please, please come to my uncle’s wedding!',
      gu: 'મારા કાકાના લગ્નમાં જરૂર જરૂર આવજો!',
      hi: 'मेरे चाचा की शादी में ज़रूर ज़रूर आना!',
    },
    {
      en: 'Please come to my sister’s wedding!',
      gu: 'મારી દીદીના લગ્નમાં જરૂર આવજો!',
      hi: 'मेरी दीदी की शादी में ज़रूर आना!',
    },
  ],
  welcomers: [
    { en: 'All relatives and friends', gu: 'સમસ્ત સગાંસંબંધીઓ અને મિત્રમંડળ', hi: 'समस्त रिश्तेदार एवं मित्रगण' },
  ],
} satisfies Record<string, Suggestion[]>;
