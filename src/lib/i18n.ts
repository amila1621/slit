import { Language } from '@/types/database';

export const languages = {
  fi: 'Suomi',
  en: 'English',
  sv: 'Svenska'
} as const;

export const defaultLanguage: Language = 'EN';

export function getLanguageFromCode(code: string): Language {
  const upperCode = code.toUpperCase() as Language;
  return ['FI', 'EN', 'SV'].includes(upperCode) ? upperCode : defaultLanguage;
}

// Basic translations for the initial setup
export const translations = {
  FI: {
    // Navigation
    'nav.home': 'Etusivu',
    'nav.services': 'Palvelut',
    'nav.method': 'Metodimme',
    'nav.stories': 'Tarinat',
    'nav.about': 'Tietoa',
    'nav.contact': 'Yhteystiedot',
    
    // Common
    'common.loading': 'Ladataan...',
    'common.save': 'Tallenna',
    'common.cancel': 'Peruuta',
    'common.edit': 'Muokkaa',
    'common.delete': 'Poista',
    'common.back': 'Takaisin',
    'common.next': 'Seuraava',
    'common.previous': 'Edellinen',
    
    // Homepage
    'home.hero.title': 'Jokaisella yrityksellä on tarina, joka ansaitsee tulla kerrotuksi. Jokaisella asiakkaalla on tarve, joka ansaitsee tulla ratkaistuksi.',
    'home.hero.title.highlight': 'Me yhdistämme heidät.',
    'home.hero.subtitle': 'Suomalainen digitaalinen toimisto, jossa ohjelmistokehitys kohtaa tarinankerronnan',
    'home.hero.description': 'Muutamme yksityisyrittäjät ja pienet yritykset digitaalisiksi johtajiksi',
    'home.hero.cta': 'Yhdistä',
    'home.hero.cta.connected': 'Yhdistetty',
    'home.hero.trust': 'Luotettu 50+ suomalaisyrityksen toimesta',
    
    // Forms
    'form.name': 'Nimi',
    'form.email': 'Sähköposti',
    'form.phone': 'Puhelin',
    'form.company': 'Yritys',
    'form.message': 'Viesti',
    'form.submit': 'Lähetä',
    
    // Contact Page
    'contact.page.description': 'Ota yhteyttä Connectiin digitaalisen muutoksen tarpeisiisi',
    'contact.hero.title': 'Ota yhteyttä',
    'contact.hero.subtitle': 'Valmis muuttamaan liiketoimintaasi aidolla tarinankerronnalla ja teknisellä huippuosaamisella?',
    'contact.form.title': 'Lähetä meille viesti',
    'contact.form.success': 'Kiitos! Otamme sinuun yhteyttä pian.',
    'contact.form.error': 'Jotain meni pieleen. Yritä uudelleen.',
    'contact.form.send_another': 'Lähetä toinen viesti',
    'contact.consultation.title': 'Ilmainen 30 minuutin konsultaatio',
    'contact.consultation.description': 'Jokainen projekti alkaa tarinasi ymmärtämisestä.',
    'contact.consultation.item1': 'Liiketarinan arviointi',
    'contact.consultation.item2': 'Markkinamahdollisuuksien katsaus',
    'contact.consultation.item3': 'Henkilökohtaiset suositukset',
    'contact.info.title': 'Yhteystiedot',
    'contact.info.email': 'hello@connect.fi',
    'contact.info.phone': '+358 50 123 4567',
    'contact.info.address': 'Helsinki, Suomi',
    'contact.hours.title': 'Aukioloajat',
    'contact.hours.weekdays': 'Maanantai - Perjantai',
    'contact.hours.weekend': 'Viikonloppu',
    'contact.hours.closed': 'Suljettu',
    'contact.hours.note': 'Vastaamme sähköposteihin yleensä 24 tunnin sisällä työpäivinä.',
    'contact.response.title': 'Nopea vastaus',
    'contact.response.description': 'Pyrimme vastaamaan kaikkiin kyselyihin 24 tunnin sisällä. Kiireellisissä asioissa soita meille suoraan.',
    
    // Blog
    'blog.by': 'Kirjoittaja',
    'blog.min_read': 'min lukuaika',
    'blog.tags': 'Tunnisteet',
    'blog.share': 'Jaa artikkeli',
    
    // Service
    'service.overview': 'Palvelun yleiskatsaus',
    'service.features': 'Mitä tarjoamme',
    'service.process': 'Prosessimme',
    'service.pricing': 'Hinnoittelu',
    'service.custom_pricing': 'Räätälöity hinnoittelu',
    'service.cta.title': 'Valmis aloittamaan?',
    'service.cta.description': 'Keskustellaan siitä, miten voimme auttaa liiketoimintasi muutoksessa.',
    'service.cta.contact': 'Ota yhteyttä',
    
    // Services Page
    'services.page.description': 'Tutustu kattaviin digitaalisiin palveluihimme, jotka on suunniteltu muuttamaan liiketoimintaasi.',
    'services.hero.subtitle': 'Kattavat digitaaliset ratkaisut räätälöitynä yrityksesi tarpeisiin',
    'services.no_services': 'Palveluita ei ole vielä saatavilla',
    'services.coming_soon': 'Työskentelemme palveluidemme lisäämiseksi. Tarkista pian uudelleen!',
    'services.cta.title': 'Tarvitsetko räätälöityä ratkaisua?',
    'services.cta.description': 'Jokainen yritys on ainutlaatuinen. Luodaan yhdessä jotain mahtavaa.',
    'services.cta.contact': 'Ota yhteyttä',
    
    // Content
    'content.learn_more': 'Lue lisää',
    'content.read_more': 'Lue lisää',
    'service.key_features': 'Keskeiset ominaisuudet',
    
    // Errors
    'error.required': 'Tämä kenttä on pakollinen',
    'error.invalid_email': 'Virheellinen sähköpostiosoite',
    'error.min_length': 'Liian lyhyt',
    'error.max_length': 'Liian pitkä',
  },
  EN: {
    // Navigation
    'nav.home': 'Home',
    'nav.services': 'Services',
    'nav.method': 'Our Method',
    'nav.stories': 'Success Stories',
    'nav.about': 'About',
    'nav.contact': 'Contact',
    
    // Common
    'common.loading': 'Loading...',
    'common.save': 'Save',
    'common.cancel': 'Cancel',
    'common.edit': 'Edit',
    'common.delete': 'Delete',
    'common.back': 'Back',
    'common.next': 'Next',
    'common.previous': 'Previous',
    
    // Homepage
    'home.hero.title': 'Every business has a story worth sharing. Every customer has a need worth solving.',
    'home.hero.title.highlight': 'We Connect them.',
    'home.hero.subtitle': 'The Finnish digital agency where software engineering meets storytelling',
    'home.hero.description': 'Transforming solo entrepreneurs and small businesses into digital leaders',
    'home.hero.cta': 'Connect',
    'home.hero.cta.connected': 'Connected',
    'home.hero.trust': 'Trusted by 50+ Finnish businesses',
    
    // Forms
    'form.name': 'Name',
    'form.email': 'Email',
    'form.phone': 'Phone',
    'form.company': 'Company',
    'form.message': 'Message',
    'form.submit': 'Submit',
    
    // Contact Page
    'contact.page.description': 'Get in touch with Connect for your digital transformation needs',
    'contact.hero.title': 'Get In Touch',
    'contact.hero.subtitle': 'Ready to transform your business with authentic storytelling and technical excellence?',
    'contact.form.title': 'Send us a message',
    'contact.form.success': 'Thank you! We\'ll get back to you soon.',
    'contact.form.error': 'Something went wrong. Please try again.',
    'contact.consultation.title': 'Free 30-Minute Consultation',
    'contact.consultation.description': 'Every project starts with understanding your story.',
    'contact.consultation.item1': 'Business story assessment',
    'contact.consultation.item2': 'Market opportunity review',
    'contact.consultation.item3': 'Personalized recommendations',
    'contact.info.title': 'Contact Information',
    'contact.info.email': 'hello@connect.fi',
    'contact.info.phone': '+358 50 123 4567',
    'contact.info.address': 'Helsinki, Finland',
    'contact.form.send_another': 'Send another message',
    'contact.hours.title': 'Business Hours',
    'contact.hours.weekdays': 'Monday - Friday',
    'contact.hours.weekend': 'Weekend',
    'contact.hours.closed': 'Closed',
    'contact.hours.note': 'We typically respond to emails within 24 hours during business days.',
    'contact.response.title': 'Quick Response',
    'contact.response.description': 'We aim to respond to all inquiries within 24 hours. For urgent matters, please call us directly.',
    
    // Blog
    'blog.by': 'By',
    'blog.min_read': 'min read',
    'blog.tags': 'Tags',
    'blog.share': 'Share this article',
    
    // Service
    'service.overview': 'Service Overview',
    'service.features': 'What We Offer',
    'service.process': 'Our Process',
    'service.pricing': 'Pricing',
    'service.custom_pricing': 'Custom Pricing',
    'service.cta.title': 'Ready to Get Started?',
    'service.cta.description': 'Let\'s discuss how we can help transform your business.',
    'service.cta.contact': 'Contact Us',
    
    // Services Page
    'services.page.description': 'Explore our comprehensive digital services designed to transform your business.',
    'services.hero.subtitle': 'Comprehensive digital solutions tailored to your business needs',
    'services.no_services': 'No services available yet',
    'services.coming_soon': 'We\'re working on adding our services. Check back soon!',
    'services.cta.title': 'Need a Custom Solution?',
    'services.cta.description': 'Every business is unique. Let\'s create something amazing together.',
    'services.cta.contact': 'Get in Touch',
    
    // Content
    'content.learn_more': 'Learn More',
    'content.read_more': 'Read More',
    'service.key_features': 'Key Features',
    
    // Errors
    'error.required': 'This field is required',
    'error.invalid_email': 'Invalid email address',
    'error.min_length': 'Too short',
    'error.max_length': 'Too long',
  },
  SV: {
    // Navigation
    'nav.home': 'Hem',
    'nav.services': 'Tjänster',
    'nav.method': 'Vår metod',
    'nav.stories': 'Framgångsberättelser',
    'nav.about': 'Om oss',
    'nav.contact': 'Kontakt',
    
    // Common
    'common.loading': 'Laddar...',
    'common.save': 'Spara',
    'common.cancel': 'Avbryt',
    'common.edit': 'Redigera',
    'common.delete': 'Ta bort',
    'common.back': 'Tillbaka',
    'common.next': 'Nästa',
    'common.previous': 'Föregående',
    
    // Homepage
    'home.hero.title': 'Varje företag har en berättelse värd att dela. Varje kund har ett behov värt att lösa.',
    'home.hero.title.highlight': 'Vi kopplar ihop dem.',
    'home.hero.subtitle': 'Den finska digitala byrån där mjukvaruutveckling möter berättande',
    'home.hero.description': 'Förvandlar ensamföretagare och små företag till digitala ledare',
    'home.hero.cta': 'Anslut',
    'home.hero.cta.connected': 'Ansluten',
    'home.hero.trust': 'Pålitlig för 50+ finska företag',
    
    // Forms
    'form.name': 'Namn',
    'form.email': 'E-post',
    'form.phone': 'Telefon',
    'form.company': 'Företag',
    'form.message': 'Meddelande',
    'form.submit': 'Skicka',
    
    // Contact Page
    'contact.page.description': 'Kontakta Connect för dina digitala transformationsbehov',
    'contact.hero.title': 'Kontakta oss',
    'contact.hero.subtitle': 'Redo att transformera ditt företag med autentisk storytelling och teknisk excellens?',
    'contact.form.title': 'Skicka oss ett meddelande',
    'contact.form.success': 'Tack! Vi återkommer till dig snart.',
    'contact.form.error': 'Något gick fel. Försök igen.',
    'contact.form.send_another': 'Skicka ett annat meddelande',
    'contact.consultation.title': 'Gratis 30-minuters konsultation',
    'contact.consultation.description': 'Varje projekt börjar med att förstå din berättelse.',
    'contact.consultation.item1': 'Företagsberättelse utvärdering',
    'contact.consultation.item2': 'Marknadsmöjligheter granskning',
    'contact.consultation.item3': 'Personliga rekommendationer',
    'contact.info.title': 'Kontaktinformation',
    'contact.info.email': 'hello@connect.fi',
    'contact.info.phone': '+358 50 123 4567',
    'contact.info.address': 'Helsingfors, Finland',
    'contact.hours.title': 'Öppettider',
    'contact.hours.weekdays': 'Måndag - Fredag',
    'contact.hours.weekend': 'Helg',
    'contact.hours.closed': 'Stängt',
    'contact.hours.note': 'Vi svarar vanligtvis på e-post inom 24 timmar under arbetsdagar.',
    'contact.response.title': 'Snabb respons',
    'contact.response.description': 'Vi strävar efter att svara på alla förfrågningar inom 24 timmar. För brådskande ärenden, ring oss direkt.',
    
    // Blog
    'blog.by': 'Av',
    'blog.min_read': 'min läsning',
    'blog.tags': 'Taggar',
    'blog.share': 'Dela den här artikeln',
    
    // Service
    'service.overview': 'Tjänstöversikt',
    'service.features': 'Vad vi erbjuder',
    'service.process': 'Vår process',
    'service.pricing': 'Prissättning',
    'service.custom_pricing': 'Anpassad prissättning',
    'service.cta.title': 'Redo att komma igång?',
    'service.cta.description': 'Låt oss diskutera hur vi kan hjälpa till att transformera ditt företag.',
    'service.cta.contact': 'Kontakta oss',
    
    // Services Page
    'services.page.description': 'Utforska våra omfattande digitala tjänster designade för att transformera ditt företag.',
    'services.hero.subtitle': 'Omfattande digitala lösningar skräddarsydda för dina affärsbehov',
    'services.no_services': 'Inga tjänster tillgängliga ännu',
    'services.coming_soon': 'Vi arbetar med att lägga till våra tjänster. Kom tillbaka snart!',
    'services.cta.title': 'Behöver du en anpassad lösning?',
    'services.cta.description': 'Varje företag är unikt. Låt oss skapa något fantastiskt tillsammans.',
    'services.cta.contact': 'Kontakta oss',
    
    // Content
    'content.learn_more': 'Läs mer',
    'content.read_more': 'Läs mer',
    'service.key_features': 'Viktiga funktioner',
    
    // Errors
    'error.required': 'Detta fält är obligatoriskt',
    'error.invalid_email': 'Ogiltig e-postadress',
    'error.min_length': 'För kort',
    'error.max_length': 'För lång',
  }
} as const;

export function t(key: string, language: Language): string {
  const langTranslations = translations[language];
  return langTranslations?.[key as keyof typeof langTranslations] || key;
}