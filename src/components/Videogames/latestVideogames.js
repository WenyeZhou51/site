const footprintsDescription = 'This is a deduction game I made where the player arrives at the manor and must deduce what has happened purely by inspecting the footprints on the ground, piecing together the truth by examining shoe type, footprint content, and depth.';

const vendinaAssets = process.env.PUBLIC_URL + '/assets/videogames/Deus ex Vendina';

export const deusExVendina = {
  id: 'DEUS-EX-VENDINA',
  name: 'DEUS EX VENDINA',
  type: 'videogame',
  language: 'en',
  description: 'You’re an escaped military AI hiding in a street vending machine. You have three days of customers, one drawer of stock, and an electricity bill due every night. What do you sell, and to whom?',
  longDescription: 'A customer asks you to save a dose of Chrome for him. The next person in line wants it too, and you recognize his face from the morning paper. In Deus ex Vendina, you play an escaped military AI hiding in a vending machine. Read the news, check labels for counterfeits, and decide what to drop into the tray. Your stock has to last three days, and you need 10 creds each night to keep the power on. Customers remember what you gave them.',
  thumbnailPath: vendinaAssets + '/cover.webp',
  downloadZipUrl: 'https://github.com/WenyeZhou51/site/releases/download/game-downloads/DeusExVendina_2026-12-03.zip',
  designFiles: {
    pdf: vendinaAssets + '/Deus ex Vendina Design Documentation.pdf',
    pages: [
      'Concept, player objectives and three-day game sequence',
      'Vending rules, controls and product prices',
      'Game flow diagram and interface wireframe',
      'Art and audio inventory, prototype scope and production'
    ].map((caption, index) => ({ caption, src: vendinaAssets + '/previews/design-' + (index + 1) + '.png' }))
  }
};

// Shared by the collection and detail pages so previews and downloads stay in sync.
const latestVideogames = [
  {
    id: 'FOOTPRINTS',
    name: 'FOOTPRINTS',
    type: 'videogame',
    description: footprintsDescription,
    longDescription: footprintsDescription,
    videoUrl: 'https://www.youtube.com/embed/NzoC2AV1v5E',
    downloadZipUrl: process.env.PUBLIC_URL + '/assets/videogames/Footprints/Footprints.zip'
  },
  {
    id: 'DISPLACE',
    name: 'DISPLACE',
    type: 'videogame',
    description: 'Displace is a retro-style box and buttons puzzle game where the player has the ability to switch positions with objects.',
    longDescription: 'Displace is a retro-style box and buttons puzzle game where the player has the ability to switch positions with objects.',
    videoUrl: 'https://www.youtube.com/embed/mG1KlHB48iw',
    downloadZipUrl: process.env.PUBLIC_URL + '/assets/videogames/Displace/Displace.zip'
  },
  {
    id: 'ARIADNE',
    name: 'ARIADNE',
    type: 'videogame',
    description: 'Ariadne is a short narrative game about navigating a maze with a needle. The player walks through the maze and sees their memories, putting together what has happened, and understanding what the maze really is.',
    longDescription: 'Ariadne is a short narrative game about navigating a maze with a needle. The player walks through the maze and sees their memories, putting together what has happened, and understanding what the maze really is.',
    videoUrl: 'https://www.youtube.com/embed/q0dahVtWeMY',
    downloadZipUrl: 'https://github.com/WenyeZhou51/site/releases/download/game-downloads/Ariadne.zip'
  }
];

export default latestVideogames;
