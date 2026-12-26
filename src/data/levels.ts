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
    shortRu: 'Вспом.',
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
    shortRu: 'Этот',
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
    shortRu: 'Когда',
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

/** Every auxiliary & verb ALWAYS rests in the bottom bank at Present (simple form, index 0)! */
const makeAuxDo = (id: string): CubeDef => ({
  id,
  pos: 'aux',
  ruHint: 'помощник',
  matrix: {
    future: [
      { text: 'will', tense: 'future', tag: 'Future', hint: 'Будущее · простое' },
      { text: 'will be', tense: 'future', tag: 'Future · be', hint: 'Будущее · процесс' },
    ],
    present: [
      { text: 'do', tense: 'present', tag: 'Present', hint: 'Настоящее · I/you/we/they' },
      { text: 'does', tense: 'present', tag: 'Present 3л.', hint: 'Настоящее · he/she/it' },
    ],
    past: [
      { text: 'did', tense: 'past', tag: 'Past', hint: 'Прошедшее · все лица' },
    ],
  },
});

const makeAuxBe = (id: string): CubeDef => ({
  id,
  pos: 'aux',
  ruHint: 'быть',
  matrix: {
    future: [
      { text: 'will be', tense: 'future', tag: 'Future', hint: 'Будущее · быть' },
    ],
    present: [
      { text: 'are', tense: 'present', tag: 'Present', hint: 'Настоящее · you/we/they' },
      { text: 'is', tense: 'present', tag: 'Present 3л.', hint: 'Настоящее · he/she/it' },
      { text: 'am', tense: 'present', tag: 'Present · I', hint: 'Настоящее · I' },
    ],
    past: [
      { text: 'were', tense: 'past', tag: 'Past', hint: 'Прошедшее · you/we/they' },
      { text: 'was', tense: 'past', tag: 'Past ед.', hint: 'Прошедшее · I/he/she/it' },
    ],
  },
});

const makeVerb = (
  id: string,
  ruHint: string,
  forms: {
    base: string;
    third: string;
    ing: string;
    past: string;
    pastParticiple?: string;
  }
): CubeDef => ({
  id,
  pos: 'verb',
  ruHint,
  matrix: {
    future: [
      {
        text: `will ${forms.base}`,
        tense: 'future',
        tag: 'Future',
        hint: 'Будущее · простое',
      },
    ],
    present: [
      { text: forms.base, tense: 'base', tag: 'V1 Base', hint: 'Базовая / Present (I/you/we/they)' },
      { text: forms.third, tense: 'present', tag: 'Present +s', hint: 'Настоящее · he/she/it' },
      { text: forms.ing, tense: 'continuous', tag: 'V-ing', hint: 'Настоящее · процесс' },
    ],
    past: forms.pastParticiple
      ? [
          { text: forms.past, tense: 'past', tag: 'Past V2', hint: 'Прошедшее · Simple' },
          {
            text: forms.pastParticiple,
            tense: 'past',
            tag: 'Past V3',
            hint: 'Прошедшее · Perfect',
          },
        ]
      : [{ text: forms.past, tense: 'past', tag: 'Past V2', hint: 'Прошедшее время' }],
  },
});

const makeDetThis = (id: string): CubeDef => ({
  id,
  pos: 'determiner',
  ruHint: 'этот / тот',
  matrix: {
    present: [
      { text: 'this', tense: 'neutral', tag: 'ед. близко', hint: 'этот / эта / это' },
      { text: 'that', tense: 'neutral', tag: 'ед. далеко', hint: 'тот / та / то' },
      { text: 'these', tense: 'neutral', tag: 'мн. близко', hint: 'эти' },
      { text: 'those', tense: 'neutral', tag: 'мн. далеко', hint: 'те' },
    ],
  },
});

