import parrotImg from '../../assets/evs/Winged Buddies/parrot.webp';
import crowImg from '../../assets/evs/Winged Buddies/crow.webp';
import duckImg from '../../assets/evs/Winged Buddies/duck.webp';
import eagleImg from '../../assets/evs/Winged Buddies/eagle.webp';
import hornbillImg from '../../assets/evs/Winged Buddies/hornbill.webp';
import kingfisherImg from '../../assets/evs/Winged Buddies/kingfisher.webp';
import mynaImg from '../../assets/evs/Winged Buddies/myna.webp';
import ostrichImg from '../../assets/evs/Winged Buddies/ostrich.webp';
import peacockImg from '../../assets/evs/Winged Buddies/peacock.webp';
import pheasantImg from '../../assets/evs/Winged Buddies/pheasant.webp';
import wagtailImg from '../../assets/evs/Winged Buddies/wagtail.webp';

const getMockImage = (name) => `https://placehold.co/400x400?text=${name}`;

export const birdsData = [
  {
    id: 'crow',
    name: 'Crow',
    image: crowImg,
    clues: [
      "I am completely black in color.",
      "I am very smart.",
      "You can hear my loud 'caw-caw' sound.",
      "I eat almost anything I can find.",
      "I am very common in cities and towns.",
      "I like to build nests high up in trees."
    ]
  },
  {
    id: 'pheasant',
    name: 'Pheasant',
    image: pheasantImg,
    clues: [
      "I am a large bird that spends a lot of time on the ground.",
      "Male birds of my kind have very colorful feathers.",
      "I have a long, pointed tail.",
      "I prefer to run or hide rather than fly away.",
      "I eat seeds, insects, and small fruits.",
      "I live in fields and woodland edges."
    ]
  },
  {
    id: 'myna',
    name: 'Myna',
    image: mynaImg,
    clues: [
      "I am a brown bird with a black head.",
      "I have yellow skin around my eyes and a yellow beak.",
      "I am very good at copying sounds, even human words!",
      "I walk on the ground with a funny walk.",
      "I am very noisy and travel in groups.",
      "I am a common bird found all over India."
    ]
  },
  {
    id: 'peacock',
    name: 'Peacock',
    image: peacockImg,
    clues: [
      "I am a big, colourful bird.",
      "I have a beautiful crown on my head.",
      "My long tail has spots that look like eyes.",
      "I open my feathers and dance in the rain.",
      "I am the national bird of India.",
      "I cannot fly very high."
    ]
  },
  {
    id: 'hornbill',
    name: 'Hornbill',
    image: hornbillImg,
    clues: [
      "I am known for my very large, curved beak.",
      "My beak often has a 'casque' (a hard bump) on top.",
      "I have black and white feathers.",
      "I love eating fruits from tall trees.",
      "I am a state bird of Kerala.",
      "My wingbeats are very loud when I fly."
    ]
  },
  {
    id: 'wagtail',
    name: 'Wagtail',
    image: wagtailImg,
    clues: [
      "I am a small, slender bird.",
      "I am often seen running quickly on the ground.",
      "I am famous for constantly bobbing my tail up and down.",
      "I usually stay near water or wet grass.",
      "I catch small insects for my food.",
      "My colors are usually black, white, or yellow."
    ]
  },
  {
    id: 'parrot',
    name: 'Parrot',
    image: parrotImg,
    clues: [
      "I am a green bird.",
      "My beak is red and sharp.",
      "I use my legs to climb trees.",
      "I hold my food with my feet.",
      "I have a long tail.",
      "I have a pink ring around my neck."
    ]
  },
  {
    id: 'ostrich',
    name: 'Ostrich',
    image: ostrichImg,
    clues: [
      "I am the largest bird in the world.",
      "I am too heavy and I cannot fly.",
      "I have very long legs and a long neck.",
      "I can run very, very fast.",
      "I lay the largest eggs of any living animal.",
      "I live in the dry, hot places of Africa."
    ]
  },
  {
    id: 'kingfisher',
    name: 'Kingfisher',
    image: kingfisherImg,
    clues: [
      "I hunt for my food.",
      "I live near water.",
      "I love to eat fish.",
      "You can see me near ponds and rivers.",
      "I don't eat seeds or grains.",
      "My name has the word 'fish' in it."
    ]
  },
  {
    id: 'eagle',
    name: 'Eagle',
    image: eagleImg,
    clues: [
      "I am a very large and powerful hunting bird.",
      "I fly very high in the sky.",
      "I have amazing eyesight to spot my food from far away.",
      "I have sharp, curved claws called talons.",
      "I build huge nests high up on tall trees or cliffs.",
      "I have a sharp, hooked beak for tearing meat."
    ]
  },
  {
    id: 'duck',
    name: 'Duck',
    image: duckImg,
    clues: [
      "I am a bird that loves to swim.",
      "I have webbed feet to help me paddle in water.",
      "My feathers are waterproof so I stay dry.",
      "I have a flat beak called a bill.",
      "You can often hear me making a 'quack' sound.",
      "I waddle from side to side when I walk on land."
    ]
  },
  {
    id: 'woodpecker',
    name: 'Woodpecker',
    image: getMockImage('Woodpecker'),
    clues: [
      "I spend most of my time clinging to tree trunks.",
      "I use my strong, sharp beak to tap on wood.",
      "You can hear me drumming on trees from far away.",
      "I make holes in trees to find insects inside.",
      "I have a very long, sticky tongue to catch bugs.",
      "My stiff tail feathers help me balance on the tree."
    ]
  },
  {
    id: 'hummingbird',
    name: 'Hummingbird',
    image: getMockImage('Hummingbird'),
    clues: [
      "I am one of the smallest birds in the world.",
      "I can flap my wings incredibly fast.",
      "My wings make a hum sound when I fly.",
      "I am the only bird that can fly backwards!",
      "I have a long, thin beak like a needle.",
      "I love to drink sweet nectar from colorful flowers."
    ]
  }
];
