import { CubeDef, FaceTense, LevelDef, PartOfSpeech, Tense } from '../types';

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
  wh: {
    id: 'wh',
    labelRu: 'Вопрос / Наречие',
    shortRu: 'Вопрос',
    pluralRu: 'Вопросительные слова',
    symbol: '?',
    dotColor: '#A78BFA',
  },
  aux: {
    id: 'aux',
    labelRu: 'Вспом. глагол',
    shortRu: 'Вспом. гл.',
    pluralRu: 'Вспомогательные глаголы',
    symbol: '⚡',
    dotColor: '#38BDF8',
  },
  subject: {
    id: 'subject',
    labelRu: 'Подлежащее',
    shortRu: 'Кто?',
    pluralRu: 'Подлежащее (кто?)',
    symbol: '●',
    dotColor: '#34D399',
  },
  verb: {
    id: 'verb',
    labelRu: 'Основной глагол',
    shortRu: 'Глагол',
    pluralRu: 'Глаголы действия',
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
    shortRu: 'Этот/Тот',
    pluralRu: 'Определители',
    symbol: '◆',
    dotColor: '#2DD4BF',
  },
  noun: {
    id: 'noun',
    labelRu: 'Существительное',
    shortRu: 'Предмет',
    pluralRu: 'Существительные',
    symbol: '■',
    dotColor: '#818CF8',
  },
  adverb: {
    id: 'adverb',
    labelRu: 'Наречие времени',
    shortRu: 'Когда/Как',
    pluralRu: 'Наречия',
    symbol: '⏱',
    dotColor: '#FB923C',
  },
};

export const POS_ORDER: PartOfSpeech[] = [
  'wh',
  'aux',
  'subject',
  'verb',
  'preposition',
  'determiner',
  'noun',
  'adverb',
];

const makeAuxDo = (id: string, initialFaceIndex = 0): CubeDef => ({
  id,
  pos: 'aux',
  ruHint: 'помощник времени',
  initialFaceIndex,
  faces: [
    { text: 'do', tense: 'present', tag: 'Present', hint: 'Настоящее · I/you/we/they' },
    { text: 'does', tense: 'present', tag: 'Present 3л.', hint: 'Настоящее · he/she/it' },
    { text: 'did', tense: 'past', tag: 'Past', hint: 'Прошедшее · все лица' },
    { text: 'will', tense: 'future', tag: 'Future', hint: 'Будущее · все лица' },
  ],
});

const makeAuxBe = (id: string, initialFaceIndex = 0): CubeDef => ({
  id,
  pos: 'aux',
  ruHint: 'быть (состояние)',
  initialFaceIndex,
  faces: [
    { text: 'are', tense: 'present', tag: 'Present', hint: 'Настоящее · you/we/they' },
    { text: 'is', tense: 'present', tag: 'Present 3л.', hint: 'Настоящее · he/she/it' },
    { text: 'were', tense: 'past', tag: 'Past', hint: 'Прошедшее · you/we/they' },
    { text: 'will be', tense: 'future', tag: 'Future', hint: 'Будущее · быть' },
  ],
});

