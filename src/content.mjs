export const profile = {
  name: 'Tolga Eren Akdemir',
  email: 'takdemirbusiness@gmail.com',
  github: 'https://github.com/teakdemir',
  linkedin: 'https://www.linkedin.com/in/tolga-eren-akdemir-1b9021266/',
};

// In the same order as the numbered images from the original portfolio.
export const surprises = [
  'A man posing beside a presentation board.',
  'A man in glasses looking up at the camera in a bathroom.',
  'A black-and-white close-up of a bearded man under a showerhead.',
  'A man on the beach in a towel, captioned “YOK”.',
  'A rotating spit of chicken döner.',
  'A cartoon sloth wearing a racing cap.',
  'Cartoon characters with a yellow umbrella.',
  'Four silhouettes in a red-lit corridor.',
  'A cartoon Ottoman soldier with a sword and a mustache.',
  'A man making a face at a press conference.',
];

// Screenshot paths are relative to public/images. The first shot is the cover.
export const selected = [
  {
    id: 'orhun',
    title: 'O.R.H.U.N',
    engine: 'Godot',
    genre: 'Marine simulation',
    description: 'The simulator automatically turns every S-57 nautical chart you upload into a 3D map for testing autonomous vessels.',
    contribution: 'I used Python and GDAL to read S-57 charts, then rebuilt the coastline in Godot. The simulated vessel sends lidar data to ROS 2 and steers using the commands it gets back.',
    action: 'View screenshots',
    shots: [
      ['orhun-ship', 'An overhead view of a boat passing between red and white navigation markers.'],
      ['orhun-wide', 'A wide view of the water and coastline in the simulator.'],
      ['orhun-map', 'Detail of a 3D map generated from nautical chart data.'],
    ],
  },
  {
    id: 'rageful-sorrow',
    title: 'Rageful Sorrow',
    engine: 'Unity 6',
    genre: '10-day game jam',
    description: 'Taking a hit makes your next shot stronger. Landing one makes it weaker. Fill either meter and your run ends.',
    contribution: 'I led two developers and an artist for the Pirate Game Jam. I designed the Rage and Sorrow meters so that even landing a perfect shot can put the player in danger.',
    link: 'https://baybaboon.itch.io/ragefulsorrow',
    action: 'Play on itch.io',
    shots: [['rageful-sorrow', 'A girl with green pigtails faces three enemies in a mint-tiled room.']],
  },
  {
    id: 'legacy-chronicles',
    title: 'Legacy Chronicles',
    engine: 'Godot',
    genre: 'Space combat',
    description: 'I programmed the ship’s movement, dash and combat for a space shooter with a story campaign and an endless survival mode.',
    contribution: 'I spent six months on an eight-person team building a space shooter. My part was getting the ship to move, dodge and fire.',
    link: 'https://mertkavilcioglu.itch.io/legacy-chronicles',
    action: 'View on itch.io',
    shots: [['legacy-chronicles', 'A tiny ship faces a much larger vessel in a star field.']],
  },
  {
    id: 'project-bitler',
    title: 'Project: Bitler',
    engine: 'Unity 5',
    genre: 'Top-down shooter',
    description: 'I led a student team building a sci-fi take on the siege of Constantinople. I designed the map and programmed enemy combat.',
    contribution: 'We built this game at Atılım Game Developers Club to teach the basics of game development. I implemented the compass and quest system to guide players across the map.',
    link: 'https://atilimogt.itch.io/projectbitler',
    action: 'View on itch.io',
    shots: [['project-bitler', 'Tents and troops spread across a pixel-art battlefield.']],
  },
];

