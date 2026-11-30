export type BlogSection = { heading: string; paragraphs: string[]; image: string | null; alt: string };
export type BlogPost = { slug: string; date: string; title: string; author: string; cover: string; sections: BlogSection[] };
export const posts: BlogPost[] = [
 {
  "slug": "on-taxi-driver",
  "date": "NOV 17, 2026",
  "title": "On Taxi Driver",
  "author": "BY PREM DUSARA",
  "cover": "https://premdusara-website.vercel.app/_astro/La%20Morte%20Immortelle%20-%202.D056Zek4_Z1XEEEf.webp",
  "sections": [
   {
    "heading": "The Windshield as a Frame",
    "paragraphs": [
     "Few films turn a city into an interior monologue the way Taxi Driver does. Every frame through the windshield feels less like observation and more like insomnia made visible—taillights bleeding across rain-slicked glass while the streets drift past in hypnotic slow motion.",
     "What endures is the restraint in how the camera lingers. Steam rising from grates, neon pooling on wet asphalt, and a score that swings between tenderness and dread without ever announcing itself.",
     "When you watch closely, the city stops being a backdrop and becomes a mirror—every reflection slightly warped, every night stretched past its natural hour."
    ],
    "image": "https://premdusara-website.vercel.app/_astro/After%20Hours.Cy4sKubZ_Z2fE1ps.webp",
    "alt": "Nocturnal still frame study"
   },
   {
    "heading": "Pacing as Subjectivity",
    "paragraphs": [
     "Instead of cutting away when a moment turns uncomfortable, Scorsese holds the lens still and lets the silence accumulate. That single decision changes how an audience inhabits a character's headspace.",
     "For filmmakers working today, it remains one of the clearest lessons in visual storytelling: atmosphere is rarely built by adding more—it is built by knowing when not to cut."
    ],
    "image": "https://premdusara-website.vercel.app/_astro/La%20Morte%20Immortelle.Cx1J3XlS_Mchpf.webp",
    "alt": "Atmospheric portrait frame"
   }
  ]
 },
 {
  "slug": "the-internet-as-a-heist",
  "date": "OCT 29, 2026",
  "title": "The Internet as a Heist",
  "author": "BY PREM DUSARA",
  "cover": "https://premdusara-website.vercel.app/_astro/Eddie.BcF6hvm-_Z2itPcF.webp",
  "sections": [
   {
    "heading": "Attention as the Vault",
    "paragraphs": [
     "Modern feeds are engineered like heist films in reverse: constant cuts, zero breathing room, and an urgency designed to keep you from noticing what was taken. Every scroll resets the clock before a single image has time to settle.",
     "Making slow, deliberate images today feels quietly subversive. When a frame refuses to rush, the viewer remembers how to look again—not scanning for the next hit, but actually sitting inside a photograph or a scene.",
     "The work that stays with us rarely shouts for the first two seconds; it earns the tenth minute."
    ],
    "image": "https://premdusara-website.vercel.app/_astro/Eddie.C1v6E492_2lW3NP.webp",
    "alt": "Editorial still study"
   }
  ]
 },
 {
  "slug": "frames-from-terrence-malick",
  "date": "OCT 18, 2026",
  "title": "Frames from Terrence Malick",
  "author": "BY PREM DUSARA",
  "cover": "https://premdusara-website.vercel.app/_astro/Tarang.D13k5Vbx_2tYzJ3.webp",
  "sections": [
   {
    "heading": "Listening to Natural Light",
    "paragraphs": [
     "Malick's cinema trusts the periphery—wind moving through tall grass, hands brushing across a wall, a glance caught just before a cut. The camera never feels bolted down; it breathes alongside the people in the frame.",
     "Working with natural light forces a different kind of discipline on set. You stop trying to dominate every shadow and start listening to the hour of the day, shaping the schedule around twenty minutes of dusk.",
     "Those fleeting windows carry a truth no rig can fully imitate."
    ],
    "image": "https://premdusara-website.vercel.app/_astro/Tarang.CmB7xs1r_Zy1rJO.webp",
    "alt": "Natural light frame study"
   },
   {
    "heading": "Wide Lenses, Close Presence",
    "paragraphs": [
     "Shooting wide and close puts the audience physically inside the room rather than watching from across a proscenium. You feel the air between the subject and the lens."
    ],
    "image": "https://premdusara-website.vercel.app/_astro/Himachal.Dm5LprJ0_ZRgAt0.webp",
    "alt": "Landscape still from Himachal"
   }
  ]
 },
 {
  "slug": "shooting-on-super-16",
  "date": "NOV 09, 2026",
  "title": "Shooting on Super 16",
  "author": "BY PREM DUSARA",
  "cover": "https://premdusara-website.vercel.app/_astro/Aakar.Bh945G4k_f5G89.webp",
  "sections": [
   {
    "heading": "The Weight of a Finite Roll",
    "paragraphs": [
     "Every roll of Super 16 carries a quiet weight. When footage has a physical cost and a finite runtime, everyone on set sharpens their focus before the camera ever rolls—rehearsals become more honest, blocking becomes more intentional.",
     "Beyond the organic grain and soft highlight roll-off, what film truly gives a project is commitment. You decide what the frame is before pressing record instead of deferring every choice to post."
    ],
    "image": "https://premdusara-website.vercel.app/_astro/Aakar.CYIhHIw8_qvNNX.webp",
    "alt": "Super 16 textured frame"
   },
   {
    "heading": "Texture and Imperfection",
    "paragraphs": [
     "Digital clarity can sometimes flatten memory. Super 16 leaves room for the eye to complete the image—subtle halation around practicals, breathing shadows, and skin tones that feel lived-in rather than clinical."
    ],
    "image": "https://premdusara-website.vercel.app/_astro/Major%20Chord.F-PaoQsd_Z1FIs7Y.webp",
    "alt": "Still frame from Major Chord"
   }
  ]
 }
];
