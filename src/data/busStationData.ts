import type { EllieMood } from '../ui/EllieHelper';

export type BusEnvironmentId =
  | 'entrance'
  | 'interior'
  | 'boarding'
  | 'bus_interior'
  | 'town_park';

export interface BusDialogueLine {
  speaker: 'ellie' | 'pip';
  text: string;
  ellieMood?: EllieMood;
  pipMood?: 'happy' | 'excited' | 'thinking' | 'confused' | 'encouraging' | 'celebrating';
}

export interface BusChoiceDef {
  id: string;
  label: string;
}

export interface BusActivityDef {
  id: number;
  envId: BusEnvironmentId;
  title: string;
  question: string;
  ellieQuestionMood: EllieMood;
  choices: [BusChoiceDef, BusChoiceDef];
  correctChoiceId: string;
  incorrectFeedback: string;
  incorrectEllieMood: 'thoughtful' | 'confused';
  correctFeedback: string;
  correctEllieMood: 'appreciative' | 'excited' | 'celebrating';
  npcThankYou?: {
    speaker: 'young_passenger' | 'elderly_passenger';
    text: string;
  };
  learningObjective: string;
}

export const BUS_INTRO_LINES: BusDialogueLine[] = [
  {
    speaker: 'ellie',
    text: 'Hello, Pip! Welcome to our bus station!',
    ellieMood: 'happy',
    pipMood: 'happy',
  },
  {
    speaker: 'pip',
    text: 'Wow! There are so many buses here!',
    ellieMood: 'happy',
    pipMood: 'excited',
  },
  {
    speaker: 'ellie',
    text: "We're going to visit the town park today. First, let's learn how to travel safely and responsibly!",
    ellieMood: 'curious',
    pipMood: 'happy',
  },
  {
    speaker: 'pip',
    text: "That sounds fun! Let's go!",
    ellieMood: 'appreciative',
    pipMood: 'excited',
  },
  {
    speaker: 'ellie',
    text: "I'll show you different situations on our trip. You can help me decide what we should do!",
    ellieMood: 'excited',
    pipMood: 'happy',
  },
];