export const inProgress = [
  {
    id: 'endless-wave',
    title: 'Endless Wave',
    description: 'Fight off zombies with a nail gun. At the Blood Forge, give up an upgrade for one wave and earn it back stronger if you survive.',
    shots: [
      ['endless-wave/foundry', 'Zombie miners close in on the player in the foundry.'],
      ['endless-wave/conductive-nail', 'The Conductive Nail hits a crowd of miners in wave six.'],
      ['endless-wave/upgrade-cards', 'Upgrade choices after a wave. Offense, defense or a wildcard.'],
      ['endless-wave/blood-forge', 'The Blood Forge shows the cost of upgrading Reinforced Suit.'],
    ],
  },
  {
    id: 'saha-vs',
    title: 'Saha VS',
    description: 'I’m developing this football game with a friend. Race for possession, line up your shot and try to beat the keeper.',
    shots: [
      ['saha-vs/duel', 'Two players battle for the ball under the stadium floodlights.'],
      ['saha-vs/goal', 'The keeper dives for a shot from the blue team’s number ten.'],
      ['saha-vs/save', 'A close-up of the goalkeeper reaching for the ball.'],
      ['saha-vs/chase', 'A player in red leads a defender down the wing.'],
    ],
  },
  {
    id: 'darkest-woods',
    title: 'Darkest Woods',
    description: 'Search the forest by flashlight, collect firewood and keep the cabin warm through the night.',
    shots: [
      ['darkest-woods/cabin', 'A red rope leads to the lantern-lit porch of Cabin 07 in a snowstorm.'],
      ['darkest-woods/trail', 'The player holds a stone axe among snow-covered pines.'],
      ['darkest-woods/inventory', 'An open inventory notebook shows the equipped stone axe, supplies, warmth and health.'],
      ['darkest-woods/stove', 'A stove glows beside a desk with a radio and lantern as snow blows past the window.'],
    ],
  },
  {
    id: 'ashline',
    title: 'ASHLINE',
    description: 'An Unreal Engine prototype exploring how players board a handcar and travel between two stations.',
    shots: [
      ['ashline/cart', 'A player stands beside the lever of a handcar on a curved track.'],
      ['ashline/track', 'An overhead view of the track connecting stations A and B.'],
      ['ashline/station', 'The prompt at station A offers a ride to B.'],
    ],
  },
];

export const experience = [
  {
    role: 'Game Development Expert & Reviewer', company: 'micro1 · Remote', date: 'Oct 2026 – Present',
    summary: 'I build games in Godot and Unreal Engine, write gameplay tasks and review AI-generated code. I playtest changes to catch regressions and check that the scoring criteria match the brief.',
  },
  {
    role: 'Game Development Expert', company: 'micro1 · Remote', date: 'May – Aug 2026',
    summary: 'I developed 2D and 3D games in Godot, libGDX and Solar2D for an AI training project.',
  },
  {
    role: 'Long-Term Engineering Intern', company: 'Cybersoft', date: 'Jul 2025 – Jan 2026',
    summary: 'I built O.R.H.U.N, a marine simulator with manual and autonomous steering. I modeled buoyancy and drag in Godot and connected the vessel to ROS 2 over WebSockets.',
  },
  {
    role: 'Networking Intern', company: '3C1B', date: 'Jul – Sep 2023 · Aug – Sep 2024',
    summary: 'I helped customers troubleshoot connections and returned the following summer to configure switches and routers.',
  },
];

export const education = {
  school: 'Atılım University', subject: 'BSc in Information Systems Engineering', date: '2022 – 2026',
};

export const certificates = [
  { name: 'ISO/IEC 27001:2022 Auditor/Lead Auditor Course', issuer: 'CTR Academy · 40 hours', date: 'Dec 2026' },
  { name: 'IELTS Academic · Band 7.0', issuer: 'IELTS Official', date: 'Mar 2026' },
  { name: 'CCNA: Enterprise Networking, Security, and Automation', issuer: 'Cisco', date: 'May 2023' },
  { name: 'CCNA: Switching, Routing, and Wireless Essentials', issuer: 'Cisco', date: 'Apr 2023' },
  { name: 'CCNA: Introduction to Networks', issuer: 'Cisco', date: 'Mar 2023' },
];
