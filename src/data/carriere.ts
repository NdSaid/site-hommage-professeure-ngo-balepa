/**
 * Carrière, études et formations, bilingues.
 *
 * Source : livret imprimé par la famille. Les dates sont
 * reprises telles quelles, y compris les périodes qui se recouvrent
 * (Vice-Doyenne et cheffe de département à partir de 2005).
 * Les titres des sections vivent dans src/i18n/ (`career.sections`).
 */
interface Bilingue {
  fr: string;
  en: string;
}

export interface Etape {
  date: Bilingue;
  titre: Bilingue;
  precision?: Bilingue;
}

export type SectionCarriere = "responsibilities" | "education" | "training";

export const parcours: { cle: SectionCarriere; etapes: Etape[] }[] = [
  {
    cle: "responsibilities",
    etapes: [
      {
        date: { fr: "Mars 1995 – nov. 2005", en: "Mar. 1995 – Nov. 2005" },
        titre: {
          fr: "Cheffe de service des enseignements",
          en: "Head of the Teaching Office",
        },
        precision: {
          fr: "Faculté des Arts, Lettres et Sciences Humaines, Université de Yaoundé I.",
          en: "Faculty of Arts, Letters and Social Sciences, University of Yaoundé I.",
        },
      },
      {
        date: { fr: "Nov. 2005 – mars 2013", en: "Nov. 2005 – Mar. 2013" },
        titre: {
          fr: "Vice-Doyenne chargée de la programmation et du suivi des activités académiques",
          en: "Vice-Dean for the planning and monitoring of academic activities",
        },
        precision: {
          fr: "Faculté des Lettres et Sciences Humaines (FLSH), Université de Douala.",
          en: "Faculty of Arts and Humanities (FLSH), University of Douala.",
        },
      },
      {
        date: { fr: "2005 – 2020", en: "2005 – 2020" },
        titre: {
          fr: "Cheffe du Département de Géographie",
          en: "Head of the Department of Geography",
        },
        precision: {
          fr: "Faculté des Lettres et Sciences Humaines (FLSH), Université de Douala.",
          en: "Faculty of Arts and Humanities (FLSH), University of Douala.",
        },
      },
    ],
  },
  {
    cle: "education",
    etapes: [
      {
        date: { fr: "Sept. 1960 – juin 1966", en: "Sept. 1960 – June 1966" },
        titre: {
          fr: "Certificat d'études primaires élémentaires (CEPE)",
          en: "Primary school certificate (CEPE)",
        },
        precision: {
          fr: "École primaire de l'Église presbytérienne camerounaise (EPC) d'Ilanga, Eséka, région du Centre.",
          en: "Primary school of the Cameroonian Presbyterian Church (EPC), Ilanga, Eséka, Centre Region.",
        },
      },
      {
        date: { fr: "Sept. 1966 – juin 1971", en: "Sept. 1966 – June 1971" },
        titre: {
          fr: "Brevet d'études du premier cycle (BEPC)",
          en: "Lower secondary certificate (BEPC)",
        },
        precision: {
          fr: "Collège évangélique de Libamba, Makak, région du Centre.",
          en: "Collège évangélique de Libamba, Makak, Centre Region.",
        },
      },
      {
        date: { fr: "Juin 1972", en: "June 1972" },
        titre: {
          fr: "Probatoire, série A4 allemand",
          en: "Probatoire examination, A4 series, German",
        },
        precision: {
          fr: "Lycée des jeunes filles de Douala New-Bell.",
          en: "Girls' secondary school (lycée), New Bell, Douala.",
        },
      },
      {
        date: { fr: "Juin 1973", en: "June 1973" },
        titre: {
          fr: "Baccalauréat, série A4 allemand",
          en: "Baccalauréat, A4 series, German",
        },
        precision: {
          fr: "Lycée des jeunes filles de Douala New-Bell.",
          en: "Girls' secondary school (lycée), New Bell, Douala.",
        },
      },
      {
        date: { fr: "1973 – 1974", en: "1973 – 1974" },
        titre: {
          fr: "Première année d'histoire et géographie",
          en: "First year of history and geography",
        },
        precision: {
          fr: "Université de Yaoundé.",
          en: "University of Yaoundé.",
        },
      },
      {
        date: { fr: "Juin 1977", en: "June 1977" },
        titre: {
          fr: "Licence d'enseignement de géographie",
          en: "Teaching degree in geography (licence)",
        },
        precision: {
          fr: "Université de Haute-Bretagne, Rennes, France.",
          en: "Université de Haute-Bretagne, Rennes, France.",
        },
      },
      {
        date: { fr: "Décembre 1979", en: "December 1979" },
        titre: {
          fr: "Maîtrise de géographie",
          en: "Master's degree in geography (maîtrise)",
        },
        precision: {
          fr: "Université de Lyon 2, France.",
          en: "Université de Lyon 2, France.",
        },
      },
      {
        date: { fr: "Octobre 1980", en: "October 1980" },
        titre: {
          fr: "Diplôme d'études approfondies (DEA) de géographie appliquée à l'aménagement rural",
          en: "Postgraduate diploma (DEA) in geography applied to rural planning",
        },
        precision: {
          fr: "Université de Lyon 2, France.",
          en: "Université de Lyon 2, France.",
        },
      },
      {
        date: { fr: "Janvier 1984", en: "January 1984" },
        titre: {
          fr: "Doctorat de 3ᵉ cycle de géographie et aménagement",
          en: "Third-cycle doctorate in geography and planning",
        },
        precision: {
          fr: "Université de Lyon 2, France.",
          en: "Université de Lyon 2, France.",
        },
      },
      {
        date: { fr: "Janvier 2013", en: "January 2013" },
        titre: {
          fr: "Habilitation à diriger des recherches (HDR)",
          en: "Accreditation to supervise research (HDR)",
        },
        precision: {
          fr: "Université Michel de Montaigne – Bordeaux 3, France.",
          en: "Université Michel de Montaigne – Bordeaux 3, France.",
        },
      },
    ],
  },
  {
    cle: "training",
    etapes: [
      {
        date: { fr: "1984 – 1987", en: "1984 – 1987" },
        titre: {
          fr: "Organisation de coopération et de développement économiques (OCDE)",
          en: "Organisation for Economic Co-operation and Development (OECD)",
        },
        precision: { fr: "Paris, France.", en: "Paris, France." },
      },
      {
        date: { fr: "Décembre 1992", en: "December 1992" },
        titre: {
          fr: "Télédétection des ressources terrestres",
          en: "Remote sensing of earth resources",
        },
        precision: {
          fr: "Office de la recherche scientifique et technique outre-mer (ORSTOM) et Institut de recherches géologiques et minières (IRGM), Unité de traitement d'images de Yaoundé.",
          en: "ORSTOM and the Institute for Geological and Mining Research (IRGM), Image Processing Unit, Yaoundé.",
        },
      },
      {
        date: { fr: "2006 – 2008", en: "2006 – 2008" },
        titre: {
          fr: "Séminaires sur le système licence-master-doctorat (LMD) et sa mise en œuvre",
          en: "Seminars on the bachelor's–master's–doctorate (LMD) system and its implementation",
        },
        precision: {
          fr: "Université de Douala.",
          en: "University of Douala.",
        },
      },
      {
        date: { fr: "Janv. – févr. 2008", en: "Jan. – Feb. 2008" },
        titre: {
          fr: "Construction des programmes de formation",
          en: "Design of training programmes",
        },
      },
    ],
  },
];
