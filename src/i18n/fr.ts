import type { Dictionary } from "./types";

export const fr: Dictionary = {
  meta: {
    description:
      "Site d'hommage à la Professeure Aurore Sara Ngo Balepa, géographe, " +
      "enseignante-chercheure au Département de Géographie de l'Université de Douala.",
    siteTitle: "Hommage",
  },
  nav: {
    home: "Accueil",
    biography: "Biographie",
    research: "Travaux",
    career: "Carrière",
    gallery: "Galerie",
    guestbook: "Livre d'or",
  },
  header: {
    affiliation: "Université de Douala · Géographie",
    navLabel: "Navigation principale",
  },
  footer: {
    line: "Site d'hommage · Université de Douala, Département de Géographie",
  },
  /** Libellé du lien vers l'AUTRE langue. */
  switcher: {
    label: "English",
    aria: "Read this page in English",
  },
  home: {
    eyebrow: "In memoriam · 1954 – 2026",
    title: "Professeure Aurore Sara Ngo Balepa",
    lede:
      "Géographe, enseignante-chercheure au Département de Géographie de " +
      "l'Université de Douala. Cheffe de département de 2005 à 2020, Vice-Doyenne " +
      "de la Faculté des Lettres et Sciences Humaines de 2005 à 2013.",
    ctaPrimary: "Découvrir son parcours",
    ctaSecondary: "Laisser un message",
    themes: [
      {
        title: "Douala",
        text: "Son université, son terrain, sa ville d'enseignement.",
      },
      {
        title: "Industrialisation",
        text: "Les effets de l'industrie sur les territoires camerounais.",
      },
      {
        title: "Développement",
        text: "Le développement lu à l'échelle des lieux et des populations.",
      },
    ],
    schoolTitle: "Un enseignement, une école",
    schoolText:
      "Des promotions d'étudiants formées à la géographie à Douala. Ce site " +
      "rassemble ses travaux, sa carrière et les hommages de celles et ceux " +
      "qui l'ont connue.",
    schoolLink: "Voir les travaux",
  },
  biography: {
    eyebrow: "Biographie · Biography",
    title: "Une vie de géographe",
    dates: "18 juin 1954, Ilanga-Eséka – 19 avril 2026, Douala",
    lede:
      "La Professeure Aurore Sara Sophie Ngo Balepa a exercé comme " +
      "enseignante-chercheure au Département de Géographie de l'Université de Douala.",
    body: [
      "Née à Ilanga-Eséka, dans la région du Centre, elle fait ses études " +
        "secondaires au Collège évangélique de Libamba, puis au Lycée des jeunes " +
        "filles de Douala New-Bell, où elle obtient le baccalauréat en 1973.",
      "Après une première année d'histoire et géographie à l'Université de " +
        "Yaoundé, elle poursuit sa formation en France : licence à Rennes en " +
        "1977, puis maîtrise, DEA et doctorat de 3ᵉ cycle à l'Université de " +
        "Lyon 2, où elle devient docteure en géographie et aménagement en 1984. " +
        "Elle obtient l'habilitation à diriger des recherches à Bordeaux en 2013.",
      "Cheffe de service des enseignements à l'Université de Yaoundé I de 1995 à " +
        "2005, elle exerce ensuite à l'Université de Douala. Elle y est " +
        "Vice-Doyenne de la Faculté des Lettres et Sciences Humaines (FLSH) " +
        "jusqu'en 2013 et cheffe du Département de Géographie jusqu'en 2020.",
      "Ses travaux de recherche portaient notamment sur la géographie, " +
        "l'industrialisation et le développement.",
    ],
    careerLink: "Voir la chronologie complète",
    photoAlt: "Photographie de la Professeure Ngo Balepa",
  },
  research: {
    eyebrow: "Travaux · Research",
    title: "Publications et recherches",
    intro:
      "Ses recherches portaient sur la géographie, l'industrialisation et le développement.",
    mapsTitle: "Cartes et figures",
    mapsText:
      "Cartes issues de ses recherches — zones industrielles, " +
      "dynamiques urbaines de Douala, découpages régionaux.",
    empty: "La bibliographie est en cours d'établissement.",
  },
  career: {
    eyebrow: "Carrière · Career",
    title: "Chronologie",
    intro:
      "D'Ilanga à Lyon, de Yaoundé à Douala : ses responsabilités " +
      "universitaires, ses études et ses formations.",
    sections: {
      responsibilities: "Responsabilités universitaires",
      education: "Parcours scolaire et académique",
      training: "Formations complémentaires",
    },
  },
  gallery: {
    eyebrow: "Galerie · Gallery",
    title: "En images",
    empty: "Aucune photographie publiée pour l'instant.",
    zoom: "Agrandir",
    close: "Fermer",
  },
  guestbook: {
    eyebrow: "Livre d'or · Guest book",
    title: "Laisser un message",
    intro:
      "Collègues, étudiants, proches : partagez un souvenir ou un mot d'hommage.",
    fields: {
      name: { label: "Votre nom", placeholder: "Nom et prénom" },
      relation: {
        label: "Lien avec elle",
        placeholder: "Ancien étudiant, collègue, famille…",
      },
      message: { label: "Votre message", placeholder: "Un souvenir, un mot…" },
    },
    submit: "Publier le message",
    submitting: "Envoi en cours…",
    moderation: "Les messages sont relus avant d'être publiés sur cette page.",
    success:
      "Merci. Votre message a bien été envoyé ; il sera publié après relecture.",
    error:
      "L'envoi a échoué. Merci de réessayer dans un instant, ou d'écrire par courriel.",
    disabled: "L'envoi de messages depuis le site n'est pas encore activé.",
    disabledContact: "En attendant, les hommages peuvent être adressés à",
    empty: "Aucun message publié pour l'instant.",
    honeypot: "Ne pas remplir",
  },
};
