import lylahKaiaImg from '../assets/testimonials/lylah-kaia.webp';
import elioraImg from '../assets/testimonials/eliora.webp';

/** One piece of a parent's answer. Highlighted pieces are the reassuring moments a skimming parent should catch. */
export interface AnswerPart {
  text: string;
  highlight?: boolean;
}

export interface Testimonial {
  id: string;
  /** The parent's answer, in their own words, split so the key phrases can be highlighted. */
  answer: AnswerPart[];
  family: string;
  image: string;
  imageAlt: string;
  /** object-position for the 3:2 crop of the portrait photo, so every face stays in frame. */
  imagePosition: string;
}

// Real families only, each with their permission (see Marketing/Guardrails.md in eden-context).
// Each family was asked "How is [child] finding Eden Music Academy?", shown once above the cards.
export const testimonials: Testimonial[] = [
  {
    id: 'lylah-kaia',
    answer: [
      {
        text: 'Elijah has been a really good teacher to them and I can really see their improvements compared to their previous teacher. We like it here so much that ',
      },
      { text: 'we ended up referring two of our family friends', highlight: true },
      { text: '.' },
    ],
    family: "Lylah and Kaia's family",
    image: lylahKaiaImg,
    imageAlt: 'Lylah and Kaia smiling with their family at the Eden Music Academy studio',
    imagePosition: '50% 30%',
  },
  {
    id: 'eliora',
    answer: [
      { text: "She's really enjoying it, the teacher is great and " },
      { text: "she's already looking forward to each session", highlight: true },
      { text: '.' },
    ],
    family: "Eliora's family",
    image: elioraImg,
    imageAlt: 'Eliora smiling with her family at the Eden Music Academy studio',
    imagePosition: '50% 40%',
  },
];
