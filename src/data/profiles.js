// ---------------------------------------------------------------------------
// profiles.js
//
// Data for the "Chameleon Catch: Build a Profile" game.
// ---------------------------------------------------------------------------

import gandhiImg from '../assets/profiles/gandhi.webp';
import nehruImg from '../assets/profiles/nehru.webp';
import boseImg from '../assets/profiles/bose.webp';
import patelImg from '../assets/profiles/patel.webp';
import gokhaleImg from '../assets/profiles/gokhale.webp';
import naiduImg from '../assets/profiles/naidu.webp';
import tilakImg from '../assets/profiles/tilak.webp';
import bhagatSinghImg from '../assets/profiles/bhagat-singh.webp';
import arunaAsafAliImg from '../assets/profiles/aruna-asaf-ali.webp';
import khanAbdulGhaffarKhanImg from '../assets/profiles/khan-abdul-ghaffar-khan.webp';
import kelappanImg from '../assets/profiles/kelappan.webp';
import ambedkarImg from '../assets/profiles/ambedkar.webp';
import tagoreImg from '../assets/profiles/tagore.webp';
import bankimChandraImg from '../assets/profiles/bankim-chandra-chatterjee.webp';

export const PROFILE_FIELDS = [
  { key: 'name', label: 'Name', question: 'Who is this?' },
  { key: 'knownAs', label: 'Known As', question: 'What is this person popularly known as?' },
  { key: 'birthYear', label: 'Born', question: 'In which year was this person born?' },
  { key: 'birthplace', label: 'Birthplace', question: 'Where was this person born?' },
  { key: 'contribution', label: 'Known For', question: 'What is this person best known for?' },
];

export const PROFILES = [
  {
    id: 'gandhi',
    image: gandhiImg,
    name: 'Mahatma Gandhi',
    knownAs: 'Bapuji',
    birthYear: '1869',
    birthplace: 'Porbandar, Gujarat',
    contribution: 'Led the Salt Satyagraha (Dandi March) and the Quit India Movement',
  },
  {
    id: 'nehru',
    image: nehruImg,
    name: 'Jawaharlal Nehru',
    knownAs: 'Chachaji',
    birthYear: '1889',
    birthplace: 'Allahabad, Uttar Pradesh',
    contribution: "India's first Prime Minister; declared India's independence",
  },
  {
    id: 'bose',
    image: boseImg,
    name: 'Subhash Chandra Bose',
    knownAs: 'Netaji',
    birthYear: '1897',
    birthplace: 'Cuttack, Odisha',
    contribution: 'Formed the Indian National Army and fought against the British',
  },
  {
    id: 'patel',
    image: patelImg,
    name: 'Sardar Vallabhbhai Patel',
    knownAs: 'Iron Man of India',
    birthYear: '1875',
    birthplace: 'Nadiad, Gujarat',
    contribution: 'United the Princely States into the Indian Union',
  },
  {
    id: 'gokhale',
    image: gokhaleImg,
    name: 'Gopal Krishna Gokhale',
    knownAs: 'The guru who guided Gandhiji into politics',
    birthYear: '1866',
    birthplace: 'Kotluk, Maharashtra',
    contribution: 'Founded the Servants of India Society',
  },
  {
    id: 'naidu',
    image: naiduImg,
    name: 'Sarojini Naidu',
    knownAs: 'Nightingale of India',
    birthYear: '1879',
    birthplace: 'Hyderabad',
    contribution: 'First woman President of the Indian National Congress',
  },
  {
    id: 'tilak',
    image: tilakImg,
    name: 'Bal Gangadhar Tilak',
    knownAs: 'Lokmanya',
    birthYear: '1856',
    birthplace: 'Ratnagiri, Maharashtra',
    contribution: '"Swaraj is my birthright and I shall have it"',
  },
  {
    id: 'bhagat-singh',
    image: bhagatSinghImg,
    name: 'Bhagat Singh',
    knownAs: 'Shaheed-e-Azam (Martyr)',
    birthYear: '1907',
    birthplace: 'Lyallpur, Punjab',
    contribution: 'Took up arms against the British; hanged at the age of 23',
  },
  {
    id: 'aruna-asaf-ali',
    image: arunaAsafAliImg,
    name: 'Aruna Asaf Ali',
    knownAs: 'Grand Old Lady of the Indian Independence Movement',
    birthYear: '1909',
    birthplace: 'Kalka, Punjab',
    contribution: 'Known as the "Queen of the Quit India Movement"',
  },
  {
    id: 'khan-abdul-ghaffar-khan',
    image: khanAbdulGhaffarKhanImg,
    name: 'Khan Abdul Ghaffar Khan',
    knownAs: 'Frontier Gandhi',
    birthYear: '1890',
    birthplace: 'Utmanzai, North-West Frontier Province',
    contribution: "Followed Gandhiji's ideals of truth and non-violence",
  },
  {
    id: 'kelappan',
    image: kelappanImg,
    name: 'K. Kelappan',
    knownAs: 'Kerala Gandhi',
    birthYear: '1889',
    birthplace: 'Mangalam Village, Kerala',
    contribution: 'Led the Salt Law protest at Payyannur Beach, Kannur',
  },
  {
    id: 'ambedkar',
    image: ambedkarImg,
    name: 'Dr. B.R. Ambedkar',
    knownAs: 'Architect of the Indian Constitution',
    birthYear: '1891',
    birthplace: 'Mhow, Madhya Pradesh',
    contribution: "India's first Law Minister; led the drafting of the Constitution",
  },
  {
    id: 'tagore',
    image: tagoreImg,
    name: 'Rabindranath Tagore',
    knownAs: 'Gurudev',
    birthYear: '1861',
    birthplace: 'Kolkata, West Bengal',
    contribution: "Wrote India's National Anthem, 'Jana Gana Mana'",
  },
  {
    id: 'bankim-chandra-chatterjee',
    image: bankimChandraImg,
    name: 'Bankim Chandra Chatterjee',
    knownAs: 'Sahitya Samrat (Emperor of Literature)',
    birthYear: '1838',
    birthplace: 'Naihati, West Bengal',
    contribution: "Wrote India's National Song, 'Vande Mataram'",
  },
];

export const PROFILES_BY_ID = PROFILES.reduce((acc, p) => {
  acc[p.id] = p;
  return acc;
}, {});
