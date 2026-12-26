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
    tenseId: 'past_simple',
    tenseNameEn: 'Past Simple',
    tenseNameRu: 'Прошедшее',
    sentenceType: 'question',
    punctuation: '?',
    explanation:
      'Нижняя грань куба — прошедшее время (тянем снизу вверх ↑). В вопросе синий свет Past забирает вспомогательный глагол did, а hear остаётся в базовой форме.',
    wordOrderFormula: 'Вопрос → Вспом. (did) → Кто → Глагол (V1) → Детали?',
    wordOrderLogic: [
      {
        step: '1. Вопросительное слово всегда первым (How)',
        rule: 'В английском специальный вопрос начинается с вопросительного слова — оно сразу задаёт тему вопроса («Как?»).',
      },
      {
        step: '2. Инверсия: вспомогательный глагол ПЕРЕД «Кто?» (did you)',
        rule: 'В отличие от русского, английский делает вопрос не интонацией, а порядком слов: помощник «did» выпрыгивает строго перед подлежащим «you».',
      },
      {
        step: '3. Правило одного времени (did + hear, не heard)',
        rule: '«did» уже забрал на себя синий сигнал прошедшего времени. Поэтому основной глагол «hear» остаётся в чистой базовой форме V1.',
      },
      {
        step: '4. Детали строго после глагола (about this place)',
        rule: 'Сначала связка-предлог («about» — о), затем указатель («this» — этом), и только в конце само существительное («place» — месте).',
      },
    ],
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
    tenseId: 'present_simple',
    tenseNameEn: 'Present Simple',
    tenseNameRu: 'Настоящее',
    sentenceType: 'question',
    punctuation: '?',
    explanation:
      'Внутри настоящего времени крутим кубик влево-вправо ← →: для he/she/it вместо do выбираем жёлтую форму does, а like остаётся в базе.',
    wordOrderFormula: 'Вопрос → Вспом. (does) → Кто → Глагол (V1) → Объект?',
    wordOrderLogic: [
      {
        step: '1. Русское «ему нравится» → английское «он любит» (he like)',
        rule: 'В английском нет безличной конструкции «ему нравится». Тот, кто испытывает чувство, всегда становится активным подлежащим: «he» (он).',
      },
      {
        step: '2. Помощник ПЕРЕД подлежащим (Why does he...)',
        rule: 'Любой вопрос с глаголом действия в Present Simple требует помощника do/does перед «Кто?» — иначе фраза не считается вопросом.',
      },
      {
        step: '3. «does» забирает окончание -s у глагола',
        rule: 'Для he/she/it окончание -s уходит в помощник «does», поэтому «like» остаётся чистым (не «likes»).',
      },
    ],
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
    tenseId: 'future_simple',
    tenseNameEn: 'Future Simple',
    tenseNameRu: 'Будущее',
    sentenceType: 'question',
    punctuation: '?',
    explanation:
      'Верхняя грань куба — будущее время (тянем сверху вниз ↓). Прокручиваем do сверху вниз до красной грани will, а visit остаётся в базовой форме.',
    wordOrderFormula: 'Вопрос → will → Кто → Глагол (V1) → Объект?',
    wordOrderLogic: [
      {
        step: '1. Единый каркас вопроса для всех времён',
        rule: 'Заметь: порядок слотов точно такой же, как в Past и Present! Меняется только цвет и грань 2-го слота: did 🔵 / does 🟡 / will 🔴.',
      },
      {
        step: '2. «will» перед подлежащим (When will you...)',
        rule: 'В будущем времени роль вспомогательного глагола выполняет «will» — он одинаковый для всех лиц (I, you, he, we, they) и в вопросе стоит перед «Кто?».',
      },
      {
        step: '3. После «will» всегда чистый глагол (visit)',
        rule: '«will» уже дал красный сигнал будущего, поэтому к «visit» ничего не добавляется.',
      },
    ],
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
    tenseId: 'past_simple',
    tenseNameEn: 'Past Simple',
    tenseNameRu: 'Прошедшее',
    sentenceType: 'statement',
    punctuation: '.',
    explanation:
      'В утвердительной фразе нет вспомогательного did — поэтому открываем нижнюю синюю грань на самом глаголе hear (снизу вверх ↑ → heard)!',
    wordOrderFormula: 'Кто → Глагол (V2) → О чём → Когда',
    wordOrderLogic: [
      {
        step: '1. Прямой порядок SVO: Кто + Действие (I heard)',
        rule: 'В утверждении английский железно держит порядок: сначала «Кто» (I), сразу за ним «Что сделал» (heard). Помощник «did» здесь не нужен.',
      },
      {
        step: '2. Время переходит на сам глагол (hear → heard)',
        rule: 'Раз помощника нет, синий цвет прошедшего времени берёт на себя сам глагол, переходя во 2-ю форму (V2).',
      },
      {
        step: '3. Слово времени «yesterday» уходит в самый конец',
        rule: 'В русском можно сказать «Я вчера услышал», а в английском нельзя вклинивать «yesterday» между «I» и «heard» — время ставится в конец фразы.',
      },
    ],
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
    tenseId: 'present_simple',
    tenseNameEn: 'Present Simple',
    tenseNameRu: 'Настоящее',
    sentenceType: 'statement',
    punctuation: '.',
    explanation:
      'Для She остаёмся в настоящем времени и крутим глагол go влево-вправо ← → до жёлтой формы goes!',
    wordOrderFormula: 'Кто → Частота → Глагол (+s) → Куда',
    wordOrderLogic: [
      {
        step: '1. Наречия частоты (often, always, never) стоят ПЕРЕД глаголом',
        rule: 'В отличие от «yesterday» (в конце), слова регулярности вклиниваются прямо перед смысловым глаголом: «She often goes».',
      },
      {
        step: '2. Окончание -s/-es для 3-го лица (She → goes)',
        rule: 'В Present Simple для одного человека/предмета (he, she, it) в утверждении сам глагол получает жёлтую форму с -s/-es.',
      },
      {
        step: '3. Направление движения всегда через предлог «to»',
        rule: 'После глаголов движения (go) предлог «to» показывает направление «куда» (в это кафе → to this cafe).',
      },
    ],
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
    tenseId: 'future_simple',
    tenseNameEn: 'Future Simple',
    tenseNameRu: 'Будущее',
    sentenceType: 'statement',
    punctuation: '.',
    explanation:
      'В будущем времени красный свет Future держит will (верхняя грань do, сверху вниз ↓), а основной глагол see остаётся в базовой форме.',
    wordOrderFormula: 'Кто → will → Глагол (V1) → Объект → Когда',
    wordOrderLogic: [
      {
        step: '1. В утверждении «will» стоит ПОСЛЕ подлежащего (We will)',
        rule: 'Сравни с вопросом: в вопросе «will you», а в утверждении прямой порядок — «We will». Именно эта перестановка отличает вопрос от утверждения.',
      },
      {
        step: '2. Основной глагол всегда чистый (see)',
        rule: '«will» забирает будущее время на себя, поэтому глагол «see» остаётся в базовой форме V1.',
      },
      {
        step: '3. «tomorrow» ставится в конец фразы',
        rule: 'Сначала главное ядро (Кто + действие + объект: We will see this city), и в финале — когда (tomorrow).',
      },
    ],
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

  {
    id: 'level-7-present-cont',
    number: 7,
    ruPhrase: 'Она сейчас читает эту книгу',
    targetTense: 'present',
    tenseId: 'present_continuous',
    tenseNameEn: 'Present Cont.',
    tenseNameRu: 'Настоящее · Процесс',
    sentenceType: 'statement',
    punctuation: '.',
    explanation:
      'Процесс прямо сейчас строится связкой be (is 🟡) + глагол с -ing (reading). Слово «now» в английском уходит в конец фразы.',
    wordOrderFormula: 'Кто → be (am/is/are) → Глагол-ing → Объект → Когда',
    wordOrderLogic: [
      {
        step: '1. Continuous = «быть в процессе» (is + reading)',
        rule: 'Буквально англичане говорят: «Она ЕСТЬ читающая эту книгу». Поэтому сразу после «She» обязательно ставится кубик «be» в форме «is» 🟡.',
      },
      {
        step: '2. Основной глагол берёт форму -ing (reading)',
        rule: 'Окончание -ing превращает действие в живой процесс («читающая прямо сейчас»). В кубике read его выбираем свайпом влево-вправо ← →.',
      },
      {
        step: '3. «now» стоит в конце, не в середине',
        rule: 'По-русски мы говорим «Она сейчас читает», но в английском «She is reading» нельзя разрывать словом «now» — оно идёт в конец.',
      },
    ],
    slots: [
      { id: 's1', pos: 'subject', label: 'Подлежащее', shortLabel: 'Кто?', expectedCubeId: 'subj_she', expectedFaceText: 'She' },
      { id: 's2', pos: 'aux', label: 'Глагол be', shortLabel: 'Вспом.', expectedCubeId: 'aux_be', expectedFaceText: 'is', tenseCarrier: true },
      { id: 's3', pos: 'verb', label: 'Глагол-ing', shortLabel: 'Глагол', expectedCubeId: 'verb_read', expectedFaceText: 'reading' },
      { id: 's4', pos: 'determiner', label: 'Определитель', shortLabel: 'Эту', expectedCubeId: 'det_this', expectedFaceText: 'this' },
      { id: 's5', pos: 'noun', label: 'Существительное', shortLabel: 'Предмет', expectedCubeId: 'noun_book', expectedFaceText: 'book' },
      { id: 's6', pos: 'adverb', label: 'Когда?', shortLabel: 'Когда', expectedCubeId: 'adv_now', expectedFaceText: 'now' },
    ],
    cubes: buildLevelVocab(7),
  },

  {
    id: 'level-8-past-cont',
    number: 8,
    ruPhrase: 'Они работали в этом кафе вчера',
    targetTense: 'past',
    tenseId: 'past_continuous',
    tenseNameEn: 'Past Cont.',
    tenseNameRu: 'Прошедшее · Процесс',
    sentenceType: 'statement',
    punctuation: '.',
    explanation:
      'Чтобы показать длительный процесс в прошлом, берём синий «be» (were 🔵) + глагол с -ing (working). Место (in this cafe) всегда идёт ДО времени (yesterday).',
    wordOrderFormula: 'Кто → was/were → Глагол-ing → Где → Когда',
    wordOrderLogic: [
      {
        step: '1. Время держит «be» в прошедшем (They were 🔵)',
        rule: 'В Past Continuous синий свет прошедшего несёт «be» (was для ед.ч., were для мн.ч.), а сам глагол остаётся в процессе «working».',
      },
      {
        step: '2. Золотое правило хвоста: ГДЕ → КОГДА',
        rule: 'Когда в конце фразы есть и место, и время, в английском место ВСЕГДА идёт первым («in this cafe»), а время — самым последним («yesterday»).',
      },
    ],
    slots: [
      { id: 's1', pos: 'subject', label: 'Подлежащее', shortLabel: 'Кто?', expectedCubeId: 'subj_they', expectedFaceText: 'They' },
      { id: 's2', pos: 'aux', label: 'Глагол be', shortLabel: 'Вспом.', expectedCubeId: 'aux_be', expectedFaceText: 'were', tenseCarrier: true },
      { id: 's3', pos: 'verb', label: 'Глагол-ing', shortLabel: 'Глагол', expectedCubeId: 'verb_work', expectedFaceText: 'working' },
      { id: 's4', pos: 'preposition', label: 'Предлог', shortLabel: 'Где', expectedCubeId: 'prep_in', expectedFaceText: 'in' },
      { id: 's5', pos: 'determiner', label: 'Определитель', shortLabel: 'Этом', expectedCubeId: 'det_this', expectedFaceText: 'this' },
      { id: 's6', pos: 'noun', label: 'Существительное', shortLabel: 'Место', expectedCubeId: 'noun_cafe', expectedFaceText: 'cafe' },
      { id: 's7', pos: 'adverb', label: 'Когда?', shortLabel: 'Когда', expectedCubeId: 'adv_yesterday', expectedFaceText: 'yesterday' },
    ],
    cubes: buildLevelVocab(8),
  },

  {
    id: 'level-9-present-perf',
    number: 9,
    ruPhrase: 'Мы видели этот фильм',
    targetTense: 'present',
    tenseId: 'present_perfect',
    tenseNameEn: 'Present Perfect',
    tenseNameRu: 'Настоящее · Опыт',
    sentenceType: 'statement',
    punctuation: '.',
    explanation:
      'Present Perfect — это результат/опыт к настоящему моменту: жёлтый помощник «have» + 3-я форма глагола V3 (see → вниз в прошлое → вбок до «seen»).',
    wordOrderFormula: 'Кто → have/has → Глагол (V3) → Объект',
    wordOrderLogic: [
      {
        step: '1. Дословная логика: «Мы ИМЕЕМ увиденным этот фильм»',
        rule: 'Помощник «have» 🟡 связывает прошлый опыт с настоящим моментом (важен сам факт опыта, а не точная дата).',
      },
      {
        step: '2. Основной глагол в 3-й форме V3 (seen, не saw)',
        rule: 'После «have/has» всегда стоит 3-я форма глагола (причастие «увиденный»): у кубика «see» открой прошлое ↓ (saw) и поверни вбок → (seen).',
      },
    ],
    slots: [
      { id: 's1', pos: 'subject', label: 'Подлежащее', shortLabel: 'Кто?', expectedCubeId: 'subj_we', expectedFaceText: 'We' },
      { id: 's2', pos: 'aux', label: 'Глагол have', shortLabel: 'Вспом.', expectedCubeId: 'aux_have', expectedFaceText: 'have', tenseCarrier: true },
      { id: 's3', pos: 'verb', label: 'Глагол V3', shortLabel: 'Глагол', expectedCubeId: 'verb_see', expectedFaceText: 'seen' },
      { id: 's4', pos: 'determiner', label: 'Определитель', shortLabel: 'Этот', expectedCubeId: 'det_this', expectedFaceText: 'this' },
      { id: 's5', pos: 'noun', label: 'Существительное', shortLabel: 'Предмет', expectedCubeId: 'noun_movie', expectedFaceText: 'movie' },
    ],
    cubes: buildLevelVocab(9),
  },

  {
    id: 'level-10-future-cont',
    number: 10,
    ruPhrase: 'Мы будем работать здесь завтра',
    targetTense: 'future',
    tenseId: 'future_continuous',
    tenseNameEn: 'Future Cont.',
    tenseNameRu: 'Будущее · Процесс',
    sentenceType: 'statement',
    punctuation: '.',
    explanation:
      'Процесс в будущем: у кубика «be» открываем верхнюю красную грань «will be» 🔴, а у «work» — форму процесса «working». Место (here) идёт перед временем (tomorrow).',
    wordOrderFormula: 'Кто → will be → Глагол-ing → Где → Когда',
    wordOrderLogic: [
      {
        step: '1. Связка будущего процесса: will be 🔴 + working',
        rule: '«will be» берёт красный сигнал будущего и задаёт состояние процесса, а «working» называет само действие.',
      },
      {
        step: '2. Порядок обстоятельств: ГДЕ (here) → КОГДА (tomorrow)',
        rule: 'В английском «here tomorrow» звучит естественно, а «tomorrow here» — ошибочно. Запомни формулу: Место → Время.',
      },
    ],
    slots: [
      { id: 's1', pos: 'subject', label: 'Подлежащее', shortLabel: 'Кто?', expectedCubeId: 'subj_we', expectedFaceText: 'We' },
      { id: 's2', pos: 'aux', label: 'Глагол be', shortLabel: 'Вспом.', expectedCubeId: 'aux_be', expectedFaceText: 'will be', tenseCarrier: true },
      { id: 's3', pos: 'verb', label: 'Глагол-ing', shortLabel: 'Глагол', expectedCubeId: 'verb_work', expectedFaceText: 'working' },
      { id: 's4', pos: 'adverb', label: 'Где?', shortLabel: 'Где', expectedCubeId: 'adv_here', expectedFaceText: 'here' },
      { id: 's5', pos: 'adverb', label: 'Когда?', shortLabel: 'Когда', expectedCubeId: 'adv_tomorrow', expectedFaceText: 'tomorrow' },
    ],
    cubes: buildLevelVocab(10),
  },
];