export const BUS_ACTIVITIES: BusActivityDef[] = [
  {
    id: 1,
    envId: 'entrance',
    title: 'Cross the Road Safely',
    question: 'Look, Pip! The bus station is across the road. Should we run across or wait until it is safe?',
    ellieQuestionMood: 'curious',
    choices: [
      { id: 'run', label: 'Run across the road' },
      { id: 'wait', label: 'Wait and cross safely' },
    ],
    correctChoiceId: 'wait',
    incorrectFeedback:
      "Running across the road can be dangerous. Let's use the crossing, check both ways, and wait with a trusted adult until traffic stops.",
    incorrectEllieMood: 'thoughtful',
    correctFeedback:
      "That's a safe decision! We use the crossing, check both directions, and cross with a trusted adult only when cars stop.",
    correctEllieMood: 'appreciative',
    learningObjective: 'Pedestrian safety',
  },
  {
    id: 2,
    envId: 'interior',
    title: 'Wait in the Queue',
    question: 'Look at all these passengers, Pip! Should we go straight to the front or wait for our turn?',
    ellieQuestionMood: 'curious',
    choices: [
      { id: 'queue', label: 'Join the end of the queue' },
      { id: 'cut', label: 'Go straight to the front' },
    ],
    correctChoiceId: 'queue',
    incorrectFeedback:
      "Everyone deserves a turn. Going ahead of others isn't fair. Let's wait patiently in line.",
    incorrectEllieMood: 'confused',
    correctFeedback:
      'Wonderful choice! Waiting for our turn in line shows patience and respect for other people.',
    correctEllieMood: 'appreciative',
    learningObjective: 'Patience, fairness, and discipline',
  },
  {
    id: 3,
    envId: 'interior',
    title: 'Purchase a Bus Ticket',
    question: 'We need a ticket to travel on this bus. Should we buy a ticket or get on without one?',
    ellieQuestionMood: 'curious',
    choices: [
      { id: 'skip', label: 'Get on without a ticket' },
      { id: 'buy', label: 'Buy a bus ticket' },
    ],
    correctChoiceId: 'buy',
    incorrectFeedback:
      "We need to follow the ticket rules before traveling. Let's get our ticket at the counter first.",
    incorrectEllieMood: 'thoughtful',
    correctFeedback:
      "Great thinking, Pip! Getting a valid ticket is honest and part of being a responsible passenger.",
    correctEllieMood: 'excited',
    learningObjective: 'Honesty and following transportation rules',
  },
  {
    id: 4,
    envId: 'interior',
    title: 'Understand Station Signs',
    question: 'Look at this sign, Pip! What do you think it means?',
    ellieQuestionMood: 'curious',
    choices: [
      { id: 'no_litter', label: 'We should not throw rubbish here' },
      { id: 'allow_litter', label: 'We can throw rubbish here' },
    ],
    correctChoiceId: 'no_litter',
    incorrectFeedback:
      'Not quite! The red circle and line mean littering is not allowed here.',
    incorrectEllieMood: 'confused',
    correctFeedback:
      'You handled that really well! Signs help us understand important rules and keep public places clean.',
    correctEllieMood: 'appreciative',
    learningObjective: 'Understanding public signs and symbols',
  },
  {
    id: 5,
    envId: 'interior',
    title: 'Return a Lost Item',
    question: 'Hey, Pip! Look what I found on the bench—a cool superhero action figure! Should we keep it or help find its owner?',
    ellieQuestionMood: 'curious',
    choices: [
      { id: 'keep', label: 'Keep the action figure' },
      { id: 'return', label: 'Help return it to its owner' },
    ],
    correctChoiceId: 'return',
    incorrectFeedback:
      "Imagine how sad its owner might feel. We shouldn't keep things that belong to someone else. Let's bring it to Lost and Found.",
    incorrectEllieMood: 'thoughtful',
    correctFeedback:
      "That was very thoughtful, Pip! Returning lost belongings to the station desk is kind and honest.",
    correctEllieMood: 'excited',
    npcThankYou: {
      speaker: 'young_passenger',
      text: 'Thank you so much! I thought I had lost my favorite toy!',
    },
    learningObjective: 'Honesty, empathy, and responsibility',
  },
  {
    id: 6,
    envId: 'interior',
    title: 'Keep the Station Clean',
    question: "I've finished my snack! Should I leave this wrapper on the bench or put it in the bin?",
    ellieQuestionMood: 'curious',
    choices: [
      { id: 'bin', label: 'Put the wrapper in the bin' },
      { id: 'bench', label: 'Leave the wrapper on the bench' },
    ],
    correctChoiceId: 'bin',
    incorrectFeedback:
      'Leaving rubbish behind makes the station dirty. Public places belong to everyone, so we should take care of them.',
    incorrectEllieMood: 'confused',
    correctFeedback:
      "You're becoming a responsible traveler! Putting rubbish in the bin keeps our station clean for everyone.",
    correctEllieMood: 'appreciative',
    learningObjective: 'Cleanliness and environmental responsibility',
  },
  {
    id: 7,
    envId: 'boarding',
    title: 'Wait Behind the Safety Line',
    question: 'Our bus is coming! Should we move closer to it or wait behind the safety line?',
    ellieQuestionMood: 'curious',
    choices: [
      { id: 'closer', label: 'Move closer to the moving bus' },
      { id: 'behind_line', label: 'Wait behind the safety line' },
    ],
    correctChoiceId: 'behind_line',
    incorrectFeedback:
      'Moving buses can be dangerous. We should always stay behind the yellow line until the bus stops completely.',
    incorrectEllieMood: 'thoughtful',
    correctFeedback:
      "That's a safe decision! Waiting behind the yellow safety line keeps us safe until the bus stops.",
    correctEllieMood: 'appreciative',
    learningObjective: 'Vehicle safety and patience',
  },
  {
    id: 8,
    envId: 'boarding',
    title: 'Let Passengers Exit First',
    question: 'Our bus is here and some passengers are getting off. Should we get on now or let them leave first?',
    ellieQuestionMood: 'curious',
    choices: [
      { id: 'let_exit', label: 'Let passengers exit first' },
      { id: 'rush_on', label: 'Get on immediately' },
    ],
    correctChoiceId: 'let_exit',
    incorrectFeedback:
      "Let's not rush. Passengers inside need enough space to step off the bus safely first.",
    incorrectEllieMood: 'confused',
    correctFeedback:
      'Excellent manners! Letting passengers exit first makes boarding smoother and safer for everyone.',
    correctEllieMood: 'excited',
    learningObjective: 'Respect, patience, and safe boarding',
  },
  {
    id: 9,
    envId: 'bus_interior',
    title: 'Offer a Seat Kindly',
    question: "Look, Pip! That elderly passenger needs a seat, and you're able to move to another seat. What should we do?",
    ellieQuestionMood: 'curious',
    choices: [
      { id: 'keep_seat', label: 'Keep our seat without offering help' },
      { id: 'offer_seat', label: 'Offer our seat to the passenger' },
    ],
    correctChoiceId: 'offer_seat',
    incorrectFeedback:
      "When we're able to, offering our seat to someone who needs it more is a very kind thing to do.",
    incorrectEllieMood: 'thoughtful',
    correctFeedback:
      'That was so kind of you, Pip! Helping others when we can makes their bus ride much more comfortable.',
    correctEllieMood: 'appreciative',
    npcThankYou: {
      speaker: 'elderly_passenger',
      text: "Thank you, little friend. That's very kind of you!",
    },
    learningObjective: 'Kindness, empathy, and respect',
  },
  {
    id: 10,
    envId: 'bus_interior',
    title: 'Recognize the Destination',
    question: "We're going to the town park, Pip. This stop sign says School. Should we get off here or wait for the park?",
    ellieQuestionMood: 'curious',
    choices: [
      { id: 'wait_park', label: 'Wait for the town park' },
      { id: 'get_off_school', label: 'Get off at the school' },
    ],
    correctChoiceId: 'wait_park',
    incorrectFeedback:
      "That's not our destination. We should always check the stop sign carefully before leaving the bus.",
    incorrectEllieMood: 'confused',
    correctFeedback:
      'Great thinking, Pip! Checking destination signs helps us get off at the right stop. Next stop: Town Park!',
    correctEllieMood: 'celebrating',
    learningObjective: 'Observation, navigation, and attention',
  },
];

