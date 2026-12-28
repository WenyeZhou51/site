const footprintsDescription = 'This is a deduction game I made where the player arrives at the manor and must deduce what has happened purely by inspecting the footprints on the ground, piecing together the truth by examining shoe type, footprint content, and depth.';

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
