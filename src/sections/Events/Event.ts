import hero1 from "../../assets/hero/hero1.jpg";
import hero2 from "../../assets/hero/hero2.jpg";
import hero3 from "../../assets/hero/hero3.jpg";
import hero4 from "../../assets/hero/hero4.jpg";
import hero5 from "../../assets/hero/hero5.jpg";
import hero6 from "../../assets/hero/hero6.jpg";
import hero7 from "../../assets/hero/hero7.jpg";
import hero8 from "../../assets/hero/hero8.jpg";
import hero9 from "../../assets/hero/hero9.jpg";
import hero10 from "../../assets/hero/hero10.jpg";
import hero11 from "../../assets/hero/hero11.jpg";
import hero12 from "../../assets/hero/hero12.jpg";

export interface Event {
  id: number;
  title: string;
  description: string;
  category: string;
  image: string;
}

export const events: Event[] = [
  {
    id: 1,
    title: "Africa Business Days – Dakhla Round",
    description:
      "La deuxième édition des Africa Business Days met à l'honneur la CEDEAO et les opportunités d'investissement.",
    category: "RENCONTRE D'ECHANGES",
    image: hero1,
  },

  {
    id: 2,
    title: "Rencontre des Investisseurs",
    description:
      "Une rencontre dédiée aux investisseurs marocains et africains afin de développer des partenariats durables.",
    category: "RENCONTRE D'ECHANGES",
    image: hero2,
  },

  {
    id: 3,
    title: "Webinaire Export Afrique",
    description:
      "Découvrez les opportunités d'exportation vers les marchés africains.",
    category: "Webinaire",
    image: hero3,
  },

  {
    id: 4,
    title: "Visite Institutionnelle",
    description:
      "Accueil d'une délégation économique pour renforcer la coopération régionale.",
    category: "Visite",
    image: hero4,
  },

  {
    id: 5,
    title: "Signature de Convention",
    description:
      "Signature d'un partenariat stratégique entre plusieurs institutions.",
    category: "Signature",
    image: hero5,
  },

  {
    id: 6,
    title: "Forum Économique",
    description:
      "Un forum réunissant les principaux acteurs économiques du continent.",
    category: "RENCONTRE D'ECHANGES",
    image: hero6,
  },

  {
    id: 7,
    title: "Formation des Entrepreneurs",
    description:
      "Renforcement des capacités des jeunes entrepreneurs africains.",
    category: "Webinaire",
    image: hero7,
  },

  {
    id: 8,
    title: "Visite du Port de Dakhla",
    description:
      "Découverte des infrastructures portuaires et logistiques.",
    category: "Visite",
    image: hero8,
  },

  {
    id: 9,
    title: "Networking Africain",
    description:
      "Créer de nouvelles opportunités d'affaires entre entreprises africaines.",
    category: "RENCONTRE D'ECHANGES",
    image: hero9,
  },

  {
    id: 10,
    title: "Innovation & Startups",
    description:
      "Présentation des startups innovantes accompagnées par la CACS.",
    category: "Webinaire",
    image: hero10,
  },

  {
    id: 11,
    title: "Convention de Coopération",
    description:
      "Signature d'une convention de coopération économique internationale.",
    category: "Signature",
    image: hero11,
  },

  {
    id: 12,
    title: "Mission Économique Africaine",
    description:
      "Rencontre entre entreprises marocaines et africaines pour développer de nouveaux marchés.",
    category: "Visite",
    image: hero12,
  },
];