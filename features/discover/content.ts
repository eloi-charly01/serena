import { DiscoverItem } from "@/services/db";

export type DiscoverSection = {
  id: string;
  kind: "intro" | "exercise" | "tip" | "reflection" | "quote";
  title: string;
  body: string;
  bullets?: string[];
};

export type DiscoverLesson = {
  title: string;
  summary: string;
  estimatedReadMinutes: number;
  sections: DiscoverSection[];
};

const lessonsByTitle: Record<string, DiscoverLesson> = {
  "Méditations Calmes": {
    title: "Installer une respiration calme en quelques minutes",
    summary:
      "Une micro-lecon simple pour ralentir le rythme mental, relacher la tension et revenir a une sensation de securite corporelle.",
    estimatedReadMinutes: 3,
    sections: [
      {
        id: "observe",
        kind: "intro",
        title: "1. Observer sans corriger",
        body: "Commencez par remarquer votre respiration telle qu'elle est. Le simple fait d'observer abaisse deja la charge mentale.",
      },
      {
        id: "release",
        kind: "exercise",
        title: "2. Allonger doucement l'expiration",
        body: "Inspirez normalement puis laissez l'expiration durer une ou deux secondes de plus. Le but n'est pas la performance, mais le relachement.",
        bullets: [
          "Inspiration naturelle sur 3 a 4 secondes",
          "Expiration lente sur 5 a 6 secondes",
          "Repetition pendant 5 cycles",
        ],
      },
      {
        id: "anchor",
        kind: "tip",
        title: "3. Choisir un point d'ancrage",
        body: "Fixez votre attention sur l'air au niveau du nez, sur le ventre ou sur le contact des pieds avec le sol. Un seul repere suffit.",
      },
    ],
  },
  "Journal de gratitudes": {
    title: "Transformer une pensee vague en gratitude precise",
    summary:
      "Le journal devient plus utile quand il capture des details concrets plutot qu'une idee generale repetee machinalement.",
    estimatedReadMinutes: 4,
    sections: [
      {
        id: "specific",
        kind: "intro",
        title: "1. Partir d'un fait precis",
        body: "Au lieu d'ecrire seulement 'je suis reconnaissant', decrivez un moment, une personne ou un geste exact de la journee.",
      },
      {
        id: "impact",
        kind: "reflection",
        title: "2. Nommer l'effet sur vous",
        body: "Ajoutez une phrase sur l'impact emotionnel du moment retenu. C'est cela qui consolide la memoire positive.",
        bullets: [
          "Qu'est-ce que cela a change dans ma journee ?",
          "Quelle emotion exacte ai-je ressentie ?",
          "Qu'est-ce que j'aimerais retenir pour demain ?",
        ],
      },
      {
        id: "small",
        kind: "tip",
        title: "3. Rester bref mais vrai",
        body: "Trois phrases sinceres valent mieux qu'une page forcee. La regularite compte davantage que la longueur.",
      },
    ],
  },
  "Exercices de respiration": {
    title: "Une routine anti-stress de 90 secondes",
    summary:
      "Cette sequence courte aide a faire redescendre la tension sans interrompre completement votre activite.",
    estimatedReadMinutes: 2,
    sections: [
      {
        id: "ground",
        kind: "intro",
        title: "1. Revenir dans le corps",
        body: "Posez les deux pieds au sol et laissez les epaules tomber. Le systeme nerveux lit d'abord votre posture.",
      },
      {
        id: "box",
        kind: "exercise",
        title: "2. Cycle guide",
        body: "Essayez une respiration carree legere pour stabiliser l'attention sans creer d'inconfort.",
        bullets: [
          "Inspirer 4 secondes",
          "Bloquer 2 secondes",
          "Expirer 4 secondes",
          "Pause 2 secondes",
        ],
      },
      {
        id: "signal",
        kind: "quote",
        title: "Repere utile",
        body: "Quand l'expiration devient plus longue et les machoires moins serreess, le corps commence deja a sortir de l'alerte.",
      },
    ],
  },
  "Sons relaxants": {
    title: "Utiliser le son comme filet attentionnel",
    summary:
      "Les ambiances sonores ne servent pas seulement a masquer le bruit : elles offrent un support d'attention stable.",
    estimatedReadMinutes: 3,
    sections: [
      {
        id: "purpose",
        kind: "intro",
        title: "1. Choisir un son pour une intention",
        body: "Pluie fine pour ralentir, vagues pour fluidifier, bruit blanc pour filtrer l'environnement. Associez le son a une intention claire.",
      },
      {
        id: "duration",
        kind: "tip",
        title: "2. Limiter la duree au debut",
        body: "Commencez par 5 a 10 minutes. Une duree courte facilite l'adoption sans transformer la pratique en contrainte.",
      },
    ],
  },
  "Motivation du jour": {
    title: "Relancer l'elan avec un objectif minuscule",
    summary:
      "Quand l'energie est basse, la motivation revient mieux par l'action minimale que par une injonction generale a faire plus.",
    estimatedReadMinutes: 3,
    sections: [
      {
        id: "tiny",
        kind: "intro",
        title: "1. Reviser la taille de l'effort",
        body: "Choisissez une action realisable en moins de deux minutes. L'objectif est de redemarrer, pas d'optimiser.",
      },
      {
        id: "sequence",
        kind: "reflection",
        title: "2. Preparer l'action suivante",
        body: "Une fois la premiere etape terminee, decidez seulement de la suivante. La clarte sequencee protege contre la surcharge.",
      },
    ],
  },
  "Sommeil profond": {
    title: "Creer une descente progressive avant le coucher",
    summary:
      "Le sommeil vient plus facilement quand le corps recoit des signaux repetes de ralentissement avant l'endormissement.",
    estimatedReadMinutes: 4,
    sections: [
      {
        id: "light",
        kind: "tip",
        title: "1. Baisser les stimulations",
        body: "Reduisez la lumiere, les notifications et le rythme des interactions 20 a 30 minutes avant de dormir.",
      },
      {
        id: "routine",
        kind: "exercise",
        title: "2. Mini-routine de fermeture",
        body: "Enchainez trois gestes simples et toujours identiques pour signaler au cerveau que la journee se termine.",
        bullets: [
          "Ranger l'espace proche du lit",
          "Ecrire une pensee residuelle pour demain",
          "Faire 3 respirations lentes",
        ],
      },
    ],
  },
};

export const getDiscoverLesson = (
  item: DiscoverItem | undefined,
): DiscoverLesson | null => {
  if (!item) {
    return null;
  }

  return lessonsByTitle[item.title] ?? null;
};
