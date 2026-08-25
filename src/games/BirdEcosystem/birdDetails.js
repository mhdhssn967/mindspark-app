import duckNestImg from '../../assets/evs/Winged Buddies/ecosystem/nests/duck_nest_1787480259558.webp';
import woodpeckerNestImg from '../../assets/evs/Winged Buddies/ecosystem/nests/woodpecker_nest_1787480273645.webp';
import parrotNestImg from '../../assets/evs/Winged Buddies/ecosystem/nests/parrot_nest_1787480286969.webp';
import kingfisherNestImg from '../../assets/evs/Winged Buddies/ecosystem/nests/kingfisher_nest_1787480298640.webp';
import eagleNestImg from '../../assets/evs/Winged Buddies/ecosystem/nests/eagle_nest_1787480309951.webp';
import storkNestImg from '../../assets/evs/Winged Buddies/ecosystem/nests/stork_nest_1787480320377.webp';
import hornbillNestImg from '../../assets/evs/Winged Buddies/ecosystem/nests/hornbill_nest_1787480335006.webp';
import wagtailNestImg from '../../assets/evs/Winged Buddies/ecosystem/nests/wagtail_nest.png';
import mynaNestImg from '../../assets/evs/Winged Buddies/ecosystem/nests/myna_nest_1787480359035.webp';
import sunbirdNestImg from '../../assets/evs/Winged Buddies/ecosystem/nests/sunbird_nest_1787482691871.webp';
import barnowlNestImg from '../../assets/evs/Winged Buddies/ecosystem/nests/barnowl_nest.png';
import forestowlNestImg from '../../assets/evs/Winged Buddies/ecosystem/nests/forestowl_nest.png';
import eagleSound from '../../assets/evs/Winged Buddies/ecosystem/sounds/eagle.m4a';
import parrotSound from '../../assets/evs/Winged Buddies/ecosystem/sounds/parrot.m4a';
import mynaSound from '../../assets/evs/Winged Buddies/ecosystem/sounds/myna.m4a';
import duckSound from '../../assets/evs/Winged Buddies/ecosystem/sounds/duck.m4a';
import storkSound from '../../assets/evs/Winged Buddies/ecosystem/sounds/stork.m4a';
import kingfisherSound from '../../assets/evs/Winged Buddies/ecosystem/sounds/kingfisher.m4a';
import hornbillSound from '../../assets/evs/Winged Buddies/ecosystem/sounds/hornbill.m4a';
import woodpeckerSound from '../../assets/evs/Winged Buddies/ecosystem/sounds/woodpecker.mp3';
import sunbirdSound from '../../assets/evs/Winged Buddies/ecosystem/sounds/sunbird.m4a';
import forestowlSound from '../../assets/evs/Winged Buddies/ecosystem/sounds/forestowl_sound.m4a';
import barnowlSound from '../../assets/evs/Winged Buddies/ecosystem/sounds/barnowl_sound.m4a';
import fishowlSound from '../../assets/evs/Winged Buddies/ecosystem/sounds/fishowl_sound.m4a';
import fishowlNestImg from '../../assets/evs/Winged Buddies/ecosystem/nests/fishowl_nest.png';

