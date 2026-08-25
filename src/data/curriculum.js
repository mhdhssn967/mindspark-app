export const curriculum = {
  classes: [
    { id: 'class1', title: 'Class 1', color: 'bg-primary' },
    { id: 'class2', title: 'Class 2', color: 'bg-secondary' },
    { id: 'class3', title: 'Class 3', color: 'bg-accent' },
    { id: 'class4', title: 'Class 4', color: 'bg-primary' },
    { id: 'class5', title: 'Class 5', color: 'bg-secondary' },
    { id: 'class6', title: 'Class 6', color: 'bg-accent' },
    { id: 'class7', title: 'Class 7', color: 'bg-primary' },
    { id: 'class8', title: 'Class 8', color: 'bg-secondary' },
  ],
  subjects: [
    { id: 'english', title: 'English', icon: '📚', color: 'bg-blue-500' },
    { id: 'maths', title: 'Maths', icon: '🔢', color: 'bg-red-500' },
    { id: 'evs', title: 'EVS', icon: '🌿', color: 'bg-green-500' }
  ],
  chapters: {
    'class4_maths': [
      { id: 'ch1', title: 'Numbers & Arithmetic', description: 'Learn basics of numbers.' },
      { id: 'ch2', title: 'Geometry', description: 'Shapes and spaces.' }
    ],
    'class4_evs': [
      { id: 'ch1', title: 'India is my country', description: 'Learn about the states of India.' },
      { id: 'ch2', title: 'Winged Buddies', description: 'Learn about our winged friends.' }
    ]
  },
  sections: {
    'class4_maths_ch1': [
      { id: 'sec1', title: 'Addition Runner', description: 'Practice addition with a runner game.', gameId: 'MathRunner' }
    ],
    'class4_evs_ch1': [
      { id: 'sec1', title: 'India Map Explorer', description: 'Find the correct state on the map.', gameId: 'IndiaMap' },
      { id: 'sec2', title: 'Arrival Timeline', description: 'Learn how foreigners arrived in India.', gameId: 'TimelineGame' },
      { id: 'sec3', title: 'India is my country Matchmaking', description: 'Match the facts about India!', gameId: 'MatchmakingGame' },
      { id: 'sec4', title: 'Chameleon Catch Profile Builder', description: 'Catch the right facts to build profiles!', gameId: 'ChameleonCatch' }
    ],
    'class4_evs_ch2': [
      { id: 'sec1', title: 'Bird Identifier', description: 'Can you identify these winged buddies?', gameId: 'BirdIdentifier' },
      { id: 'sec2', title: 'Bird Ecosystem', description: 'Explore the bird ecosystem.', gameId: 'BirdEcosystem' },
      { id: 'sec3', title: 'Who Eats What?', description: 'Match each bird with the food it eats.', gameId: 'WhoEatsWhat' },
      { id: 'sec4', title: 'Whose Nest is This?', description: 'Match the nest to the bird that built it.', gameId: 'WhoseNest' }
    ]
  }
};
