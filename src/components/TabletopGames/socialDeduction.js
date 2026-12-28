const directory = process.env.PUBLIC_URL + '/assets/tabletop-games/Social%20Deduction/';
const original = (filename) => directory + encodeURIComponent(filename);
const teamCredit = 'I created this game with Kevin, Jack, and Nick and served as lead designer.';

function printSheets(prefix, title, count, width, height) {
  return Array.from({ length: count }, (_, index) => ({
    src: directory + 'previews/' + prefix + '-' + (index + 1) + '.webp',
    caption: title + ', print sheet ' + (index + 1) + ' of ' + count,
    width,
    height
  }));
}

const socialDeduction = {
  id: 'SOCIAL-DEDUCTION',
  name: 'Social Deduction',
  language: 'en',
  type: 'boardgame',
  role: 'Lead Designer',
  thumbnailPath: directory + 'banner.png',
  description: 'A silent card game where everyone can see the rule in front of you except you. Can you figure it out before someone catches you breaking it? ' + teamCredit,
  longDescription: 'Race to empty your hand by matching suit or rank. Everyone has a rule card facing the other players, and every rule applies to the whole table. A pointed finger can signal a penalty. A Joker can replace the rule you thought you had figured out. ' + teamCredit,
  commentary: [
    'I designed the boardgame to pose as a social party game of UNO x Charade, but players that play it will find its rules strangely oppressive. This is a serious game disguised as a party game.',
    'There is isolation and absurdity from being the only one to not know your rule, and being required to follow it regardless. Aggression from being required to point at others not following the rules, despite them having no ways of knowing it. Tension from not being able to ask questions, explain yourself, or give clarifications. Disingenuity from fake laughs, recited greetings and phrases, gestures, and cardplay as required by the rule cards. Injustice from the deliberate ambiguity of rule cards, requiring players to table rules without communication.',
    'I\'ve played the game "Mao" and was somewhat inspired by it. It simulates the experience of living under an oppressive dictator kafkaesque regime. I shifted the focus on the horror experience, instead focusing on the social element of people living under a hostile environment where no one entirely understands the social rules, but is encouraged to turn on each other in the name of upkeep said rules. An environment where people are required to point, but forbidden from asking questions.'
  ],
  materials: {
    rulebook: {
      original: original('Social Deduction Rulebook Mini.pdf'),
      pages: printSheets('rulebook', 'Social Deduction rulebook', 4, 1237, 1600)
    },
    components: [
      {
        title: 'Rule Cards',
        description: 'Twenty rules for the table to follow during play.',
        format: 'PDF',
        original: original('rulecard final.pdf'),
        pages: printSheets('rule-cards', 'Rule cards', 5, 1600, 1132)
      },
      {
        title: 'Guidance Cards',
        description: 'Four folded cards with prompts for the discussion after play.',
        format: 'PDF',
        original: original('Guidance cards - four prompts - A4 print sheets.pdf'),
        pages: printSheets('guidance-cards', 'Guidance cards', 4, 1132, 1600)
      }
    ]
  }
};

export default socialDeduction;
