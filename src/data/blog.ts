export interface BlogPost { slug: string; category: string; title: string; summary: string; readTime: string; image: string; author: { name: string; role: string; image: string }; related: string[]; body: string }

export const blogPosts: BlogPost[] = [
  {
    "slug": "camera-movement-basics",
    "related": [
      "building-brand-identity",
      "behind-the-scenes"
    ],
    "category": "Cinematography",
    "title": "The Art of Cinematic Wedding Storytelling",
    "summary": "Discover how intentional composition, warm natural lighting, and multi-camera Sony FX rigs turn sacred ceremonies into theatrical films.",
    "readTime": "6 min read",
    "image": "/assets/1Y9A5246.jpg",
    "author": {
      "name": "SR Pictures Crew",
      "role": "Lead Cinematographer",
      "image": "/assets/SRP_1582.jpg"
    },
    "body": "<h2>The Magic of Unscripted Emotion</h2><p>‍</p><p>True wedding cinema isn't about staged poses—it's about anticipating genuine emotion. When a bride exchanges a secret glance with her partner or parents wipe a silent tear during Kanyadaana, our cinematographers capture the moment unobtrusively.</p><p>‍</p><ul><li>Unobtrusive multi-angle camera placements</li><li>Low-light prime lenses for ambient mandap illumination</li><li>Direct high-fidelity audio capture of Vedic mantras</li></ul><p>‍</p><h3>Mastering Movement</h3><p>‍</p><p>Subtle, deliberate camera moves—whether on motorized gimbals or lightweight sliders—add emotional weight without drawing attention away from the sacred rituals.</p>"
  },
  {
    "slug": "building-brand-identity",
    "related": [
      "camera-movement-basics",
      "behind-the-scenes"
    ],
    "category": "Pre-Wedding",
    "title": "Top Pre-Wedding Shoot Locations Around Bengaluru",
    "summary": "From the mist-clad heights of Nandi Hills to vintage heritage corridors, explore the best scenic backdrops in Karnataka.",
    "readTime": "5 min read",
    "image": "/assets/RSD_8118.jpg",
    "author": {
      "name": "Creative Director",
      "role": "Lead Stylist & Director",
      "image": "/assets/SRP_1769.jpg"
    },
    "body": "<h2>Scenic Backdrops Near Bangalore</h2><p>‍</p><p>Bengaluru offers an extraordinary blend of historic stone structures, lush botanical landscapes, and expansive lake shores ideal for couple portraiture.</p><p>‍</p><ul><li>Nandi Hills for sunrise golden hour frames</li><li>Heritage palace corridors for royal ethnic styling</li><li>Lakeside eucalyptus groves for contemporary western ensembles</li></ul><p>‍</p><h3>Concept &amp; Outfit Coordination</h3><p>‍</p><p>We guide each couple through selecting complementary palettes and textures that harmonize effortlessly with natural surroundings.</p>"
  },
  {
    "slug": "behind-the-scenes",
    "related": [
      "camera-movement-basics",
      "building-brand-identity"
    ],
    "category": "Traditions",
    "title": "Documenting South Indian Traditions: Sacred Muhurtham",
    "summary": "Understanding the deep cultural significance of Oonjal, Kanyadaana, and Mangalyadharana to capture every sacred second.",
    "readTime": "8 min read",
    "image": "/assets/RSD_5879.jpg",
    "author": {
      "name": "Traditional Specialist",
      "role": "Culture & Ritual Specialist",
      "image": "/assets/RSD_5879.jpg"
    },
    "body": "<h2>Sacred Timing &amp; Precision</h2><p>‍</p><p>Traditional Hindu and South Indian weddings have pivotal moments governed by auspicious muhurthams. Missing a 30-second window is never an option.</p><p>‍</p><ul><li>Dedicated ritual photographer positioned at the sacred fire</li><li>Candid photographer focused exclusively on family reactions</li><li>Ultra high-speed continuous shooting for akshata showers</li></ul>"
  },
  {
    "slug": "visual-storytelling-principles",
    "related": [
      "camera-movement-basics",
      "building-brand-identity"
    ],
    "category": "Celebrations",
    "title": "Capturing Vibrant Colors: Haldi, Mehendi & Sangeet",
    "summary": "How slow-motion 120fps captures and vibrant color science bring cheerful family celebrations alive.",
    "readTime": "7 min read",
    "image": "/assets/RSD_5132-rotated.jpg",
    "author": {
      "name": "Event Cinematographer",
      "role": "Visual Director",
      "image": "/assets/SRP_1277.jpg"
    },
    "body": "<h2>The Energy of Haldi Ceremonies</h2><p>‍</p><p>Bursting marigolds, turmeric splashes, and exuberant dancing call for high frame-rate cinematography. Filming at 120 frames per second allows us to stretch brief moments of pure joy into breathtaking, cinematic slow motion.</p>"
  },
  {
    "slug": "video-production-workflow",
    "related": [
      "camera-movement-basics",
      "building-brand-identity"
    ],
    "category": "Aerial Cinema",
    "title": "Why 4K Drone Aerials are Essential for Modern Weddings",
    "summary": "Elevating wedding films with grand overhead sweeps of magnificent mandaps, processions, and venue architecture.",
    "readTime": "6 min read",
    "image": "/assets/drone-wedding-aerials.webp",
    "author": {
      "name": "Drone Pilot",
      "role": "Licensed Drone Pilot",
      "image": "/assets/RSD_6016.jpg"
    },
    "body": "<h2>A Royal Bird's Eye Perspective</h2><p>‍</p><p>From dramatic venue fly-overs as guests arrive to tracking grand Baraat and wedding processions from the sky, 4K aerial shots set the epic scale of your wedding film.</p>"
  },
  {
    "slug": "cinematic-lighting-techniques",
    "related": [
      "camera-movement-basics",
      "building-brand-identity"
    ],
    "category": "Heirloom Prints",
    "title": "From Digital Files to Heirlooms: Lay-Flat Photobooks",
    "summary": "Why tactile, handcrafted flush-mount albums remain the ultimate heirloom for generations to come.",
    "readTime": "5 min read",
    "image": "/assets/RSD_2730.jpg",
    "author": {
      "name": "Album Master",
      "role": "Print & Color Master",
      "image": "/assets/SRP_1520.jpg"
    },
    "body": "<h2>Archival Luster &amp; Seamless Spreads</h2><p>‍</p><p>Digital files are vulnerable to lost hard drives and evolving formats. Our handcrafted 12x36 flush-mount photobooks are printed on museum-grade archival paper designed to last for over a century.</p>"
  },
  {
    "slug": "car-delivery-photoshoot-bangalore-guide",
    "related": [
      "building-brand-identity",
      "best-wedding-photography-bangalore-guide"
    ],
    "category": "Automotive Cinema",
    "title": "Car Delivery Photoshoot in Bangalore: Complete Guide to Showroom Handover & 4K Reels",
    "summary": "From silk cloth unveilings and keys handover to rolling 4K reels on Bengaluru highways, discover how The SR Pictures captures your milestone car delivery.",
    "readTime": "6 min read",
    "image": "/assets/car_delivery/car-delivery-02.jpg",
    "author": {
      "name": "SR Pictures Auto Crew",
      "role": "Lead Automotive Cinematographer",
      "image": "/assets/SRP_1582.jpg"
    },
    "body": "<h2>The Ultimate Milestone: Showroom Car Delivery in Bengaluru</h2><p>‍</p><p>Taking delivery of a new car is one of life's proudest celebrations. Whether it is a luxury BMW, Mercedes-Benz, Audi, or an adventurous Mahindra Thar, Tata, or Hyundai, the moment the keys are placed in your hands is unforgettable.</p><p>‍</p><h3>What is Included in a Professional Car Delivery Shoot?</h3><p>‍</p><ul><li><strong>The Dramatic Unveiling:</strong> Cinematic slow-motion capture of the satin cloth reveal under showroom spotlights.</li><li><strong>Key Handover Ceremony:</strong> Authentic expressions of pride, joy, and family celebrations as the dealership keys change hands.</li><li><strong>Interior &amp; Exterior Details:</strong> 4K macro shots of the steering wheel, badge, leather stitching, ambient lighting, and alloy wheels.</li><li><strong>Rolling Highway Tracking:</strong> Smooth dynamic exterior driving shots on NICE Road, Airport Expressway, or Hosur Road.</li><li><strong>Viral 9:16 Instagram Reels:</strong> Expertly color-graded vertical video synchronized with trending background audio, ready to share within 24–48 hours.</li></ul><p>‍</p><h3>Authorized Dealerships Covered in Bangalore</h3><p>‍</p><p>The SR Pictures crew coordinates directly with sales managers and dealership teams across Bengaluru, including showrooms on Lavelle Road, Hosur Road, Mysore Road, Bellary Road, Whitefield, and Electronic City. Packages start from ₹8,000 for a delivery reel up to ₹24,999 for complete cine delivery with drone coverage.</p>"
  },
  {
    "slug": "best-wedding-photography-bangalore-guide",
    "related": [
      "camera-movement-basics",
      "behind-the-scenes"
    ],
    "category": "Wedding Cinema",
    "title": "Best Wedding Photography in Bangalore: Complete Guide, Venues & Cost Breakdown",
    "summary": "Everything you need to know about choosing luxury wedding cinematography in Bengaluru — candid vs traditional, drone coverage, muhurtham moments, and iconic venues.",
    "readTime": "8 min read",
    "image": "/assets/1Y9A5246.jpg",
    "author": {
      "name": "Creative Director",
      "role": "Wedding Cinematography Director",
      "image": "/assets/SRP_1769.jpg"
    },
    "body": "<h2>Choosing the Best Wedding Cinematography Studio in Bangalore</h2><p>‍</p><p>Bengaluru is a vibrant melting pot of wedding traditions, from sacred South Indian Brahmin and Kannada muhurthams to opulent destination-style celebrations at Palace Grounds. Choosing the right wedding team ensures that the laughter, sacred mantras, and tears of joy are preserved in cinema-grade 4K fidelity.</p><p>‍</p><h3>Key Factors in Top Wedding Photography</h3><p>‍</p><ul><li><strong>Multi-Camera 4K Sony FX Rigs:</strong> Dedicated cinema cameras capturing warm, true-to-life Indian skin tones and low-light mandap grandeur.</li><li><strong>Dedicated Candid &amp; Traditional Teams:</strong> While traditional cameras document every guest and ritual without fail, candid artists roam freely capturing raw, unposed emotions.</li><li><strong>Audio Fidelity:</strong> Lapel mics on the groom and priest record crisp Vedic mantras and wedding vows without crowd echo.</li><li><strong>Same-Day / Fast Teaser Delivery:</strong> Beautiful 60-second wedding teaser reels delivered for Instagram while the celebration excitement is at its peak.</li></ul><p>‍</p><h3>Iconic Bangalore Wedding Venues We Love Filming At</h3><p>‍</p><p>Our crews have extensive experience filming across Bangalore's premier wedding destinations: Palace Grounds, The Tamarind Tree, Taj West End, The Leela Palace, TempleTree Leisure, and ITC Gardenia. Contact The SR Pictures early to check wedding date availability!</p>"
  }
];