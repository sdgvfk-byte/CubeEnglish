import { FaceTense, LevelDef, PartOfSpeech, Tense } from '../types';
import { buildLevelVocab } from './vocab';

export interface TenseTheme {
  id: Tense;
  labelRu: string;
  shortRu: string;
  colorHex: string;
  glowRgba: string;
  softBg: string;
  borderHex: string;
  textClass: string;
  badgeBgClass: string;
  ringClass: string;
}

export const TENSE_THEMES: Record<Tense, TenseTheme> = {
  past: {
    id: 'past',
    labelRu: 'Прошедшее время',
    shortRu: 'Прошедшее',
    colorHex: '#38BDF8',
    glowRgba: 'rgba(56, 189, 248, 0.58)',
    softBg: 'rgba(37, 99, 235, 0.16)',
    borderHex: '#38BDF8',
    textClass: 'text-sky-300',
    badgeBgClass: 'bg-sky-500/20 border-sky-400/50 text-sky-200',
    ringClass: 'ring-sky-400/60',
  },
  present: {
    id: 'present',
    labelRu: 'Настоящее время',
    shortRu: 'Настоящее',
    colorHex: '#FACC15',
    glowRgba: 'rgba(250, 204, 21, 0.56)',
    softBg: 'rgba(234, 179, 8, 0.15)',
    borderHex: '#FACC15',
    textClass: 'text-amber-300',
    badgeBgClass: 'bg-amber-400/20 border-amber-400/50 text-amber-200',
    ringClass: 'ring-amber-400/60',
  },
  future: {
    id: 'future',
    labelRu: 'Будущее время',
    shortRu: 'Будущее',
    colorHex: '#FB7185',
    glowRgba: 'rgba(251, 113, 133, 0.58)',
    softBg: 'rgba(225, 29, 72, 0.16)',
    borderHex: '#FB7185',
    textClass: 'text-rose-300',
    badgeBgClass: 'bg-rose-500/20 border-rose-400/50 text-rose-200',
    ringClass: 'ring-rose-400/60',
  },
};

export interface FaceVisualStyle {
  border: string;
  glow: string;
  surface: string;
  text: string;
  tagBg: string;
  tagText: string;
  puddle: string;
}

export const FACE_VISUALS: Record<FaceTense, FaceVisualStyle> = {
  past: {
    border: 'rgba(56, 189, 248, 0.92)',
    glow: '0 0 22px rgba(56, 189, 248, 0.65), inset 0 0 16px rgba(56, 189, 248, 0.25)',
    surface: 'linear-gradient(160deg, rgba(14, 46, 86, 0.96) 0%, rgba(12, 27, 54, 0.98) 100%)',
    text: '#E0F2FE',
    tagBg: 'rgba(56, 189, 248, 0.25)',
    tagText: '#7DD3FC',
    puddle: 'rgba(56, 189, 248, 0.42)',
  },
  present: {
    border: 'rgba(250, 204, 21, 0.92)',
    glow: '0 0 22px rgba(250, 204, 21, 0.6), inset 0 0 16px rgba(250, 204, 21, 0.24)',
    surface: 'linear-gradient(160deg, rgba(74, 53, 12, 0.96) 0%, rgba(40, 29, 10, 0.98) 100%)',
    text: '#FEF9C3',
    tagBg: 'rgba(250, 204, 21, 0.24)',
    tagText: '#FDE047',
    puddle: 'rgba(250, 204, 21, 0.4)',
  },
  future: {
    border: 'rgba(251, 113, 133, 0.92)',
    glow: '0 0 22px rgba(251, 113, 133, 0.65), inset 0 0 16px rgba(251, 113, 133, 0.24)',
    surface: 'linear-gradient(160deg, rgba(84, 18, 36, 0.96) 0%, rgba(46, 11, 22, 0.98) 100%)',
    text: '#FFE4E6',
    tagBg: 'rgba(251, 113, 133, 0.25)',
    tagText: '#FDA4AF',
    puddle: 'rgba(251, 113, 133, 0.42)',
  },
  base: {
    border: 'rgba(148, 163, 184, 0.45)',
    glow: '0 6px 18px rgba(0, 0, 0, 0.45), inset 0 1px 0 rgba(255, 255, 255, 0.14)',
    surface: 'linear-gradient(160deg, rgba(35, 43, 62, 0.97) 0%, rgba(20, 25, 39, 0.99) 100%)',
    text: '#F8FAFC',
    tagBg: 'rgba(148, 163, 184, 0.18)',
    tagText: '#CBD5E1',
    puddle: 'rgba(148, 163, 184, 0.15)',
  },
  continuous: {
    border: 'rgba(167, 139, 250, 0.72)',
    glow: '0 0 18px rgba(167, 139, 250, 0.42), inset 0 0 12px rgba(167, 139, 250, 0.18)',
    surface: 'linear-gradient(160deg, rgba(46, 28, 76, 0.96) 0%, rgba(25, 17, 45, 0.98) 100%)',
    text: '#EDE9FE',
    tagBg: 'rgba(167, 139, 250, 0.22)',
    tagText: '#C4B5FD',
    puddle: 'rgba(167, 139, 250, 0.3)',
  },
  neutral: {
    border: 'rgba(148, 163, 184, 0.34)',
    glow: '0 6px 16px rgba(0, 0, 0, 0.42), inset 0 1px 0 rgba(255, 255, 255, 0.12)',
    surface: 'linear-gradient(160deg, rgba(30, 36, 52, 0.97) 0%, rgba(18, 22, 34, 0.99) 100%)',
    text: '#F1F5F9',
    tagBg: 'rgba(148, 163, 184, 0.14)',
    tagText: '#94A3B8',
    puddle: 'rgba(148, 163, 184, 0.1)',
  },
};

