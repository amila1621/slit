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
    
    // Your Story Matters Section - Multiple title options for rotation
    'story.section.title.1': 'Ainutlaatuinen tarinasi on',
    'story.section.title.highlight.1': 'kilpailuetusi',
    'story.section.title.2': 'Muuta yrityksesi näkymättömästä',
    'story.section.title.highlight.2': 'vastustamattomaksi',
    'story.section.title.3': 'Lopeta hinnoilla kilpaileminen,',
    'story.section.title.highlight.3': 'ala kilpailla arvolla',
    'story.section.title.4': 'Miksi asiakkaat valitsevat',
    'story.section.title.highlight.4': 'sinut kilpailijoiden sijaan',
    'story.section.title.5': 'Hintasodista',
    'story.section.title.highlight.5': 'premium-valinnaksi',
    'story.section.subtitle': 'Kun verkkosivustosi näyttää samalta kuin kaikki muut, asiakkaat eivät näe eroa. He valitsevat halvimman.',
    'story.section.description': 'Muutamme yrityksesi näkymättömästä vaihtoehdosta asiakkaiden ensimmäiseksi valinnaksi kertomalla sen, mikä tekee teistä ainutlaatuisia.',
    'story.before.title': 'Kilpailet hinnalla',
    'story.before.description': 'Yleinen sivusto → Asiakkaat eivät näe eroa → Valitsevat halvimman → Pienet katteet',
    'story.before.label': 'NYKYTILA',
    'story.after.title': 'Kilpailet arvolla',
    'story.after.description': 'Ainutlaatuinen tarina → Asiakkaat ymmärtävät arvon → Valitsevat sinut → Paremmat katteet',
    'story.after.label': 'TAVOITE',
    'story.after.authentic': 'Mikä tekee teistä ainutlaatuisia',
    
    // Connect Method Section
    'method.title': 'Connect-menetelmä',
    'method.subtitle': 'Todistettu 4C-metodologiamme muuttaa yritykset näkymättömistä vastustamattomiksi',
    'method.cta': 'Lue lisää menetelmästämme',
    'method.consult.title': 'Konsultointi',
    'method.consult.description': 'Ymmärrä liiketoimintasi, tavoitteet ja markkina-asema',
    'method.consult.details': 'Suoritamme syvällisiä konsultaatioita ymmärtääksemme perintösi, arvosi ja ainutlaatuisen lähestymistapasi. Markkina-analyysin ja brändiauditoinnin avulla tunnistamme sen, mikä tekee yrityksestäsi todella erityisen ja määrittelemme strategisen suuntasi.',
    'method.concept.title': 'Konsepti',
    'method.concept.description': 'Kehitä digitaalinen narratiivisi ja strateginen viitekehys',
    'method.concept.details': 'Kehitämme brändiviestintäviitekehyksesi ja luomme kattavia konsepteja, jotka kertovat tarinasi. Strateginen lähestymistapamme varmistaa, että aito narratiivisi resonoi kohdeyleisösi ja markkina-asemointisi kanssa.',
    'method.create.title': 'Luominen',
    'method.create.description': 'Rakenna ja lanseeraa täydellinen digitaalinen ratkaisusi',
    'method.create.details': 'Räätälöity kehitys herättää tarinasi henkiin responsiivisella suunnittelulla ja suorituskyvyn optimoinnilla. Luomme vakuuttavaa sisältöä ja integroimme kaikki tarvittavat markkinointityökalut digitaalisen läsnäolosi luomiseksi.',
    'method.connect.title': 'Yhdistäminen',
    'method.connect.description': 'Yhdistä yrityksesi asiakkaisiin ja edistä kasvua',
    'method.connect.details': 'Yhdistämme brändisi ihanteellisiin asiakkaisiisi kohdennettujen strategioiden ja jatkuvan optimoinnin avulla. Kuukausittaiset suorituskykyarviot ja strategiset konsultaatiot varmistavat, että yrityksesi pysyy yhteydessä ja jatkaa kasvuaan.',
    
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
    
    // Your Story Matters Section - Multiple title options for rotation
    'story.section.title.1': 'Your unique story is your',
    'story.section.title.highlight.1': 'competitive advantage',
    'story.section.title.2': 'Transform your business from invisible to',
    'story.section.title.highlight.2': 'irresistible',
    'story.section.title.3': 'Stop competing on price,',
    'story.section.title.highlight.3': 'start competing on value',
    'story.section.title.4': 'Why customers choose',
    'story.section.title.highlight.4': 'you over competitors',
    'story.section.title.5': 'From price wars to',
    'story.section.title.highlight.5': 'premium choice',
    'story.section.subtitle': 'When your website looks like everyone else\'s, customers can\'t see the difference. They choose the cheapest option.',
    'story.section.description': 'We transform your business from an invisible option to customers\' first choice by telling what makes you unique.',
    'story.before.title': 'Competing on Price',
    'story.before.description': 'Generic website → Customers see no difference → Choose cheapest → Low margins',
    'story.before.label': 'CURRENT STATE',
    'story.after.title': 'Competing on Value',
    'story.after.description': 'Unique story → Customers understand value → Choose you → Better margins',
    'story.after.label': 'GOAL',
    'story.after.authentic': 'What makes you unique',
    
    // Connect Method Section
    'method.title': 'Connect Method',
    'method.subtitle': 'Our proven 4C methodology transforms businesses from invisible to irresistible',
    'method.cta': 'Learn More About Our Method',
    'method.consult.title': 'Consult',
    'method.consult.description': 'Understand your business, goals, and market position',
    'method.consult.details': 'We conduct deep consultations to understand your heritage, values, and unique approach. Through market analysis and brand audit, we identify what makes your business truly special and define your strategic direction.',
    'method.concept.title': 'Concept',
    'method.concept.description': 'Develop your digital narrative and strategic framework',
    'method.concept.details': 'We develop your brand messaging framework and create comprehensive concepts that tell your story. Our strategic approach ensures your authentic narrative resonates with your target audience and market positioning.',
    'method.create.title': 'Create',
    'method.create.description': 'Build and launch your complete digital solution',
    'method.create.details': 'Custom development brings your story to life with responsive design and performance optimization. We create compelling content and integrate all necessary marketing tools to establish your digital presence.',
    'method.connect.title': 'Connect',
    'method.connect.description': 'Link your business with customers and drive growth',
    'method.connect.details': 'We connect your brand with your ideal customers through targeted strategies and continuous optimization. Monthly performance reviews and strategic consultations ensure your business stays connected and continues growing.',
    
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
    
    // Your Story Matters Section - Multiple title options for rotation
    'story.section.title.1': 'Din unika berättelse är din',
    'story.section.title.highlight.1': 'konkurrensfördel',
    'story.section.title.2': 'Förvandla ditt företag från osynligt till',
    'story.section.title.highlight.2': 'oemotståndligt',
    'story.section.title.3': 'Sluta konkurrera på pris,',
    'story.section.title.highlight.3': 'börja konkurrera på värde',
    'story.section.title.4': 'Varför kunder väljer',
    'story.section.title.highlight.4': 'dig över konkurrenter',
    'story.section.title.5': 'Från priskrig till',
    'story.section.title.highlight.5': 'premiumval',
    'story.section.subtitle': 'När din webbplats ser ut som alla andras kan kunderna inte se skillnaden. De väljer det billigaste alternativet.',
    'story.section.description': 'Vi förvandlar ditt företag från ett osynligt alternativ till kundernas förstaval genom att berätta vad som gör dig unik.',
    'story.before.title': 'Konkurrerar på pris',
    'story.before.description': 'Generisk webbplats → Kunderna ser ingen skillnad → Väljer billigast → Låga marginaler',
    'story.before.label': 'NULÄGE',
    'story.after.title': 'Konkurrerar på värde',
    'story.after.description': 'Unik berättelse → Kunderna förstår värdet → Väljer dig → Bättre marginaler',
    'story.after.label': 'MÅL',
    'story.after.authentic': 'Vad som gör dig unik',
    
    // Connect Method Section
    'method.title': 'Connect-metoden',
    'method.subtitle': 'Vår beprövade 4C-metodik förvandlar företag från osynliga till oemotståndliga',
    'method.cta': 'Läs mer om vår metod',
    'method.consult.title': 'Konsultera',
    'method.consult.description': 'Förstå ditt företag, mål och marknadsposition',
    'method.consult.details': 'Vi genomför djupa konsultationer för att förstå ditt arv, värderingar och unika tillvägagångssätt. Genom marknadsanalys och varumärkesrevision identifierar vi vad som gör ditt företag verkligt speciellt och definierar din strategiska riktning.',
    'method.concept.title': 'Koncept',
    'method.concept.description': 'Utveckla ditt digitala narrativ och strategiska ramverk',
    'method.concept.details': 'Vi utvecklar ditt varumärkesmeddelande ramverk och skapar omfattande koncept som berättar din historia. Vårt strategiska tillvägagångssätt säkerställer att ditt autentiska narrativ resonerar med din målgrupp och marknadspositionering.',
    'method.create.title': 'Skapa',
    'method.create.description': 'Bygg och lansera din kompletta digitala lösning',
    'method.create.details': 'Anpassad utveckling för att ge liv åt din historia med responsiv design och prestandaoptimering. Vi skapar övertygande innehåll och integrerar alla nödvändiga marknadsföringsverktyg för att etablera din digitala närvaro.',
    'method.connect.title': 'Anslut',
    'method.connect.description': 'Länka ditt företag med kunder och driva tillväxt',
    'method.connect.details': 'Vi ansluter ditt varumärke med dina idealiska kunder genom riktade strategier och kontinuerlig optimering. Månatliga prestationsgranskningar och strategiska konsultationer säkerställer att ditt företag förblir anslutet och fortsätter att växa.',
    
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