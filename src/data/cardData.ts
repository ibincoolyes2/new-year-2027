import { CardData } from '../types';

/**
 * ==============================================================================
 * 🥂 FOREVERCARD — MASTER CONFIGURATION FILE (1-YEAR ANNIVERSARY EDITION)
 * ==============================================================================
 * All text, names, dates, photos, quiz questions, and romantic letter paragraphs
 * are configured in this SINGLE file.
 *
 * Customize your anniversary card:
 * 1. Change recipientName and senderName
 * 2. Set daysTogether and anniversaryDate
 * 3. Update timeline photos and milestone labels
 * 4. Adjust relationship anniversary quiz questions
 * 5. Personalize the final 1-year anniversary letter paragraphs
 *
 * Everything in the app updates automatically from here!
 * ==============================================================================
 */

export const INITIAL_CARD_DATA: CardData = {
  // ----------------------------------------------------------------------------
  // 1. PERSONAL NAMES & ANNIVERSARY COUNTER
  // ----------------------------------------------------------------------------
  recipientName: 'Norbert',
  senderName: 'Anna',
  senderSignature: 'Küsschen 💕',
  anniversaryDate: 'September 27', // Late September 1-year anniversary (365 days)
  daysTogether: 214,
  anniversaryBadgeText: '2027',

  // ----------------------------------------------------------------------------
  // 2. COVER SCREEN
  // ----------------------------------------------------------------------------
  coverTitle: 'Happy New Year ❤️',
  coverSubtitle: "goodbye 2026",

  // ----------------------------------------------------------------------------
  // 3. PLAYFUL QUESTION SCREEN
  // ----------------------------------------------------------------------------
  questionTitle: 'Would you choose me all over again? ❤️',
  questionSubtitleInitial: "After 365 days together, Claire... There are only two choices! 😉",
  questionSubtitleDodge: "You know in your heart there's only one right answer! 💕",
  questionYesText: 'YES, A THOUSAND TIMES! 🥰',
  questionNoTexts: [
    'No 🙈',
    'After 365 days?! 🥺',
    'Think again! 😜',
    'Too slow! 🏃‍♂️',
    'Nice try! ✨',
    'Oops, No was not found 💫',
    'Can’t touch this! 🎶',
    'Just press Yes! 🥰',
  ],

  // ----------------------------------------------------------------------------
  // 4. MEMORY TIMELINE & GALLERY (EMOTIONAL CENTERPIECE)
  // ----------------------------------------------------------------------------
  galleryTitle: 'Unsere Lieblingsmomente 2026 📸',
  gallerySubtitle: '',
  galleryContinueButtonText: 'Weiter zu unserem Couple-Quiz 💖',
  milestones: [
    {
      id: 1,
      title: 'First met',
      date: 'Autumn 2025',
      description: 'The rainy afternoon at the cafe where coffee turned into 4 hours of nonstop laughter and instant sparks.',
      photoId: 1,
    },
    {
      id: 2,
      title: 'First date',
      date: 'Winter 2025',
      description: 'Nervous butterflies, endless smiles across the table, and walking together holding hands under the glow of streetlights.',
      photoId: 2,
    },
    {
      id: 3,
      title: 'Made it official',
      date: 'Spring 2026',
      description: 'Under a quiet sky full of stars, we made the easiest promise in the world, that it’s you and me, always.',
      photoId: 3,
    },
    {
      id: 4,
      title: 'Our first trip',
      date: 'Summer 2026',
      description: 'Windows rolled down, singing our favorite song on repeat, completely lost in the mountain air.',
      photoId: 4,
    },
    {
      id: 5,
      title: 'Quiet ordinary days',
      date: 'Throughout our year',
      description: 'Surprise flowers on random Tuesdays, cooking dinner together in our socks, and sweet effortless peace.',
      photoId: 5,
    },
    {
      id: 6,
      title: 'Today, 1 Year',
      date: 'Late September • 365 Days',
      description: '365 days of loving you, the best year of my life, and only the opening chapter of our forever.',
      photoId: 6,
    },
  ],
  photos: [
    {
      id: 1,
      imageUrl: 'https://cdn.phototourl.com/anon/2026-12-16-922756d8-e1b6-4d0e-a486-e5e194527c13.jpg',
      caption: 'Erstes Date',
      date: '03. Juli 2026',
      location: 'Atlantic Hotel',
      milestoneId: 1,
      rotation: -2.5,
    },
    {
      id: 2,
      imageUrl: 'https://cdn.phototourl.com/anon/2026-12-16-58ee6d6d-fa92-4a2d-b31f-09ecee6f944d.png',
      caption: 'Jahrestag',
      date: '27. September 2026',
      location: 'in den Feldern',
      milestoneId: 2,
      rotation: 3.2,
    },
    {
      id: 3,
      imageUrl: 'https://cdn.phototourl.com/anon/2026-12-16-2191705b-f0cb-4a93-923b-c892bb19fb4c.jpg',
      caption: 'Endlich wieder vereint',
      date: '11. September 2026',
      location: 'Zuhause',
      milestoneId: 3,
      rotation: -1.8,
    },
    {
      id: 4,
      imageUrl: 'https://cdn.phototourl.com/anon/2026-12-16-3d1489b4-59de-40ef-bb39-c92122dc2a79.jpg',
      caption: 'Happy birthday',
      date: '28. November 2026',
      location: 'in deinen Armen',
      milestoneId: 4,
      rotation: 2.1,
    },
    {
      id: 5,
      imageUrl: 'https://cdn.phototourl.com/anon/2026-12-16-795babef-2034-42cc-8b65-281a6fa1d568.png',
      caption: 'Nigel K + GF77 = <3 ft. Punchy',
      date: '-',
      location: 'unsere kleine Welt',
      milestoneId: 5,
      rotation: -3.0,
    },
    {
      id: 6,
      imageUrl: 'https://cdn.phototourl.com/anon/2026-12-16-a5fa2e79-9cee-4168-b970-c150e1f6edf2.jpg',
      caption: 'I miss you',
      date: '11. Juli 2026',
      location: 'mit meinem Lieblingsmenschen',
      milestoneId: 6,
      rotation: 1.5,
    },
  ],

  // ----------------------------------------------------------------------------
  // 5. 1-YEAR ANNIVERSARY MINI QUIZ
  // ----------------------------------------------------------------------------
  // 5. PLAYFUL 1-YEAR ANNIVERSARY TRIVIA (ROMANTIC BANTER)
  // ----------------------------------------------------------------------------
  quizTitle: 'Das ultimative Couple-Quiz',
  quizQuestions: [
    {
      id: 1,
      question: 'Was ist eine Kleinigkeit, die mir sofort den Tag versüßen würde?',
      options: [
        'Matcha 🍵',
        'Du 🦁',
        'Cookies 🍪',
        'Mein Bett 🛌',
      ],
      correctIndex: 1,
      correctExplanation: 'Eine einfache Frage als Warm-up, aber keine Sorge, es wird noch schwieriger 😉',
      wrongExplanation: 'Denk nochmal nach 😊',
      emoji: '🍑',
    },
    {
      id: 2,
      question: 'Welchen gemeinsamen Moment würde ich am liebsten noch einmal erleben?',
      options: [
        'Zusammen mit dir im Atlantic Hotel mit dieser tollen Stereo Anlage.',
        'In Stuttgart händchenhaltend und singend die Einkaufsstraßen hinunterhopsen.',
        'Das Feuerwerk bei der Heidelberger Schlossbeleuchtung bestaunen.',
        'Mit dir in die Therme bzw. Sauna gehen (*insert pfeifen*).',
      ],
      correctIndex: 2,
      correctExplanation: 'Eines meiner Lieblingsmomente mir dir <3',
      wrongExplanation: 'Gar nicht so leicht, wenn man bedenkt, dass jedes Date mit dir einfach nur ein Traum war 🤍',
      emoji: '✨',
    },
    {
      id: 3,
      question: 'Was war mein erster Eindruck von dir?',
      options: [
        'Er ist süß.',
        'So ein Bastard.',
        'Er sieht anders aus als auf seinen Bildern.',
        'Er ist genau mein Typ.',
      ],
      correctIndex: 3,
      correctExplanation: '...obwohl die anderen Auswahlmöglichkeiten ziemlich verlockend sind, muss ich zugeben 🤭',
      wrongExplanation: "Ziemlich tricky, oder? Probier's nochmal 😊",
      emoji: '🐧',
    },
    {
      id: 4,
      question: 'Was vermisse ich am meisten, wenn wir getrennt sind?',
      options: [
        'Deine breiten Schultern.',
        '*insert pfeifen*',
        'Unsere Albernheiten.',
        'Deinen Muschimagnet.',
      ],
      correctIndex: 2,
      correctExplanation: 'Nagut, ehrlich gesagt vermisse ich einfach ALLES an dir 🤧',
      wrongExplanation: 'Eigentlich hast du ja Recht... aber die richtige Antwort ist trotzdem eine andere 🤭',
      emoji: '💗',
    },
  ],
  quizResultTitle: 'Yay, du hast es geschafft! 🎉',
  quizResultDescription: 'Ich könnte nicht dankbarer sein, dass uns das Jahr 2026 zusammengebracht hat 🥰',
  quizResultVerdict: 'Zertifizierter Freund, Bestie und Soulmate ✨',
  quizContinueButtonText: 'Öffne jetzt deine geheime Neujahrsüberraschung... 💌',

  // ----------------------------------------------------------------------------
  // 6. FINAL 1-YEAR ANNIVERSARY LETTER
  // ----------------------------------------------------------------------------
  letterTitle: 'Für meinen Lieblingsmensch... ✨',
  letterGreeting: 'Mein Liebster,',
  letterParagraphs: [
    "auch wenn ich den Jahreswechsel heute nicht an deiner Seite verbringen kann, bist du in jedem meiner Gedanken bei mir.",
    "Ich wünschte, ich könnte dich um Mitternacht in meine Arme schließen und mit dir auf all das anstoßen, was noch vor uns liegt.",
    "Danke, dass du mein Jahr so besonders gemacht hast und jeden Tag ein bisschen schöner.",
    "Ich freue mich auf all die gemeinsamen Momente, die Abenteuer und die kleinen Augenblicke, die das neue Jahr für uns bereithält.",
    "Auf ein weiteres Jahr voller Liebe mit dir – und auf all die Jahre, die noch kommen.",
  ],
  letterAnniversaryBlessingTitle: 'Frohes Neues, mein Schatz 🎉',
  letterAnniversaryBlessingSubtitle: "Auf all die wundervollen Momente, die noch vor uns liegen.",
  letterSignOffLabel: 'Bis bald,',
};