export const birdDetails = [
  {
    name: 'Duck',
    habitat: 'Ponds & Lakes',
    food: 'Insects & aquatic plants',
    feature: 'Webbed feet for swimming',
    nestImage: duckNestImg,
    soundFile: duckSound,
    nestFacts: [
      "Builds its nest on the ground near water.",
      "Lines the nest with soft feathers plucked from its own chest.",
      "Hides the nest in tall grass or reeds.",
      "Lays up to 12 eggs at a time!"
    ],
    didYouKnow: "A group of ducks on the water is called a 'raft' or a 'paddling'!"
  },
  {
    name: 'Woodpecker',
    habitat: 'Forests & Woodlands',
    food: 'Insects & tree sap',
    feature: 'Strong beak for drumming on wood',
    nestImage: woodpeckerNestImg,
    soundFile: woodpeckerSound,
    nestFacts: [
      "Uses its strong beak like a hammer to drill a hole in a tree trunk.",
      "The hole is deep and safe from predators.",
      "Lies white eggs on a soft bed of wood chips inside the hole.",
      "Often makes a new hole every year!"
    ],
    didYouKnow: "Woodpeckers can peck up to 20 times per second to drill a hole in a tree!"
  },
  {
    name: 'Parrot',
    habitat: 'Tropical Forests & Woodlands',
    food: 'Seeds, nuts & fruits',
    feature: 'Strong curved beak & bright feathers',
    nestImage: parrotNestImg,
    soundFile: parrotSound,
    nestFacts: [
      "Does not build a nest! It uses natural tree hollows.",
      "Lays eggs on a soft bed of wood dust.",
      "Both parents protect the tree cavity.",
      "Lays 2-4 round white eggs."
    ],
    didYouKnow: "Parrots are one of the few birds that can use their feet to pick up food and bring it to their mouths!"
  },
  {
    name: 'Kingfisher',
    habitat: 'Rivers & Streams',
    food: 'Small fish & insects',
    feature: 'Swift diving & bright blue feathers',
    nestImage: kingfisherNestImg,
    soundFile: kingfisherSound,
    nestFacts: [
      "Digs a long tunnel into the muddy bank of a river to make its nest.",
      "The tunnel can be up to 3 feet long!",
      "Does not use twigs, just lays eggs on the dirt at the end of the tunnel.",
      "Lays 5-7 glossy white eggs."
    ],
    didYouKnow: "Kingfishers close their eyes completely when they dive into the water to catch a fish!"
  },
  {
    name: 'Eagle',
    habitat: 'Mountains & High Trees',
    food: 'Small mammals & fish',
    feature: 'Excellent eyesight and powerful talons',
    nestImage: eagleNestImg,
    soundFile: eagleSound,
    nestFacts: [
      "Builds massive stick nests called 'eyries' high up in tall trees or on cliffs.",
      "Uses the same nest year after year, adding new sticks.",
      "Nests can weigh up to a ton!",
      "Lays 1-3 dull white eggs."
    ],
    didYouKnow: "A bald eagle's eyesight is so sharp it can spot a rabbit from more than three miles away!"
  },
  {
    name: 'Stork',
    habitat: 'Marshes & Wetlands',
    food: 'Fish, frogs & insects',
    feature: 'Long legs for wading in water',
    nestImage: storkNestImg,
    soundFile: storkSound,
    nestFacts: [
      "Builds huge stick nests on top of tall trees, buildings, or towers.",
      "The same nest is often used for many years, growing heavier.",
      "Both mother and father take turns keeping the eggs warm.",
      "Lays 3-5 chalky white eggs."
    ],
    didYouKnow: "Storks do not sing! Instead, they communicate by loudly clattering their long bills together."
  },
  {
    name: 'Hornbill',
    habitat: 'Rainforests & Tall Trees',
    food: 'Fruits, insects & small animals',
    feature: 'Large, curved, colorful beak',
    nestImage: hornbillNestImg,
    soundFile: hornbillSound,
    nestFacts: [
      "Finds a large hole in a tall tree.",
      "The mother goes inside, and the father seals the hole with mud!",
      "Only a tiny slit is left for the father to pass food to the mother.",
      "She stays safely inside until the babies are ready to fly out."
    ],
    didYouKnow: "The 'casque' (helmet) on top of a hornbill's beak is completely hollow and acts like a microphone to make their calls louder!"
  },
  {
    name: 'Wagtail',
    habitat: 'Near Water & Open Spaces',
    food: 'Insects',
    feature: 'Constantly wags its long tail',
    nestImage: wagtailNestImg,
    nestFacts: [
      "Builds a cup-shaped nest hidden in holes or crevices.",
      "Uses grass, roots, and moss to make the nest.",
      "Lines the inside softly with hair and feathers.",
      "Lays 5-6 speckled eggs."
    ],
    didYouKnow: "Wagtails get their name from their habit of constantly bobbing their tails up and down!"
  },
  {
    name: 'Myna',
    habitat: 'Cities & Open Woods',
    food: 'Insects, fruits & scraps',
    feature: 'Yellow eye patch & mimicry',
    nestImage: mynaNestImg,
    soundFile: mynaSound,
    nestFacts: [
      "Builds messy nests using twigs, roots, and human rubbish like paper and plastic.",
      "Often nests in holes in walls, under roofs, or in tree hollows.",
      "Lays bright sky-blue eggs.",
      "Lives very close to our houses and is very smart."
    ],
    didYouKnow: "Mynas are amazing mimics and can learn to copy human words and sounds perfectly!"
  },
  {
    name: 'Sunbird',
    habitat: 'Gardens & Forests',
    food: 'Nectar from flowers',
    feature: 'Long, thin curved beak',
    nestImage: sunbirdNestImg,
    soundFile: sunbirdSound,
    nestFacts: [
      "Hangs a small, pouch-like nest from the branch of a bush.",
      "Makes the nest using soft plant fibers, spider webs, and leaves.",
      "Lays 2 tiny eggs inside the hanging home.",
      "The spider web helps hold the nest together tightly!"
    ],
    didYouKnow: "Sunbirds can hover in the air just like hummingbirds while they drink nectar from flowers!"
  },
  {
    name: 'Barn Owl',
    habitat: 'Farms & Old Buildings',
    food: 'Mice and small rats',
    feature: 'Heart-shaped face',
    nestImage: barnowlNestImg,
    soundFile: barnowlSound,
    nestFacts: [
      "Does not build a real nest made of twigs.",
      "Lays its eggs in dark places like old tree hollows or attics.",
      "Lays 4 to 7 round, pure white eggs.",
      "Often called the 'Farmer\'s Friend' because it eats pests."
    ],
    didYouKnow: "Barn owls fly completely silently! Their special feathers muffle the sound of their wings."
  },
  {
    name: 'Forest Owl',
    habitat: 'Dense Forests',
    food: 'Small animals and birds',
    feature: 'Large eyes for seeing in the dark',
    nestImage: forestowlNestImg,
    soundFile: forestowlSound,
    nestFacts: [
      "Finds a very large, natural hole inside a big forest tree.",
      "Does not collect leaves or twigs for the nest.",
      "Lays 2 or 3 white eggs on the wooden floor of the hollow.",
      "Stays hidden inside the dark hollow during the daytime."
    ],
    didYouKnow: "Owls cannot move their eyes! Instead, they can turn their heads almost all the way around to look behind them!"
  },
  { name: 'Fish Owl', habitat: 'Near Water', food: 'Fish and frogs', feature: 'Large size and ear tufts', nestImage: fishowlNestImg, soundFile: fishowlSound, nestFacts: ['Nests in large tree hollows near water.', 'Does not build its own nest, uses natural cavities.', 'Lays 1-2 eggs.', 'Hunts mainly at night.'], didYouKnow: 'Fish Owls have rough bumps on their feet to help them hold onto slippery fish!' }
];