const makeFixed = (
  id: string,
  pos: PartOfSpeech,
  text: string,
  ruHint: string,
  tense: FaceTense = 'neutral',
  tag?: string
): CubeDef => ({
  id,
  pos,
  ruHint,
  matrix: {
    present: [{ text, tense, tag, hint: ruHint }],
  },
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
    cubes: [
      makeFixed('wh_how', 'wh', 'How', 'как'),
      makeFixed('wh_where', 'wh', 'Where', 'где'),
      makeAuxDo('aux_do'),
      makeAuxBe('aux_be'),
      makeFixed('subj_you', 'subject', 'you', 'вы / ты'),
      makeFixed('subj_they', 'subject', 'they', 'они'),
      makeVerb('verb_hear', 'слышать', { base: 'hear', third: 'hears', ing: 'hearing', past: 'heard' }),
      makeVerb('verb_know', 'знать', { base: 'know', third: 'knows', ing: 'knowing', past: 'knew', pastParticiple: 'known' }),
      makeFixed('prep_about', 'preposition', 'about', 'о / об'),
      makeFixed('prep_in', 'preposition', 'in', 'в'),
      makeDetThis('det_this'),
      makeFixed('noun_place', 'noun', 'place', 'место'),
      makeFixed('noun_city', 'noun', 'city', 'город'),
    ],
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
    cubes: [
      makeFixed('wh_why', 'wh', 'Why', 'почему'),
      makeFixed('wh_how', 'wh', 'How', 'как'),
      makeAuxDo('aux_do'),
      makeFixed('subj_he', 'subject', 'he', 'он'),
      makeFixed('subj_you', 'subject', 'you', 'вы / ты'),
      makeVerb('verb_like', 'нравиться', { base: 'like', third: 'likes', ing: 'liking', past: 'liked' }),
      makeVerb('verb_see', 'видеть', { base: 'see', third: 'sees', ing: 'seeing', past: 'saw', pastParticiple: 'seen' }),
      makeDetThis('det_this'),
      makeFixed('noun_place', 'noun', 'place', 'место'),
      makeFixed('noun_cafe', 'noun', 'cafe', 'кафе'),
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
      'Верхняя грань куба — будущее время (тянем сверху вниз ↓). Прокручиваем do сверху вниз до красной грани will, а visit остаётся в базовой форме.',
    slots: [
      { id: 's1', pos: 'wh', label: 'Вопрос', shortLabel: 'Вопрос', expectedCubeId: 'wh_when', expectedFaceText: 'When' },
      { id: 's2', pos: 'aux', label: 'Вспом. глагол', shortLabel: 'Вспом.', expectedCubeId: 'aux_do', expectedFaceText: 'will', tenseCarrier: true },
      { id: 's3', pos: 'subject', label: 'Подлежащее', shortLabel: 'Кто?', expectedCubeId: 'subj_you', expectedFaceText: 'you' },
      { id: 's4', pos: 'verb', label: 'Глагол', shortLabel: 'Глагол', expectedCubeId: 'verb_visit', expectedFaceText: 'visit' },
      { id: 's5', pos: 'determiner', label: 'Определитель', shortLabel: 'Этот', expectedCubeId: 'det_this', expectedFaceText: 'this' },
      { id: 's6', pos: 'noun', label: 'Существительное', shortLabel: 'Предмет', expectedCubeId: 'noun_place', expectedFaceText: 'place' },
    ],
    cubes: [
      makeFixed('wh_when', 'wh', 'When', 'когда'),
      makeFixed('wh_where', 'wh', 'Where', 'где'),
      makeAuxDo('aux_do'),
      makeFixed('subj_you', 'subject', 'you', 'ты / вы'),
      makeFixed('subj_we', 'subject', 'we', 'мы'),
      makeVerb('verb_visit', 'посетить', { base: 'visit', third: 'visits', ing: 'visiting', past: 'visited' }),
      makeVerb('verb_find', 'найти', { base: 'find', third: 'finds', ing: 'finding', past: 'found' }),
      makeDetThis('det_this'),
      makeFixed('noun_place', 'noun', 'place', 'место'),
      makeFixed('noun_museum', 'noun', 'museum', 'музей'),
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
      'В утвердительной фразе нет вспомогательного did — поэтому открываем нижнюю синюю грань на самом глаголе hear (снизу вверх ↑ → heard)!',
    slots: [
      { id: 's1', pos: 'subject', label: 'Подлежащее', shortLabel: 'Кто?', expectedCubeId: 'subj_i', expectedFaceText: 'I' },
      { id: 's2', pos: 'verb', label: 'Глагол', shortLabel: 'Глагол', expectedCubeId: 'verb_hear', expectedFaceText: 'heard', tenseCarrier: true },
      { id: 's3', pos: 'preposition', label: 'Предлог', shortLabel: 'Предлог', expectedCubeId: 'prep_about', expectedFaceText: 'about' },
      { id: 's4', pos: 'determiner', label: 'Определитель', shortLabel: 'Этот', expectedCubeId: 'det_this', expectedFaceText: 'this' },
      { id: 's5', pos: 'noun', label: 'Существительное', shortLabel: 'Предмет', expectedCubeId: 'noun_place', expectedFaceText: 'place' },
      { id: 's6', pos: 'adverb', label: 'Когда?', shortLabel: 'Когда', expectedCubeId: 'adv_yesterday', expectedFaceText: 'yesterday' },
    ],
    cubes: [
      makeFixed('subj_i', 'subject', 'I', 'я'),
      makeFixed('subj_we', 'subject', 'We', 'мы'),
      makeVerb('verb_hear', 'слышать', { base: 'hear', third: 'hears', ing: 'hearing', past: 'heard' }),
      makeVerb('verb_read', 'читать', { base: 'read', third: 'reads', ing: 'reading', past: 'read' }),
      makeFixed('prep_about', 'preposition', 'about', 'о / об'),
      makeFixed('prep_at', 'preposition', 'at', 'в / у'),
      makeDetThis('det_this'),
      makeFixed('noun_place', 'noun', 'place', 'место'),
      makeFixed('adv_yesterday', 'adverb', 'yesterday', 'вчера', 'past', 'Past'),
      makeFixed('adv_tomorrow', 'adverb', 'tomorrow', 'завтра', 'future', 'Future'),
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
      'Для She остаёмся в настоящем времени и крутим глагол go влево-вправо ← → до жёлтой формы goes!',
    slots: [
      { id: 's1', pos: 'subject', label: 'Подлежащее', shortLabel: 'Кто?', expectedCubeId: 'subj_she', expectedFaceText: 'She' },
      { id: 's2', pos: 'adverb', label: 'Как часто?', shortLabel: 'Частота', expectedCubeId: 'adv_often', expectedFaceText: 'often' },
      { id: 's3', pos: 'verb', label: 'Глагол', shortLabel: 'Глагол', expectedCubeId: 'verb_go', expectedFaceText: 'goes', tenseCarrier: true },
      { id: 's4', pos: 'preposition', label: 'Предлог', shortLabel: 'Куда', expectedCubeId: 'prep_to', expectedFaceText: 'to' },
      { id: 's5', pos: 'determiner', label: 'Определитель', shortLabel: 'Это', expectedCubeId: 'det_this', expectedFaceText: 'this' },
      { id: 's6', pos: 'noun', label: 'Существительное', shortLabel: 'Куда', expectedCubeId: 'noun_cafe', expectedFaceText: 'cafe' },
    ],
    cubes: [
      makeFixed('subj_she', 'subject', 'She', 'она'),
      makeFixed('subj_they', 'subject', 'They', 'они'),
      makeFixed('adv_often', 'adverb', 'often', 'часто', 'present', 'Present'),
      makeFixed('adv_never', 'adverb', 'never', 'никогда'),
      makeVerb('verb_go', 'ходить', { base: 'go', third: 'goes', ing: 'going', past: 'went', pastParticiple: 'gone' }),
      makeFixed('prep_to', 'preposition', 'to', 'в (куда)'),
      makeFixed('prep_from', 'preposition', 'from', 'из'),
      makeDetThis('det_this'),
      makeFixed('noun_cafe', 'noun', 'cafe', 'кафе'),
      makeFixed('noun_park', 'noun', 'park', 'парк'),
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
      'В будущем времени красный свет Future держит will (верхняя грань do, сверху вниз ↓), а основной глагол see остаётся в базовой форме.',
    slots: [
      { id: 's1', pos: 'subject', label: 'Подлежащее', shortLabel: 'Кто?', expectedCubeId: 'subj_we', expectedFaceText: 'We' },
      { id: 's2', pos: 'aux', label: 'Вспом. глагол', shortLabel: 'Вспом.', expectedCubeId: 'aux_do', expectedFaceText: 'will', tenseCarrier: true },
      { id: 's3', pos: 'verb', label: 'Глагол', shortLabel: 'Глагол', expectedCubeId: 'verb_see', expectedFaceText: 'see' },
      { id: 's4', pos: 'determiner', label: 'Определитель', shortLabel: 'Этот', expectedCubeId: 'det_this', expectedFaceText: 'this' },
      { id: 's5', pos: 'noun', label: 'Существительное', shortLabel: 'Предмет', expectedCubeId: 'noun_city', expectedFaceText: 'city' },
      { id: 's6', pos: 'adverb', label: 'Когда?', shortLabel: 'Когда', expectedCubeId: 'adv_tomorrow', expectedFaceText: 'tomorrow' },
    ],
    cubes: [
      makeFixed('subj_we', 'subject', 'We', 'мы'),
      makeFixed('subj_i', 'subject', 'I', 'я'),
      makeAuxDo('aux_do'),
      makeVerb('verb_see', 'видеть', { base: 'see', third: 'sees', ing: 'seeing', past: 'saw', pastParticiple: 'seen' }),
      makeVerb('verb_leave', 'покидать', { base: 'leave', third: 'leaves', ing: 'leaving', past: 'left' }),
      makeDetThis('det_this'),
      makeFixed('noun_city', 'noun', 'city', 'город'),
      makeFixed('noun_place', 'noun', 'place', 'место'),
      makeFixed('adv_tomorrow', 'adverb', 'tomorrow', 'завтра', 'future', 'Future'),
      makeFixed('adv_yesterday', 'adverb', 'yesterday', 'вчера', 'past', 'Past'),
    ],
  },
];