const makeDetThis = (id: string, initialFaceIndex = 0): CubeDef => ({
  id,
  pos: 'determiner',
  ruHint: 'этот / тот',
  initialFaceIndex,
  faces: [
    { text: 'this', tense: 'neutral', tag: 'ед. близко', hint: 'этот / эта / это' },
    { text: 'that', tense: 'neutral', tag: 'ед. далеко', hint: 'тот / та / то' },
    { text: 'these', tense: 'neutral', tag: 'мн. близко', hint: 'эти' },
    { text: 'those', tense: 'neutral', tag: 'мн. далеко', hint: 'те' },
  ],
});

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
      'В вопросе в прошедшем времени синий свет Past забирает на себя вспомогательный глагол did, а основной глагол hear остаётся в базовой форме V1.',
    slots: [
      {
        id: 's1',
        pos: 'wh',
        label: 'Вопрос',
        shortLabel: 'Вопрос',
        expectedCubeId: 'wh_how',
        expectedFaceText: 'How',
      },
      {
        id: 's2',
        pos: 'aux',
        label: 'Вспом. глагол',
        shortLabel: 'Вспом.',
        expectedCubeId: 'aux_do',
        expectedFaceText: 'did',
        tenseCarrier: true,
      },
      {
        id: 's3',
        pos: 'subject',
        label: 'Подлежащее',
        shortLabel: 'Кто?',
        expectedCubeId: 'subj_you',
        expectedFaceText: 'you',
      },
      {
        id: 's4',
        pos: 'verb',
        label: 'Глагол',
        shortLabel: 'Глагол',
        expectedCubeId: 'verb_hear',
        expectedFaceText: 'hear',
      },
      {
        id: 's5',
        pos: 'preposition',
        label: 'Предлог',
        shortLabel: 'Предлог',
        expectedCubeId: 'prep_about',
        expectedFaceText: 'about',
      },
      {
        id: 's6',
        pos: 'determiner',
        label: 'Определитель',
        shortLabel: 'Этот',
        expectedCubeId: 'det_this',
        expectedFaceText: 'this',
      },
      {
        id: 's7',
        pos: 'noun',
        label: 'Существительное',
        shortLabel: 'Предмет',
        expectedCubeId: 'noun_place',
        expectedFaceText: 'place',
      },
    ],
    cubes: [
      {
        id: 'wh_how',
        pos: 'wh',
        ruHint: 'как',
        faces: [{ text: 'How', tense: 'neutral', hint: 'Как' }],
      },
      {
        id: 'wh_where',
        pos: 'wh',
        ruHint: 'где',
        faces: [{ text: 'Where', tense: 'neutral', hint: 'Где' }],
      },
      makeAuxDo('aux_do', 0), // starts on 'do' (yellow) so user rotates vertically to 'did' (blue)!
      makeAuxBe('aux_be', 0),
      {
        id: 'subj_you',
        pos: 'subject',
        ruHint: 'вы / ты',
        faces: [{ text: 'you', tense: 'neutral', hint: 'вы / ты' }],
      },
      {
        id: 'subj_they',
        pos: 'subject',
        ruHint: 'они',
        faces: [{ text: 'they', tense: 'neutral', hint: 'они' }],
      },
      {
        id: 'verb_hear',
        pos: 'verb',
        ruHint: 'слышать',
        initialFaceIndex: 0,
        faces: [
          { text: 'hear', tense: 'base', tag: 'V1 Base', hint: 'Базовая форма' },
          { text: 'hears', tense: 'present', tag: 'Present +s', hint: 'Настоящее · he/she/it' },
          { text: 'heard', tense: 'past', tag: 'Past V2', hint: 'Прошедшее время' },
          { text: 'hearing', tense: 'continuous', tag: 'V-ing', hint: 'Процесс' },
        ],
      },
      {
        id: 'verb_know',
        pos: 'verb',
        ruHint: 'знать',
        initialFaceIndex: 0,
        faces: [
          { text: 'know', tense: 'base', tag: 'V1 Base', hint: 'Базовая форма' },
          { text: 'knows', tense: 'present', tag: 'Present +s', hint: 'Настоящее · he/she/it' },
          { text: 'knew', tense: 'past', tag: 'Past V2', hint: 'Прошедшее время' },
          { text: 'knowing', tense: 'continuous', tag: 'V-ing', hint: 'Процесс' },
        ],
      },
      {
        id: 'prep_about',
        pos: 'preposition',
        ruHint: 'о / об',
        faces: [{ text: 'about', tense: 'neutral', hint: 'о / об' }],
      },
      {
        id: 'prep_in',
        pos: 'preposition',
        ruHint: 'в',
        faces: [{ text: 'in', tense: 'neutral', hint: 'в' }],
      },
      makeDetThis('det_this', 0),
      {
        id: 'noun_place',
        pos: 'noun',
        ruHint: 'место',
        faces: [{ text: 'place', tense: 'neutral', hint: 'место' }],
      },
      {
        id: 'noun_city',
        pos: 'noun',
        ruHint: 'город',
        faces: [{ text: 'city', tense: 'neutral', hint: 'город' }],
      },
    ],
  },

  {
    id: 'level-2-present-q',
    number: 2,
    ruPhrase: 'Почему вам нравится это место?',
    targetTense: 'present',
    tenseNameEn: 'Present Simple · Question',
    tenseNameRu: 'Настоящее · Вопрос',
    sentenceType: 'question',
    punctuation: '?',
    explanation:
      'В настоящем времени фраза светится жёлтым: вспомогательный глагол do берёт жёлтый цвет Present (для you — именно do, не does), а like остаётся в базовой форме.',
    slots: [
      {
        id: 's1',
        pos: 'wh',
        label: 'Вопрос',
        shortLabel: 'Вопрос',
        expectedCubeId: 'wh_why',
        expectedFaceText: 'Why',
      },
      {
        id: 's2',
        pos: 'aux',
        label: 'Вспом. глагол',
        shortLabel: 'Вспом.',
        expectedCubeId: 'aux_do',
        expectedFaceText: 'do',
        tenseCarrier: true,
      },
      {
        id: 's3',
        pos: 'subject',
        label: 'Подлежащее',
        shortLabel: 'Кто?',
        expectedCubeId: 'subj_you',
        expectedFaceText: 'you',
      },
      {
        id: 's4',
        pos: 'verb',
        label: 'Глагол',
        shortLabel: 'Глагол',
        expectedCubeId: 'verb_like',
        expectedFaceText: 'like',
      },
      {
        id: 's5',
        pos: 'determiner',
        label: 'Определитель',
        shortLabel: 'Этот',
        expectedCubeId: 'det_this',
        expectedFaceText: 'this',
      },
      {
        id: 's6',
        pos: 'noun',
        label: 'Существительное',
        shortLabel: 'Предмет',
        expectedCubeId: 'noun_place',
        expectedFaceText: 'place',
      },
    ],
    cubes: [
      {
        id: 'wh_why',
        pos: 'wh',
        ruHint: 'почему',
        faces: [{ text: 'Why', tense: 'neutral', hint: 'Почему' }],
      },
      {
        id: 'wh_how',
        pos: 'wh',
        ruHint: 'как',
        faces: [{ text: 'How', tense: 'neutral', hint: 'Как' }],
      },
      makeAuxDo('aux_do', 2), // starts on 'did' (blue) so user spins to yellow 'do'!
      {
        id: 'subj_you',
        pos: 'subject',
        ruHint: 'вы / ты',
        faces: [{ text: 'you', tense: 'neutral', hint: 'вы / ты' }],
      },
      {
        id: 'subj_he',
        pos: 'subject',
        ruHint: 'он',
        faces: [{ text: 'he', tense: 'neutral', hint: 'он' }],
      },
      {
        id: 'verb_like',
        pos: 'verb',
        ruHint: 'нравиться / любить',
        initialFaceIndex: 0,
        faces: [
          { text: 'like', tense: 'base', tag: 'V1 Base', hint: 'Базовая форма' },
          { text: 'likes', tense: 'present', tag: 'Present +s', hint: 'Настоящее · he/she/it' },
          { text: 'liked', tense: 'past', tag: 'Past V2', hint: 'Прошедшее время' },
          { text: 'liking', tense: 'continuous', tag: 'V-ing', hint: 'Процесс' },
        ],
      },
      {
        id: 'verb_see',
        pos: 'verb',
        ruHint: 'видеть',
        initialFaceIndex: 0,
        faces: [
          { text: 'see', tense: 'base', tag: 'V1 Base', hint: 'Базовая форма' },
          { text: 'sees', tense: 'present', tag: 'Present +s', hint: 'Настоящее · he/she/it' },
          { text: 'saw', tense: 'past', tag: 'Past V2', hint: 'Прошедшее время' },
          { text: 'seeing', tense: 'continuous', tag: 'V-ing', hint: 'Процесс' },
        ],
      },
      makeDetThis('det_this', 1), // starts on 'that' so user can spin to 'this'!
      {
        id: 'noun_place',
        pos: 'noun',
        ruHint: 'место',
        faces: [{ text: 'place', tense: 'neutral', hint: 'место' }],
      },
      {
        id: 'noun_cafe',
        pos: 'noun',
        ruHint: 'кафе',
        faces: [{ text: 'cafe', tense: 'neutral', hint: 'кафе' }],
      },
    ],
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
      'Красное свечение — будущее время! Крутим вспомогательный глагол до красной грани will, а основной глагол visit остаётся в базовой форме.',
    slots: [
      {
        id: 's1',
        pos: 'wh',
        label: 'Вопрос',
        shortLabel: 'Вопрос',
        expectedCubeId: 'wh_when',
        expectedFaceText: 'When',
      },
      {
        id: 's2',
        pos: 'aux',
        label: 'Вспом. глагол',
        shortLabel: 'Вспом.',
        expectedCubeId: 'aux_do',
        expectedFaceText: 'will',
        tenseCarrier: true,
      },
      {
        id: 's3',
        pos: 'subject',
        label: 'Подлежащее',
        shortLabel: 'Кто?',
        expectedCubeId: 'subj_you',
        expectedFaceText: 'you',
      },
      {
        id: 's4',
        pos: 'verb',
        label: 'Глагол',
        shortLabel: 'Глагол',
        expectedCubeId: 'verb_visit',
        expectedFaceText: 'visit',
      },
      {
        id: 's5',
        pos: 'determiner',
        label: 'Определитель',
        shortLabel: 'Этот',
        expectedCubeId: 'det_this',
        expectedFaceText: 'this',
      },
      {
        id: 's6',
        pos: 'noun',
        label: 'Существительное',
        shortLabel: 'Предмет',
        expectedCubeId: 'noun_place',
        expectedFaceText: 'place',
      },
    ],
    cubes: [
      {
        id: 'wh_when',
        pos: 'wh',
        ruHint: 'когда',
        faces: [{ text: 'When', tense: 'neutral', hint: 'Когда' }],
      },
      {
        id: 'wh_where',
        pos: 'wh',
        ruHint: 'где',
        faces: [{ text: 'Where', tense: 'neutral', hint: 'Где' }],
      },
      makeAuxDo('aux_do', 0), // starts on yellow 'do', user spins to red 'will'!
      {
        id: 'subj_you',
        pos: 'subject',
        ruHint: 'ты / вы',
        faces: [{ text: 'you', tense: 'neutral', hint: 'ты / вы' }],
      },
      {
        id: 'subj_we',
        pos: 'subject',
        ruHint: 'мы',
        faces: [{ text: 'we', tense: 'neutral', hint: 'мы' }],
      },
      {
        id: 'verb_visit',
        pos: 'verb',
        ruHint: 'посетить',
        initialFaceIndex: 0,
        faces: [
          { text: 'visit', tense: 'base', tag: 'V1 Base', hint: 'Базовая форма' },
          { text: 'visits', tense: 'present', tag: 'Present +s', hint: 'Настоящее · he/she/it' },
          { text: 'visited', tense: 'past', tag: 'Past V2', hint: 'Прошедшее время' },
          { text: 'visiting', tense: 'continuous', tag: 'V-ing', hint: 'Процесс' },
        ],
      },
      {
        id: 'verb_find',
        pos: 'verb',
        ruHint: 'найти',
        initialFaceIndex: 0,
        faces: [
          { text: 'find', tense: 'base', tag: 'V1 Base', hint: 'Базовая форма' },
          { text: 'finds', tense: 'present', tag: 'Present +s', hint: 'Настоящее · he/she/it' },
          { text: 'found', tense: 'past', tag: 'Past V2', hint: 'Прошедшее время' },
          { text: 'finding', tense: 'continuous', tag: 'V-ing', hint: 'Процесс' },
        ],
      },
      makeDetThis('det_this', 0),
      {
        id: 'noun_place',
        pos: 'noun',
        ruHint: 'место',
        faces: [{ text: 'place', tense: 'neutral', hint: 'место' }],
      },
      {
        id: 'noun_museum',
        pos: 'noun',
        ruHint: 'музей',
        faces: [{ text: 'museum', tense: 'neutral', hint: 'музей' }],
      },
    ],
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
      'В утвердительном предложении вспомогательного did нет — поэтому синий свет прошедшего времени берёт на себя сам основной глагол: hear → heard!',
    slots: [
      {
        id: 's1',
        pos: 'subject',
        label: 'Подлежащее',
        shortLabel: 'Кто?',
        expectedCubeId: 'subj_i',
        expectedFaceText: 'I',
      },
      {
        id: 's2',
        pos: 'verb',
        label: 'Глагол',
        shortLabel: 'Глагол',
        expectedCubeId: 'verb_hear',
        expectedFaceText: 'heard',
        tenseCarrier: true,
      },
      {
        id: 's3',
        pos: 'preposition',
        label: 'Предлог',
        shortLabel: 'Предлог',
        expectedCubeId: 'prep_about',
        expectedFaceText: 'about',
      },
      {
        id: 's4',
        pos: 'determiner',
        label: 'Определитель',
        shortLabel: 'Этот',
        expectedCubeId: 'det_this',
        expectedFaceText: 'this',
      },
      {
        id: 's5',
        pos: 'noun',
        label: 'Существительное',
        shortLabel: 'Предмет',
        expectedCubeId: 'noun_place',
        expectedFaceText: 'place',
      },
      {
        id: 's6',
        pos: 'adverb',
        label: 'Когда?',
        shortLabel: 'Когда',
        expectedCubeId: 'adv_yesterday',
        expectedFaceText: 'yesterday',
      },
    ],
    cubes: [
      {
        id: 'subj_i',
        pos: 'subject',
        ruHint: 'я',
        faces: [{ text: 'I', tense: 'neutral', hint: 'я' }],
      },
      {
        id: 'subj_we',
        pos: 'subject',
        ruHint: 'мы',
        faces: [{ text: 'We', tense: 'neutral', hint: 'мы' }],
      },
      {
        id: 'verb_hear',
        pos: 'verb',
        ruHint: 'слышать',
        initialFaceIndex: 0, // starts on base 'hear', user must rotate to blue 'heard'!
        faces: [
          { text: 'hear', tense: 'base', tag: 'V1 Base', hint: 'Базовая форма' },
          { text: 'hears', tense: 'present', tag: 'Present +s', hint: 'Настоящее · he/she/it' },
          { text: 'heard', tense: 'past', tag: 'Past V2', hint: 'Прошедшее время' },
          { text: 'hearing', tense: 'continuous', tag: 'V-ing', hint: 'Процесс' },
        ],
      },
      {
        id: 'verb_read',
        pos: 'verb',
        ruHint: 'читать',
        initialFaceIndex: 0,
        faces: [
          { text: 'read', tense: 'base', tag: 'V1 Base', hint: 'Базовая форма' },
          { text: 'reads', tense: 'present', tag: 'Present +s', hint: 'Настоящее · he/she/it' },
          { text: 'read', tense: 'past', tag: 'Past V2', hint: 'Прошедшее (ред)' },
          { text: 'reading', tense: 'continuous', tag: 'V-ing', hint: 'Процесс' },
        ],
      },
      {
        id: 'prep_about',
        pos: 'preposition',
        ruHint: 'о / об',
        faces: [{ text: 'about', tense: 'neutral', hint: 'о / об' }],
      },
      {
        id: 'prep_at',
        pos: 'preposition',
        ruHint: 'в / у',
        faces: [{ text: 'at', tense: 'neutral', hint: 'в / у' }],
      },
      makeDetThis('det_this', 0),
      {
        id: 'noun_place',
        pos: 'noun',
        ruHint: 'место',
        faces: [{ text: 'place', tense: 'neutral', hint: 'место' }],
      },
      {
        id: 'adv_yesterday',
        pos: 'adverb',
        ruHint: 'вчера',
        faces: [{ text: 'yesterday', tense: 'past', tag: 'Past', hint: 'вчера' }],
      },
      {
        id: 'adv_tomorrow',
        pos: 'adverb',
        ruHint: 'завтра',
        faces: [{ text: 'tomorrow', tense: 'future', tag: 'Future', hint: 'завтра' }],
      },
    ],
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
      'С подлежащим She / He / It в настоящем времени глагол получает жёлтую грань с окончанием -s/-es: go → goes. А наречие частоты often стоит прямо перед глаголом.',
    slots: [
      {
        id: 's1',
        pos: 'subject',
        label: 'Подлежащее',
        shortLabel: 'Кто?',
        expectedCubeId: 'subj_she',
        expectedFaceText: 'She',
      },
      {
        id: 's2',
        pos: 'adverb',
        label: 'Как часто?',
        shortLabel: 'Частота',
        expectedCubeId: 'adv_often',
        expectedFaceText: 'often',
      },
      {
        id: 's3',
        pos: 'verb',
        label: 'Глагол',
        shortLabel: 'Глагол',
        expectedCubeId: 'verb_go',
        expectedFaceText: 'goes',
        tenseCarrier: true,
      },
      {
        id: 's4',
        pos: 'preposition',
        label: 'Предлог',
        shortLabel: 'Куда',
        expectedCubeId: 'prep_to',
        expectedFaceText: 'to',
      },
      {
        id: 's5',
        pos: 'determiner',
        label: 'Определитель',
        shortLabel: 'Это',
        expectedCubeId: 'det_this',
        expectedFaceText: 'this',
      },
      {
        id: 's6',
        pos: 'noun',
        label: 'Существительное',
        shortLabel: 'Куда',
        expectedCubeId: 'noun_cafe',
        expectedFaceText: 'cafe',
      },
    ],
    cubes: [
      {
        id: 'subj_she',
        pos: 'subject',
        ruHint: 'она',
        faces: [{ text: 'She', tense: 'neutral', hint: 'она' }],
      },
      {
        id: 'subj_they',
        pos: 'subject',
        ruHint: 'они',
        faces: [{ text: 'They', tense: 'neutral', hint: 'они' }],
      },
      {
        id: 'adv_often',
        pos: 'adverb',
        ruHint: 'часто',
        faces: [{ text: 'often', tense: 'present', tag: 'Present', hint: 'часто' }],
      },
      {
        id: 'adv_never',
        pos: 'adverb',
        ruHint: 'никогда',
        faces: [{ text: 'never', tense: 'neutral', hint: 'никогда' }],
      },
      {
        id: 'verb_go',
        pos: 'verb',
        ruHint: 'ходить / идти',
        initialFaceIndex: 0,
        faces: [
          { text: 'go', tense: 'base', tag: 'V1 Base', hint: 'Базовая форма' },
          { text: 'goes', tense: 'present', tag: 'Present +es', hint: 'Настоящее · he/she/it' },
          { text: 'went', tense: 'past', tag: 'Past V2', hint: 'Прошедшее время' },
          { text: 'going', tense: 'continuous', tag: 'V-ing', hint: 'Процесс' },
        ],
      },
      {
        id: 'prep_to',
        pos: 'preposition',
        ruHint: 'в (направление)',
        faces: [{ text: 'to', tense: 'neutral', hint: 'в / к' }],
      },
      {
        id: 'prep_from',
        pos: 'preposition',
        ruHint: 'из',
        faces: [{ text: 'from', tense: 'neutral', hint: 'из / от' }],
      },
      makeDetThis('det_this', 0),
      {
        id: 'noun_cafe',
        pos: 'noun',
        ruHint: 'кафе',
        faces: [{ text: 'cafe', tense: 'neutral', hint: 'кафе' }],
      },
      {
        id: 'noun_park',
        pos: 'noun',
        ruHint: 'парк',
        faces: [{ text: 'park', tense: 'neutral', hint: 'парк' }],
      },
    ],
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
      'В будущем времени красный свет Future всегда держит вспомогательный глагол will прямо после подлежащего, а основной глагол see остаётся в базовой форме V1.',
    slots: [
      {
        id: 's1',
        pos: 'subject',
        label: 'Подлежащее',
        shortLabel: 'Кто?',
        expectedCubeId: 'subj_we',
        expectedFaceText: 'We',
      },
      {
        id: 's2',
        pos: 'aux',
        label: 'Вспом. глагол',
        shortLabel: 'Вспом.',
        expectedCubeId: 'aux_do',
        expectedFaceText: 'will',
        tenseCarrier: true,
      },
      {
        id: 's3',
        pos: 'verb',
        label: 'Глагол',
        shortLabel: 'Глагол',
        expectedCubeId: 'verb_see',
        expectedFaceText: 'see',
      },
      {
        id: 's4',
        pos: 'determiner',
        label: 'Определитель',
        shortLabel: 'Этот',
        expectedCubeId: 'det_this',
        expectedFaceText: 'this',
      },
      {
        id: 's5',
        pos: 'noun',
        label: 'Существительное',
        shortLabel: 'Предмет',
        expectedCubeId: 'noun_city',
        expectedFaceText: 'city',
      },
      {
        id: 's6',
        pos: 'adverb',
        label: 'Когда?',
        shortLabel: 'Когда',
        expectedCubeId: 'adv_tomorrow',
        expectedFaceText: 'tomorrow',
      },
    ],
    cubes: [
      {
        id: 'subj_we',
        pos: 'subject',
        ruHint: 'мы',
        faces: [{ text: 'We', tense: 'neutral', hint: 'мы' }],
      },
      {
        id: 'subj_i',
        pos: 'subject',
        ruHint: 'я',
        faces: [{ text: 'I', tense: 'neutral', hint: 'я' }],
      },
      makeAuxDo('aux_do', 2), // starts on blue 'did', spin to red 'will'!
      {
        id: 'verb_see',
        pos: 'verb',
        ruHint: 'видеть',
        initialFaceIndex: 2, // starts on blue 'saw' to teach returning verb to base when 'will' takes future!
        faces: [
          { text: 'see', tense: 'base', tag: 'V1 Base', hint: 'Базовая форма' },
          { text: 'sees', tense: 'present', tag: 'Present +s', hint: 'Настоящее · he/she/it' },
          { text: 'saw', tense: 'past', tag: 'Past V2', hint: 'Прошедшее время' },
          { text: 'seeing', tense: 'continuous', tag: 'V-ing', hint: 'Процесс' },
        ],
      },
      {
        id: 'verb_leave',
        pos: 'verb',
        ruHint: 'покидать',
        initialFaceIndex: 0,
        faces: [
          { text: 'leave', tense: 'base', tag: 'V1 Base', hint: 'Базовая форма' },
          { text: 'leaves', tense: 'present', tag: 'Present +s', hint: 'Настоящее · he/she/it' },
          { text: 'left', tense: 'past', tag: 'Past V2', hint: 'Прошедшее время' },
          { text: 'leaving', tense: 'continuous', tag: 'V-ing', hint: 'Процесс' },
        ],
      },
      makeDetThis('det_this', 0),
      {
        id: 'noun_city',
        pos: 'noun',
        ruHint: 'город',
        faces: [{ text: 'city', tense: 'neutral', hint: 'город' }],
      },
      {
        id: 'noun_place',
        pos: 'noun',
        ruHint: 'место',
        faces: [{ text: 'place', tense: 'neutral', hint: 'место' }],
      },
      {
        id: 'adv_tomorrow',
        pos: 'adverb',
        ruHint: 'завтра',
        faces: [{ text: 'tomorrow', tense: 'future', tag: 'Future', hint: 'завтра' }],
      },
      {
        id: 'adv_yesterday',
        pos: 'adverb',
        ruHint: 'вчера',
        faces: [{ text: 'yesterday', tense: 'past', tag: 'Past', hint: 'вчера' }],
      },
    ],
  },
];