export interface PosMeta {
  id: PartOfSpeech;
  labelRu: string;
  shortRu: string;
  pluralRu: string;
  symbol: string;
  dotColor: string;
}

export const POS_META: Record<PartOfSpeech, PosMeta> = {
  aux: {
    id: 'aux',
    labelRu: 'Вспом. глагол',
    shortRu: 'Вспом.',
    pluralRu: 'Вспомогательные',
    symbol: '⚡',
    dotColor: '#38BDF8',
  },
  wh: {
    id: 'wh',
    labelRu: 'Вопрос / Наречие',
    shortRu: 'Вопрос',
    pluralRu: 'Вопросы',
    symbol: '?',
    dotColor: '#A78BFA',
  },
  subject: {
    id: 'subject',
    labelRu: 'Подлежащее',
    shortRu: 'Кто?',
    pluralRu: 'Подлежащее',
    symbol: '●',
    dotColor: '#34D399',
  },
  verb: {
    id: 'verb',
    labelRu: 'Основной глагол',
    shortRu: 'Глагол',
    pluralRu: 'Глаголы',
    symbol: '▶',
    dotColor: '#FBBF24',
  },
  preposition: {
    id: 'preposition',
    labelRu: 'Предлог',
    shortRu: 'Предлог',
    pluralRu: 'Предлоги',
    symbol: '↔',
    dotColor: '#F472B6',
  },
  determiner: {
    id: 'determiner',
    labelRu: 'Определитель',
    shortRu: 'Этот',
    pluralRu: 'Определители',
    symbol: '◆',
    dotColor: '#2DD4BF',
  },
  noun: {
    id: 'noun',
    labelRu: 'Существительное',
    shortRu: 'Предмет',
    pluralRu: 'Существит.',
    symbol: '■',
    dotColor: '#818CF8',
  },
  adverb: {
    id: 'adverb',
    labelRu: 'Наречие времени',
    shortRu: 'Когда',
    pluralRu: 'Наречия',
    symbol: '⏱',
    dotColor: '#FB923C',
  },
};

/** Auxiliary verb column is ALWAYS first! */
export const POS_ORDER: PartOfSpeech[] = [
  'aux',
  'wh',
  'subject',
  'verb',
  'preposition',
  'determiner',
  'noun',
  'adverb',
];

