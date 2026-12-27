import { CubeDef, FaceTense, PartOfSpeech } from '../types';

export const makeVerb = (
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
      { text: forms.base, tense: 'base', tag: 'V1 Base', hint: 'Настоящее / База' },
      { text: forms.third, tense: 'present', tag: 'Present +s', hint: 'Настоящее · he/she/it' },
      { text: forms.ing, tense: 'continuous', tag: 'V-ing', hint: 'Процесс · -ing' },
    ],
    past: forms.pastParticiple
      ? [
          { text: forms.past, tense: 'past', tag: 'Past V2', hint: 'Прошедшее · Simple' },
          { text: forms.pastParticiple, tense: 'past', tag: 'Past V3', hint: 'Причастие · Perfect' },
        ]
      : [{ text: forms.past, tense: 'past', tag: 'Past V2/V3', hint: 'Прошедшее / Perfect' }],
  },
});

export const makeFixed = (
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

/**
 * Rich shared vocabulary bank organized by part of speech.
 * Column 1 is ALWAYS Auxiliary verbs — covering Simple, Continuous, Perfect,
 * Perfect Continuous, AND Negatives across Past / Present / Future!
 */
export const AUX_CUBES: CubeDef[] = [
  {
    id: 'aux_do',
    pos: 'aux',
    ruHint: 'действие (Simple)',
    matrix: {
      future: [
        { text: 'will', tense: 'future', tag: 'Future', hint: 'Будущее · простое' },
        { text: "won't", tense: 'future', tag: 'Future −', hint: 'Будущее · отрицание' },
        { text: 'will be', tense: 'future', tag: 'Future · be', hint: 'Будущее · процесс' },
      ],
      present: [
        { text: 'do', tense: 'present', tag: 'Present', hint: 'Настоящее · I/you/we/they' },
        { text: 'does', tense: 'present', tag: 'Present 3л.', hint: 'Настоящее · he/she/it' },
        { text: "don't", tense: 'present', tag: 'Present −', hint: 'Отрицание · I/you/we/they' },
        { text: "doesn't", tense: 'present', tag: 'Present 3л. −', hint: 'Отрицание · he/she/it' },
      ],
      past: [
        { text: 'did', tense: 'past', tag: 'Past', hint: 'Прошедшее · все лица' },
        { text: "didn't", tense: 'past', tag: 'Past −', hint: 'Прошедшее · отрицание' },
      ],
    },
  },
  {
    id: 'aux_be',
    pos: 'aux',
    ruHint: 'быть (Cont.)',
    matrix: {
      future: [
        { text: 'will be', tense: 'future', tag: 'Future Cont.', hint: 'Будущее · процесс' },
        { text: "won't be", tense: 'future', tag: 'Future −', hint: 'Будущее · отрицание' },
      ],
      present: [
        { text: 'are', tense: 'present', tag: 'Present', hint: 'Настоящее · you/we/they' },
        { text: 'is', tense: 'present', tag: 'Present 3л.', hint: 'Настоящее · he/she/it' },
        { text: 'am', tense: 'present', tag: 'Present · I', hint: 'Настоящее · I' },
        { text: 'be', tense: 'base', tag: 'Base · be', hint: 'Базовая форма (после will)' },
        { text: 'been', tense: 'base', tag: 'V3 · been', hint: 'Причастие (после have/had)' },
        { text: "isn't", tense: 'present', tag: 'Present −', hint: 'Отрицание · he/she/it' },
        { text: "aren't", tense: 'present', tag: 'Present −', hint: 'Отрицание · you/we/they' },
      ],
      past: [
        { text: 'were', tense: 'past', tag: 'Past', hint: 'Прошедшее · you/we/they' },
        { text: 'was', tense: 'past', tag: 'Past ед.', hint: 'Прошедшее · I/he/she/it' },
        { text: "wasn't", tense: 'past', tag: 'Past −', hint: 'Отрицание · ед.ч.' },
        { text: "weren't", tense: 'past', tag: 'Past −', hint: 'Отрицание · мн.ч.' },
      ],
    },
  },
  {
    id: 'aux_have',
    pos: 'aux',
    ruHint: 'результат (Perf.)',
    matrix: {
      future: [
        { text: 'will have', tense: 'future', tag: 'Future Perf.', hint: 'Будущее · результат к сроку' },
        { text: 'will have been', tense: 'future', tag: 'Fut. Perf. C.', hint: 'Будущее · длительность к сроку' },
      ],
      present: [
        { text: 'have', tense: 'present', tag: 'Pres. Perf.', hint: 'Настоящее · I/you/we/they' },
        { text: 'has', tense: 'present', tag: 'Pres. Perf. 3л.', hint: 'Настоящее · he/she/it' },
        { text: 'have been', tense: 'present', tag: 'Pres. Perf. C.', hint: 'Длительность · I/you/we/they' },
        { text: 'has been', tense: 'present', tag: 'Pres. Perf. C.', hint: 'Длительность · he/she/it' },
      ],
      past: [
        { text: 'had', tense: 'past', tag: 'Past Perf.', hint: 'Предпрошедшее · результат' },
        { text: 'had been', tense: 'past', tag: 'Past Perf. C.', hint: 'Предпрошедшее · длительность' },
      ],
    },
  },
  {
    id: 'aux_can',
    pos: 'aux',
    ruHint: 'мочь (модальн.)',
    matrix: {
      future: [{ text: 'will be able', tense: 'future', tag: 'Future', hint: 'Сможет в будущем' }],
      present: [
        { text: 'can', tense: 'present', tag: 'Present', hint: 'Мочь сейчас' },
        { text: "can't", tense: 'present', tag: 'Present −', hint: 'Не мочь' },
      ],
      past: [
        { text: 'could', tense: 'past', tag: 'Past', hint: 'Мог в прошлом' },
        { text: "couldn't", tense: 'past', tag: 'Past −', hint: 'Не мог в прошлом' },
      ],
    },
  },
];

export const WH_CUBES: CubeDef[] = [
  makeFixed('wh_how', 'wh', 'How', 'как'),
  makeFixed('wh_why', 'wh', 'Why', 'почему'),
  makeFixed('wh_when', 'wh', 'When', 'когда'),
  makeFixed('wh_where', 'wh', 'Where', 'где / куда'),
  makeFixed('wh_what', 'wh', 'What', 'что / какой'),
  makeFixed('wh_who', 'wh', 'Who', 'кто'),
  makeFixed('wh_which', 'wh', 'Which', 'который'),
];

export const PRONOUN_CUBES: CubeDef[] = [
  makeFixed('subj_i', 'pronoun', 'I', 'я'),
  makeFixed('subj_you', 'pronoun', 'you', 'ты / вы'),
  makeFixed('subj_he', 'pronoun', 'he', 'он'),
  makeFixed('subj_she', 'pronoun', 'she', 'она'),
  makeFixed('subj_we', 'pronoun', 'we', 'мы'),
  makeFixed('subj_they', 'pronoun', 'they', 'они'),
  makeFixed('subj_it', 'pronoun', 'it', 'оно / это'),
];

export const VERB_CUBES: CubeDef[] = [
  makeVerb('verb_hear', 'слышать', { base: 'hear', third: 'hears', ing: 'hearing', past: 'heard' }),
  makeVerb('verb_see', 'видеть', { base: 'see', third: 'sees', ing: 'seeing', past: 'saw', pastParticiple: 'seen' }),
  makeVerb('verb_know', 'знать', { base: 'know', third: 'knows', ing: 'knowing', past: 'knew', pastParticiple: 'known' }),
  makeVerb('verb_like', 'нравиться', { base: 'like', third: 'likes', ing: 'liking', past: 'liked' }),
  makeVerb('verb_go', 'ходить', { base: 'go', third: 'goes', ing: 'going', past: 'went', pastParticiple: 'gone' }),
  makeVerb('verb_visit', 'посещать', { base: 'visit', third: 'visits', ing: 'visiting', past: 'visited' }),
  makeVerb('verb_find', 'находить', { base: 'find', third: 'finds', ing: 'finding', past: 'found' }),
  makeVerb('verb_make', 'делать', { base: 'make', third: 'makes', ing: 'making', past: 'made' }),
  makeVerb('verb_take', 'брать', { base: 'take', third: 'takes', ing: 'taking', past: 'took', pastParticiple: 'taken' }),
  makeVerb('verb_think', 'думать', { base: 'think', third: 'thinks', ing: 'thinking', past: 'thought' }),
  makeVerb('verb_read', 'читать', { base: 'read', third: 'reads', ing: 'reading', past: 'read' }),
  makeVerb('verb_buy', 'покупать', { base: 'buy', third: 'buys', ing: 'buying', past: 'bought' }),
  makeVerb('verb_work', 'работать', { base: 'work', third: 'works', ing: 'working', past: 'worked' }),
  makeVerb('verb_leave', 'уходить', { base: 'leave', third: 'leaves', ing: 'leaving', past: 'left' }),
  makeVerb('verb_want', 'хотеть', { base: 'want', third: 'wants', ing: 'wanting', past: 'wanted' }),
  makeVerb('verb_live', 'жить', { base: 'live', third: 'lives', ing: 'living', past: 'lived' }),
  makeVerb('verb_wait', 'ждать', { base: 'wait', third: 'waits', ing: 'waiting', past: 'waited' }),
  makeVerb('verb_watch', 'смотреть', { base: 'watch', third: 'watches', ing: 'watching', past: 'watched' }),
  makeVerb('verb_write', 'писать', { base: 'write', third: 'writes', ing: 'writing', past: 'wrote', pastParticiple: 'written' }),
  makeVerb('verb_finish', 'закончить', { base: 'finish', third: 'finishes', ing: 'finishing', past: 'finished' }),
  makeVerb('verb_play', 'играть', { base: 'play', third: 'plays', ing: 'playing', past: 'played' }),
  makeVerb('verb_drink', 'пить', { base: 'drink', third: 'drinks', ing: 'drinking', past: 'drank', pastParticiple: 'drunk' }),
  makeVerb('verb_learn', 'учить', { base: 'learn', third: 'learns', ing: 'learning', past: 'learned' }),
  makeVerb('verb_meet', 'встречать', { base: 'meet', third: 'meets', ing: 'meeting', past: 'met' }),
];

export const PREPOSITION_CUBES: CubeDef[] = [
  makeFixed('prep_about', 'preposition', 'about', 'о / об'),
  makeFixed('prep_to', 'preposition', 'to', 'в / к'),
  makeFixed('prep_in', 'preposition', 'in', 'внутри'),
  makeFixed('prep_at', 'preposition', 'at', 'у / в'),
  makeFixed('prep_on', 'preposition', 'on', 'на'),
  makeFixed('prep_from', 'preposition', 'from', 'из / от'),
  makeFixed('prep_with', 'preposition', 'with', 'с'),
  makeFixed('prep_for', 'preposition', 'for', 'в течение / для'),
  makeFixed('prep_by', 'preposition', 'by', 'к (сроку)'),
  makeFixed('prep_since', 'preposition', 'since', 'с (момента)'),
];

export const DETERMINER_CUBES: CubeDef[] = [
  {
    id: 'det_this',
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
  },
  makeFixed('det_the', 'determiner', 'the', 'конкретный'),
  {
    id: 'det_a',
    pos: 'determiner',
    ruHint: 'один / любой',
    matrix: {
      present: [
        { text: 'a', tense: 'neutral', tag: 'согласн.', hint: 'один / какой-то' },
        { text: 'an', tense: 'neutral', tag: 'гласн.', hint: 'перед гласной' },
      ],
    },
  },
  {
    id: 'det_my',
    pos: 'determiner',
    ruHint: 'мой / твой',
    matrix: {
      present: [
        { text: 'my', tense: 'neutral', tag: 'мой', hint: 'мой / моя / моё' },
        { text: 'your', tense: 'neutral', tag: 'твой', hint: 'твой / ваш' },
        { text: 'his', tense: 'neutral', tag: 'его', hint: 'его' },
        { text: 'her', tense: 'neutral', tag: 'её', hint: 'её' },
        { text: 'our', tense: 'neutral', tag: 'наш', hint: 'наш / наша' },
      ],
    },
  },
  makeFixed('det_every', 'determiner', 'every', 'каждый'),
  makeFixed('det_some', 'determiner', 'some', 'несколько'),
];

export const NUMERAL_CUBES: CubeDef[] = [
  makeFixed('num_one', 'numeral', 'one', 'один'),
  makeFixed('num_two', 'numeral', 'two', 'два / две'),
  makeFixed('num_three', 'numeral', 'three', 'три'),
  makeFixed('num_four', 'numeral', 'four', 'четыре'),
  makeFixed('num_five', 'numeral', 'five', 'пять'),
  makeFixed('num_ten', 'numeral', 'ten', 'десять'),
];

export const NOUN_CUBES: CubeDef[] = [
  makeFixed('noun_place', 'noun', 'place', 'место'),
  makeFixed('noun_city', 'noun', 'city', 'город'),
  makeFixed('noun_cafe', 'noun', 'cafe', 'кафе'),
  makeFixed('noun_museum', 'noun', 'museum', 'музей'),
  makeFixed('noun_park', 'noun', 'park', 'парк'),
  makeFixed('noun_house', 'noun', 'house', 'дом'),
  makeFixed('noun_time', 'noun', 'time', 'время'),
  makeFixed('noun_friend', 'noun', 'friend', 'друг'),
  makeFixed('noun_book', 'noun', 'book', 'книга'),
  makeFixed('noun_movie', 'noun', 'movie', 'фильм'),
  makeFixed('noun_coffee', 'noun', 'coffee', 'кофе'),
  makeFixed('noun_work', 'noun', 'work', 'работа'),
  makeFixed('noun_project', 'noun', 'project', 'проект'),
  makeFixed('noun_letter', 'noun', 'letter', 'письмо'),
  makeFixed('noun_morning', 'noun', 'morning', 'утро'),
  makeFixed('noun_hours', 'noun', 'hours', 'часа / часов'),
  makeFixed('noun_years', 'noun', 'years', 'года / лет'),
];

export const ADVERB_CUBES: CubeDef[] = [
  makeFixed('adv_yesterday', 'adverb', 'yesterday', 'вчера', 'past', 'Past'),
  makeFixed('adv_tomorrow', 'adverb', 'tomorrow', 'завтра', 'future', 'Future'),
  makeFixed('adv_today', 'adverb', 'today', 'сегодня', 'present', 'Present'),
  makeFixed('adv_often', 'adverb', 'often', 'часто', 'present', 'Present'),
  makeFixed('adv_always', 'adverb', 'always', 'всегда', 'present', 'Present'),
  makeFixed('adv_never', 'adverb', 'never', 'никогда'),
  makeFixed('adv_ever', 'adverb', 'ever', 'когда-либо'),
  makeFixed('adv_already', 'adverb', 'already', 'уже'),
  makeFixed('adv_before', 'adverb', 'before', 'раньше', 'past', 'Past'),
  makeFixed('adv_soon', 'adverb', 'soon', 'скоро', 'future', 'Future'),
  makeFixed('adv_later', 'adverb', 'later', 'позже', 'future', 'Future'),
  makeFixed('adv_now', 'adverb', 'now', 'сейчас', 'present', 'Present'),
  makeFixed('adv_here', 'adverb', 'here', 'здесь'),
  makeFixed('adv_long', 'adverb', 'long', 'долго'),
];

/** Deterministic seeded order per level so target words are naturally mixed in each column */
export function buildLevelVocab(seed: number): CubeDef[] {
  const rotateList = <T,>(items: T[], offset: number): T[] => {
    if (items.length <= 1) return items;
    const k = ((offset % items.length) + items.length) % items.length;
    return [...items.slice(k), ...items.slice(0, k)];
  };

  return [
    ...AUX_CUBES,
    ...rotateList(WH_CUBES, seed * 2),
    ...rotateList(PRONOUN_CUBES, seed),
    ...rotateList(VERB_CUBES, seed * 3),
    ...rotateList(PREPOSITION_CUBES, seed * 2),
    ...rotateList(DETERMINER_CUBES, seed),
    ...rotateList(NUMERAL_CUBES, seed),
    ...rotateList(NOUN_CUBES, seed * 3),
    ...rotateList(ADVERB_CUBES, seed * 2),
  ];
}
