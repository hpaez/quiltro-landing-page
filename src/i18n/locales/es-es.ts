import type { PartialCatalog } from '../types/i18n.types';

export const esES: PartialCatalog = {
  nav: {
    addToServer: 'Añadir a Discord',
    addToApps: 'Añadir a mis apps',
  },
  home: {
    lede: 'Pone música en tu canal de voz, mira tus partidas de Valorant y CS2, y te dice cuánto vale la UF chilena o dónde está la gasolina más barata. {count} comandos, que responden en español o en inglés, según elija tu servidor.',
    heroNote:
      'Gratis y sin permisos de administrador. Con «Añadir a mis apps» lo usas en cualquier chat, aunque el servidor no lo tenga.',
    closing: 'Añádelo a tu servidor en un minuto.',
  },
  features: {
    chile: {
      text: 'UF, dólar y UTM con conversor, la gasolina más barata por comuna, terremotos del CSN, seguimiento de envíos, saldo de la tarjeta bip! y el contador de la Teletón.',
    },
  },
  faq: {
    language: {
      answer:
        'En inglés, español de España o español latino. Quien administra el servidor lo elige con /config language; en mensajes directos usa el idioma de tu Discord. Los nombres de los comandos son iguales en todos los idiomas y sus descripciones aparecen en el idioma de tu Discord.',
    },
    data: {
      question: '¿Qué pasa con los datos si lo quito del servidor?',
    },
    outsideChile: {
      answer:
        'Sí. Los comandos de datos chilenos (UF, gasolina, terremotos, bip!) son para Chile; la música, los juegos y las herramientas funcionan en cualquier parte.',
    },
  },
};