export const LEVELS: LevelDef[] = [
  {
    id: 'level-1-past-q',
    number: 1,
    ruPhrase: 'Как вы услышали об этом месте?',
    targetTense: 'past',
    tenseNameEn: 'Past Simple · Question',
    tenseNameRu: 'Прошедшее · Вопрос',
    sentenceType: 'question',
    punctuation: '?',
    explanation:
      'Нижняя грань куба — прошедшее время (тянем снизу вверх ↑). В вопросе синий свет Past забирает вспомогательный глагол did, а hear остаётся в базовой форме.',
    slots: [
      { id: 's1', pos: 'wh', label: 'Вопрос', shortLabel: 'Вопрос', expectedCubeId: 'wh_how', expectedFaceText: 'How' },
      { id: 's2', pos: 'aux', label: 'Вспом. глагол', shortLabel: 'Вспом.', expectedCubeId: 'aux_do', expectedFaceText: 'did', tenseCarrier: true },
      { id: 's3', pos: 'subject', label: 'Подлежащее', shortLabel: 'Кто?', expectedCubeId: 'subj_you', expectedFaceText: 'you' },
      { id: 's4', pos: 'verb', label: 'Глагол', shortLabel: 'Глагол', expectedCubeId: 'verb_hear', expectedFaceText: 'hear' },
      { id: 's5', pos: 'preposition', label: 'Предлог', shortLabel: 'Предлог', expectedCubeId: 'prep_about', expectedFaceText: 'about' },
      { id: 's6', pos: 'determiner', label: 'Определитель', shortLabel: 'Этот', expectedCubeId: 'det_this', expectedFaceText: 'this' },
      { id: 's7', pos: 'noun', label: 'Существительное', shortLabel: 'Предмет', expectedCubeId: 'noun_place', expectedFaceText: 'place' },
    ],
    cubes: buildLevelVocab(1),
  },

  {
    id: 'level-2-present-q',
    number: 2,
    ruPhrase: 'Почему ему нравится это место?',
    targetTense: 'present',
    tenseNameEn: 'Present Simple · 3rd Person',
    tenseNameRu: 'Настоящее · Вопрос',
    sentenceType: 'question',
    punctuation: '?',
    explanation:
      'Внутри настоящего времени крутим кубик влево-вправо ← →: для he/she/it вместо do выбираем жёлтую форму does, а like остаётся в базе.',
    slots: [
      { id: 's1', pos: 'wh', label: 'Вопрос', shortLabel: 'Вопрос', expectedCubeId: 'wh_why', expectedFaceText: 'Why' },
      { id: 's2', pos: 'aux', label: 'Вспом. глагол', shortLabel: 'Вспом.', expectedCubeId: 'aux_do', expectedFaceText: 'does', tenseCarrier: true },
      { id: 's3', pos: 'subject', label: 'Подлежащее', shortLabel: 'Кто?', expectedCubeId: 'subj_he', expectedFaceText: 'he' },
      { id: 's4', pos: 'verb', label: 'Глагол', shortLabel: 'Глагол', expectedCubeId: 'verb_like', expectedFaceText: 'like' },
      { id: 's5', pos: 'determiner', label: 'Определитель', shortLabel: 'Этот', expectedCubeId: 'det_this', expectedFaceText: 'this' },
      { id: 's6', pos: 'noun', label: 'Существительное', shortLabel: 'Предмет', expectedCubeId: 'noun_place', expectedFaceText: 'place' },
    ],
    cubes: buildLevelVocab(2),
  },

  {
    id: 'level-3-future-q',
    number: 3,
    ruPhrase: 'Когда ты посетишь это место?',
    targetTense: 'future',
    tenseNameEn: 'Future Simple · Question',
    tenseNameRu: 'Будущее · Вопрос',
    sentenceType: 'question',
    punctuation: '?',
    explanation:
      'Верхняя грань куба — будущее время (тянем сверху вниз ↓). Прокручиваем do сверху вниз до красной грани will, а visit остаётся в базовой форме.',
    slots: [
      { id: 's1', pos: 'wh', label: 'Вопрос', shortLabel: 'Вопрос', expectedCubeId: 'wh_when', expectedFaceText: 'When' },
      { id: 's2', pos: 'aux', label: 'Вспом. глагол', shortLabel: 'Вспом.', expectedCubeId: 'aux_do', expectedFaceText: 'will', tenseCarrier: true },
      { id: 's3', pos: 'subject', label: 'Подлежащее', shortLabel: 'Кто?', expectedCubeId: 'subj_you', expectedFaceText: 'you' },
      { id: 's4', pos: 'verb', label: 'Глагол', shortLabel: 'Глагол', expectedCubeId: 'verb_visit', expectedFaceText: 'visit' },
      { id: 's5', pos: 'determiner', label: 'Определитель', shortLabel: 'Этот', expectedCubeId: 'det_this', expectedFaceText: 'this' },
      { id: 's6', pos: 'noun', label: 'Существительное', shortLabel: 'Предмет', expectedCubeId: 'noun_place', expectedFaceText: 'place' },
    ],
    cubes: buildLevelVocab(3),
  },

  {
    id: 'level-4-past-stmt',
    number: 4,
    ruPhrase: 'Я услышал об этом месте вчера',
    targetTense: 'past',
    tenseNameEn: 'Past Simple · Statement',
    tenseNameRu: 'Прошедшее · Утверждение',
    sentenceType: 'statement',
    punctuation: '.',
    explanation:
      'В утвердительной фразе нет вспомогательного did — поэтому открываем нижнюю синюю грань на самом глаголе hear (снизу вверх ↑ → heard)!',
    slots: [
      { id: 's1', pos: 'subject', label: 'Подлежащее', shortLabel: 'Кто?', expectedCubeId: 'subj_i', expectedFaceText: 'I' },
      { id: 's2', pos: 'verb', label: 'Глагол', shortLabel: 'Глагол', expectedCubeId: 'verb_hear', expectedFaceText: 'heard', tenseCarrier: true },
      { id: 's3', pos: 'preposition', label: 'Предлог', shortLabel: 'Предлог', expectedCubeId: 'prep_about', expectedFaceText: 'about' },
      { id: 's4', pos: 'determiner', label: 'Определитель', shortLabel: 'Этот', expectedCubeId: 'det_this', expectedFaceText: 'this' },
      { id: 's5', pos: 'noun', label: 'Существительное', shortLabel: 'Предмет', expectedCubeId: 'noun_place', expectedFaceText: 'place' },
      { id: 's6', pos: 'adverb', label: 'Когда?', shortLabel: 'Когда', expectedCubeId: 'adv_yesterday', expectedFaceText: 'yesterday' },
    ],
    cubes: buildLevelVocab(4),
  },

  {
    id: 'level-5-present-3rd',
    number: 5,
    ruPhrase: 'Она часто ходит в это кафе',
    targetTense: 'present',
    tenseNameEn: 'Present Simple · 3rd Person',
    tenseNameRu: 'Настоящее · 3-е лицо',
    sentenceType: 'statement',
    punctuation: '.',
    explanation:
      'Для She остаёмся в настоящем времени и крутим глагол go влево-вправо ← → до жёлтой формы goes!',
    slots: [
      { id: 's1', pos: 'subject', label: 'Подлежащее', shortLabel: 'Кто?', expectedCubeId: 'subj_she', expectedFaceText: 'She' },
      { id: 's2', pos: 'adverb', label: 'Как часто?', shortLabel: 'Частота', expectedCubeId: 'adv_often', expectedFaceText: 'often' },
      { id: 's3', pos: 'verb', label: 'Глагол', shortLabel: 'Глагол', expectedCubeId: 'verb_go', expectedFaceText: 'goes', tenseCarrier: true },
      { id: 's4', pos: 'preposition', label: 'Предлог', shortLabel: 'Куда', expectedCubeId: 'prep_to', expectedFaceText: 'to' },
      { id: 's5', pos: 'determiner', label: 'Определитель', shortLabel: 'Это', expectedCubeId: 'det_this', expectedFaceText: 'this' },
      { id: 's6', pos: 'noun', label: 'Существительное', shortLabel: 'Куда', expectedCubeId: 'noun_cafe', expectedFaceText: 'cafe' },
    ],
    cubes: buildLevelVocab(5),
  },

  {
    id: 'level-6-future-stmt',
    number: 6,
    ruPhrase: 'Мы увидим этот город завтра',
    targetTense: 'future',
    tenseNameEn: 'Future Simple · Statement',
    tenseNameRu: 'Будущее · Утверждение',
    sentenceType: 'statement',
    punctuation: '.',
    explanation:
      'В будущем времени красный свет Future держит will (верхняя грань do, сверху вниз ↓), а основной глагол see остаётся в базовой форме.',
    slots: [
      { id: 's1', pos: 'subject', label: 'Подлежащее', shortLabel: 'Кто?', expectedCubeId: 'subj_we', expectedFaceText: 'We' },
      { id: 's2', pos: 'aux', label: 'Вспом. глагол', shortLabel: 'Вспом.', expectedCubeId: 'aux_do', expectedFaceText: 'will', tenseCarrier: true },
      { id: 's3', pos: 'verb', label: 'Глагол', shortLabel: 'Глагол', expectedCubeId: 'verb_see', expectedFaceText: 'see' },
      { id: 's4', pos: 'determiner', label: 'Определитель', shortLabel: 'Этот', expectedCubeId: 'det_this', expectedFaceText: 'this' },
      { id: 's5', pos: 'noun', label: 'Существительное', shortLabel: 'Предмет', expectedCubeId: 'noun_city', expectedFaceText: 'city' },
      { id: 's6', pos: 'adverb', label: 'Когда?', shortLabel: 'Когда', expectedCubeId: 'adv_tomorrow', expectedFaceText: 'tomorrow' },
    ],
    cubes: buildLevelVocab(6),
  },
];
