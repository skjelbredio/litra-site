import type { Locale, RouteKey } from '../config/site';

type Meta = { title: string; description: string; ogImage?: string };

export const SEO: Record<RouteKey, Record<Locale, Meta>> = {
  home: {
    nb: {
      title: 'Litra AS | Ledende innen transporttjenester i Norge',
      description: 'Litra AS — et av Norges eldste og største transportkonsern, etablert 1917. Termo, tank, gass, tørrbulk og miljøtransport i hele Skandinavia.',
      ogImage: '/assets/og-home.jpg',
    },
    en: {
      title: 'Litra AS | Leading transport services in Norway',
      description: 'Litra AS — one of Norway\u2019s oldest and largest transport groups, founded 1917. Thermo, tank, gas, dry bulk and environmental transport across Scandinavia.',
      ogImage: '/assets/og-home.jpg',
    },
  },
  tjenester: {
    nb: {
      title: 'Tjenester | Litra AS',
      description: 'Litrakonsernet tilbyr transport innen termo, tank, gass, tørrbulk og miljø — samt logistikk- og tilleggstjenester i hele Skandinavia.',
    },
    en: {
      title: 'Services | Litra AS',
      description: 'The Litra group offers transport within thermo, tank, gas, dry bulk and environmental services — plus logistics across Scandinavia.',
    },
  },
  tjenesterTermo: {
    nb: {
      title: 'Termotransport | Litra AS',
      description: 'Litra Termo er landets største aktør innen frakt av kjøttråvarer på landevei. Vi frakter alle næringsmidler — nedkjølt, fryst og tørrvarer.',
    },
    en: {
      title: 'Thermo transport | Litra AS',
      description: 'Litra Termo is Norway\u2019s largest carrier of raw meat products by road. We carry all foodstuffs — chilled, frozen and dry goods.',
    },
  },
  tjenesterGass: {
    nb: {
      title: 'Gasstransport | Litra AS',
      description: 'Litra Gass frakter LPG, LNG, LBG, CNG og CBG til industri, ferger og skip — hele døgnet, hele året. Norges største på naturgass på landevei.',
    },
    en: {
      title: 'Gas transport | Litra AS',
      description: 'Litra Gass carries LPG, LNG, LBG, CNG and CBG to industry, ferries and ships — around the clock, all year. Norway\u2019s largest in road LNG.',
    },
  },
  tjenesterTank: {
    nb: {
      title: 'Tanktransport | Litra AS',
      description: 'En av Norges største transportører av flytende gods i tank: drivstoff, olje, fyringsolje, kjemi, bitumen — og melk og næringsmidler.',
    },
    en: {
      title: 'Tank transport | Litra AS',
      description: 'One of Norway\u2019s largest carriers of liquid goods in tank: fuel, oil, heating oil, chemicals, bitumen — plus milk and foodstuffs.',
    },
  },
  tjenesterTorrbulk: {
    nb: {
      title: 'Tørrbulktransport | Litra AS',
      description: 'Frakt av de fleste tørrstoffer i bulk — dyrefôr, matmel og korn — for landets mest toneangivende kunder.',
    },
    en: {
      title: 'Dry bulk transport | Litra AS',
      description: 'Bulk transport of most dry goods — animal feed, flour and grain — for Norway\u2019s leading customers.',
    },
  },
  tjenesterLogistikk: {
    nb: {
      title: 'Logistikk og tilleggstjenester | Litra AS',
      description: 'Ordrehåndtering, verksteder, drift av anlegg og utstyr, sertifisert propantank-kontroll og terminaltjenester.',
    },
    en: {
      title: 'Logistics & additional services | Litra AS',
      description: 'Order handling, workshops, operation of facilities and equipment, certified propane-tank inspection and terminal services.',
    },
  },
  tjenesterMiljo: {
    nb: {
      title: 'Miljø og gjenvinning | Litra AS',
      description: 'Spesialkompetanse og spesialutstyr for miljø- og gjenvinningstransport: krokbiler, komprimatorbiler og liftbiler.',
    },
    en: {
      title: 'Environment & recycling | Litra AS',
      description: 'Specialist expertise and equipment for environmental and recycling transport: hook-lift, compactor and skip-loader trucks.',
    },
  },
  vareSelskap: {
    nb: {
      title: 'Våre selskap | Litra AS',
      description: 'Litrakonsernet: Litra Energy Logistics, Litra Green Logistics, Litra Termo, Litra Gass, Martinsen Transport m.fl. ISO-sertifisert i 4 standarder.',
    },
    en: {
      title: 'Our companies | Litra AS',
      description: 'The Litra group: Litra Energy Logistics, Litra Green Logistics, Litra Termo, Litra Gass, Martinsen Transport and more. ISO-certified in 4 standards.',
    },
  },
  omOss: {
    nb: {
      title: 'Om oss | Litra AS',
      description: 'Litra AS ble etablert i 1917 og er et av Norges største transportkonsern. Les om historien, visjonen og verdiene våre.',
    },
    en: {
      title: 'About us | Litra AS',
      description: 'Litra AS was founded in 1917 and is one of Norway\u2019s largest transport groups. Read about our history, vision and values.',
    },
  },
  jobbeHer: {
    nb: {
      title: 'Jobbe her | Litra AS',
      description: 'Vil du jobbe i et av Norges største transportselskaper? Våre sjåfører er vår viktigste ressurs. Se ledige stillinger hos Litra.',
    },
    en: {
      title: 'Careers | Litra AS',
      description: 'Want to work in one of Norway\u2019s largest transport companies? Our drivers are our most important resource. See open positions at Litra.',
    },
  },
  kontakt: {
    nb: {
      title: 'Kontakt oss | Litra AS',
      description: 'Kontakt Litra AS: sentralbord +47 61 26 66 00, post@litra.no. Besøksadresse Leinskogen 9B, 2360 Rudshøgda. Konsernledelse med direktekontakt.',
    },
    en: {
      title: 'Contact us | Litra AS',
      description: 'Contact Litra AS: switchboard +47 61 26 66 00, post@litra.no. Visiting address Leinskogen 9B, 2360 Rudshøgda, Norway.',
    },
  },
  personvern: {
    nb: {
      title: 'Personvern og cookies | Litra AS',
      description: 'Slik behandler Litra AS personopplysninger og bruker informasjonskapsler. Samtykke styres med Google Consent Mode v2.',
    },
    en: {
      title: 'Privacy & cookies | Litra AS',
      description: 'How Litra AS processes personal data and uses cookies. Consent is managed with Google Consent Mode v2.',
    },
  },
};

export function seo(routeKey: RouteKey, locale: Locale): Meta {
  return SEO[routeKey][locale];
}