export const BUS_FINALE_LINES: BusDialogueLine[] = [
  {
    speaker: 'ellie',
    text: "Thank you, Pip! You made wonderful decisions today. You've learned how to be a safe, kind, and responsible traveler!",
    ellieMood: 'celebrating',
    pipMood: 'happy',
  },
  {
    speaker: 'pip',
    text: 'That was a fun adventure! Now I know how to travel safely and help others!',
    ellieMood: 'appreciative',
    pipMood: 'celebrating',
  },
];

export const BUS_LEARNING_SUMMARY: string[] = [
  'Road and bus safety',
  'Patience and discipline',
  'Honesty and responsibility',
  'Understanding public signs',
  'Keeping public places clean',
  'Kindness and empathy',
  'Recognizing destinations',
];

export const BUS_BACKGROUNDS = [
  'bus_env_entrance',
  'bus_env_interior',
  'bus_env_boarding',
  'bus_env_bus_interior',
  'bus_env_town_park',
] as const;

export const BUS_STATIC_SPRITES = [
  'ellie_happy',
  'npc_ticket_clerk',
  'npc_passenger_1',
  'npc_passenger_2',
  'npc_young_passenger',
  'npc_elderly_passenger',
  'prop_town_bus',
  'prop_town_car',
  'prop_action_figure',
  'prop_bus_ticket',
  'prop_rubbish_bin',
  'prop_snack_wrapper',
  'prop_no_littering_sign',
  'badge_smart_traveler',
] as const;
