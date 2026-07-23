// src/constants/about.ts

import presidentImage from "../assets/about/president.webp";
import member2Image from "../assets/about/member-2.webp";
import member3Image from "../assets/about/member-3.webp";
import member4Image from "../assets/about/member-4.webp";
import member5Image from "../assets/about/member-5.webp";
import member6Image from "../assets/about/member-6.webp";
import member7Image from "../assets/about/member-7.webp";
import member8Image from "../assets/about/member-8.webp";
import member9Image from "../assets/about/member-9.webp";
import member10Image from "../assets/about/member-10.webp";
import member11Image from "../assets/about/member-11.webp";
import member12Image from "../assets/about/member-12.webp";
import member13Image from "../assets/about/member-13.webp";
import member14Image from "../assets/about/member-14.webp";
import member15Image from "../assets/about/member-15.webp";

export interface BoardMember {
  name: string;
  role: string;
  image: string;
  commission?: boolean;
}

export const boardMembers: BoardMember[] = [
  {
    name: "ABDELMONAIM FAOUZI",
    role: "Président",
    image: presidentImage,
  },
  {
    name: "Abdelaziz Alaoui",
    role: "Vice-Président",
    image: member2Image,
  },
  {
    name: "Mohammed Barhich",
    role: "Vice-Président",
    image: member3Image,
  },
  {
    name: "Youssef Koun",
    role: "Secrétaire Général",
    image: member4Image,
  },
  {
    name: "Alia Benomar",
    role: "Secrétaire général adjoint",
    image: member5Image,
  },
  {
    name: "Mohamed Amine Gaouji",
    role: "Trésorier",
    image: member6Image,
  },
  {
    name: "Joseph Benhammou",
    role: "Trésorier Adjoint",
    image: member7Image,
  },
  {
    name: "Radi Amar",
    role: "Membre",
    image: member8Image,
  },
  {
    name: "Mohamed Maarouf",
    role: "PPP et financement",
    image: member9Image,
    commission: true,
  },
  {
    name: "Djamal Abdelaziz Haggar",
    role: "Zones de libre-échanges",
    image: member10Image,
    commission: true,
  },
  {
    name: "Aziz Alaoui",
    role: "Santé et protection sociale",
    image: member11Image,
    commission: true,
  },
  {
    name: "Badir Ghallaf",
    role: "Entrepreneuriat et Jeunesse",
    image: member12Image,
    commission: true,
  },
  {
    name: "Laurent Bresson",
    role: "Logistique et Industrie",
    image: member13Image,
    commission: true,
  },
  {
    name: "Mounir Ferram",
    role: "Formation Professionnelle",
    image: member14Image,
    commission: true,
  },
  {
    name: "Abderahim Saher",
    role: "Culture",
    image: member15Image,
    commission: true,
  },
];

export const presidentMessage = `
La Chambre Africaine de Commerce et de Services est une plateforme de création de valeur dont l’objectif est de faciliter l’implantation des entreprises du continent, notamment celles de la sous-région ouest-africaine, et de fertiliser leurs intérêts dans le terreau exceptionnellement fécond des Provinces du sud du Maroc.

Conçue pour servir de véhicule qui matérialise les dynamiques économiques portées par les territoires et ancrer le positionnement des régions du Sud en tant que trait d’union entre l’Afrique et le reste du monde, la Chambre Africaine de Commerce et de Services a pour vocation de tisser des liens d’affaires entre ses membres et d’ériger des ponts commerciaux entre le Maroc et leurs différents pays d’origine.

« Porte du Maroc » sur sa profondeur africaine, les régions de Dakhla - Oued Eddahab et Laâyoune - Sakia El Hamra disposent de puissants atouts, tels qu’un positionnement géographique charnière, un cadre environnemental exceptionnel, un capital humain jeune et à fort potentiel, des milliers de kilomètres de littoral et le premier bassin halieutique du Maroc.

Se basant sur ces atouts, le Royaume a impulsé des plans de développement d’envergure visant à faire de ces régions un hub logistique, portuaire et aéroportuaire de référence et à les doter d’un rayonnement international à l’horizon 2030, créant ainsi un appel d’air pour les investisseurs et les promoteurs.

La Chambre Africaine de Commerce et de Services s’évertue à croiser les intérêts économiques de ses membres avec les opportunités exceptionnelles dont regorge le sud du Maroc ; et ce afin de former et faire performer une communauté d’affaires prospère.

Quelles que soient leurs tailles, nous représentons, servons et connectons nos membres entre eux afin d’activer des dispositifs vertueux de création de valeur permettant à tous de générer davantage de richesses.

Nous œuvrons pour leur permettre l’accès aux services et installations nécessaires au développement de leurs activités. Et nous les accompagnons dans leur dynamique de changement d’échelle en renforçant leur compétitivité et leur potentiel international.

Grâce à l’implication personnelle et au mentoring de nos fondateurs, au soutien infaillible de nos partenaires, et à l’engagement des membres de notre bureau qui sont pleinement dédiés au succès des projets que nous déployons, notre Chambre est à même d’accueillir et de satisfaire toutes les énergies des entrepreneurs adhérents.

En tant que président de la Chambre Africaine de Commerce et de Services et au nom du conseil d’administration, nous sommes heureux de participer à cette dynamique porteuse d’espoir et de prospérité pour notre continent en faisant prévaloir le pragmatisme commercial, l’intégration économique et le co-développement dans la coopération Sud-Sud.
`;