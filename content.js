
window.SITE = {

  /* ---------- 1. BASICS ---------- */
  name: "Hugo N. Bencomo",
  tagline: "Fabricator, designer, craftsman, and creator",
  location: "Based in the Inland Empire and Southern California",
  email: "huglet13@gmail.com",
  footer: "created by Hugo N. Bencomo",

  /* ---------- 2. HOME SCREEN LOOK ---------- */
  logo: "images/MIR_Logo_Colored.png",              // your logo picture, e.g. "images/logo.png"  (leave "" to show initials)
  logoText: "",        // initials shown in the circle if there is no logo
  heroImage: "images/browndesk.jpeg",         // big background photo, e.g. "images/hero.jpg"
  heroVideo: "",         // OR a muted looping video, e.g. "images/hero.mp4"
  heroDim: 0.6,          // how dark the background is: 0 = none, 1 = black
  portrait: "images/main_portrat.jpg",          // your arch-shaped photo, e.g. "images/portrait.jpg"  (use .jpg, not .HEIC)

  /* ---------- 3. PAGE BACKGROUND PHOTOS ----------
     Add a photo behind ANY page. Leave "" for the plain color.
     (The big home-screen photo is "heroImage" above. "home" below is the
     blue Featured Work strip under it.)
     backgroundDim: how much color covers the photo so text stays readable.
     0 = photo only, 1 = no photo. Around 0.6 to 0.8 works well. */
  backgroundDim: 0.65,
  backgrounds: {
    "home": "images/grid.jpeg",
    "design": "images/gloves.jpeg",
    "3d": "images/grid.jpeg",
    "film-theatre": "images/glue.jpeg",
    "costume": "images/paper.jpeg",
    "prop": "images/hand.jpeg",
    "archive": "images/cloth.jpeg",
    "about": "images/leather.jpeg",
    "contact": "images/holedesk.jpeg"
  },

  /* ---------- 4. FONTS (any name from fonts.google.com) ---------- */
  fonts: {
    display: { name: "Fraunces", weights: "300;400;700" },   // big headings
    body:    { name: "Archivo",  weights: "400;600;700" }    // menu and text
  },

  /* ---------- 5. SOCIAL LINKS (bottom-left of the home screen) ---------- */
  socials: [
    { label: "Instagram", handle: "@mak3_it_real", url: "https://instagram.com/mak3_it_real" },
    { label: "TikTok", handle: "@mak3_it_real", url: "https://tiktok.com/@mak3_it_real" }
  ],

  /* ---------- 6. THE MENU ----------
     page: "home", "about", "contact", "archive", or the id of any page in section 10.
     children: makes a dropdown. List page ids, or { label: "Name", url: "https://..." }
     for a link to another website. The words shown come from each page's "menu" label. */
  menu: [
    { label: "Home",     page: "home" },
    { label: "Work",     children: [ "design", "3d", "film-theatre", "costume", "props"] },
    { label: "Archive",  page: "archive" },
    { label: "About Me", page: "about" },
    { label: "Contact",  page: "contact" }
  ],

  /* ---------- 7. FEATURED WORK (blue strip on the home page) ---------- */
  featuredTitle: "Featured Work",
  featured: [
    { images: ["images/bloodlust.JPEG", "images/bloodlust heart.JPG", "images/bloodlust prop weapon.JPG", "images/bloodlust face.JPG", "images/bloodlust 2nd leg images.jpeg"], title: "Blood Lust",     caption: "Short Film, 2023", link: "film-theatre" },
    { images: ["images/saturnfirst.jpeg", "images/saturnsissors.jpeg", "images/saturn head.jpeg"], title: "Saturn Devours", caption: "Short Film, 2025", link: "film-theatre" }
  ],

  /* ---------- 8. ABOUT ---------- */
  about: {
    photo: "images/second portrait.JPG",
    paragraphs: [
      "I’m a fabricator, designer, craftsman, and creator based in the Inland Empire and Southern California. My work spans fabrication, 3D modeling, and design, and includes prop, costume, and set fabrication for film and TV.",
      "I’ve always had a passion for creating things with my own two hands since I was young. I’ve pursued this passion for as long as I can remember, bringing concepts and designs from paper to life and making it real. I’ve honed my fabrication skills from 3D modeling and character design to costume and prop fabrication. With experience in residential construction in Southern California and in the Indie filmmaking scene, I’ve worked in areas that have combined to bolster my fabrication and creation abilities. Even going as far as to create my own workshop to bring my ideas to life. I’m always looking for new challenges and opportunities to create and build."
    ],
    experience: [ "Merchandise Designer / Research and Development, My Kpop Kingdom, 5 years.", "General Contractor / Construction Laborer, JRB Construction, 8 years." ]
  },

  /* ---------- 9. CONTACT PAGE ---------- */
  contactHeading: "Make It Real",
  contactIntro: "Have a build, a prop, or a project in mind? Send a message my way and get in touch with me.",
  contactServices: ["Prop fabrication", "Costume fabrication", "Set fabrication", "3D modeling", "Design"],   // small tags
  contactTopics: ["Prop fabrication", "Costume fabrication", "Set fabrication", "3D modeling", "Design", "Something else"],   // drop-down in the form
  contactNote: "I usually reply within a day or two, send me an email and I'll get back to you as soon as possible.",       // optional line, e.g. "I usually reply within a couple of days."
  contactFormUrl: "",    // optional: a Formspree link so messages arrive by email without opening an email app (see README)

  /* ---------- 10. WORK PAGES ----------
     Each block is one page. "id" = lowercase letters, numbers, dashes only.
     "menu" is the word shown in the Work dropdown.
     Photos show 2 across and 3 down (6 per screen). Add more than 6 and
     arrows appear to flip to the next screen of 6.
     "role" is optional: your job on that project. */
  pages: [
    { id: "fabrication", title: "Fabrication", menu: "Fabrication", intro: "Browse my builds and work below.",
      items: [
        { image: "", title: "Project title", caption: "Project, year" },
        { image: "", title: "Project title", caption: "Project, year" },
        { image: "", title: "Project title", caption: "Project, year" },
        { image: "", title: "Project title", caption: "Project, year" },
        { image: "", title: "Project title", caption: "Project, year" },
        { image: "", title: "Project title", caption: "Project, year" }
      ],
      notes: [
        { heading: "Materials and methods", text: "I most often use a variety of tools within my own workshop from stand alone FDM and resin printers. To bandsaws, tablesaws, belt sanders, grinders, and other hand tools for metal and wood working. I handle a wide variety of materials since I make a wide variety of items and thus I handle a wide variety of tools to get the job done. My workshop is filled with the necessary equipment to bring ideas to life." },
        { heading: "Process", text: "My process typically involves several stages, from initial concept to final production. Initially, I create sketches and compile research and once I have a set concept I start creating 3D models and/or scale models to visualize the design and build the design. Identifying materials to fit a set budget and consider any certain design contraints and finally getting to building the final piece." }
      ] },
    { id: "design", title: "General design work", menu: "Design", intro: "Digital artowrk and design blueprints and concepts",
      items: [
        { images: ["images/scalemodel.jpg", "images/scalemodel2.jpg", "images/floorplan.jpg"], title: "Scale model and hand drafted floor plan concept", caption: "2023" },
        { image: "images/aftershowconcept.mp4", title: "After Show Concept", caption: "Shogun TV after show concept render video, 2024" },
        { image: "images/doorelevation.png", title: "Vectorwork Elevation", caption: "Door plan and measurements, 2024" },  
        { images: ["images/fusionblueprint1.png", "images/fusion blueprint2.png"], title: "Fusion 360 Blueprint", caption: "2025" },
        { image: "images/comicbookme.jpg", title: "Man of Action", caption: "Self Comic Book Cover, 2023" },
        { image: "images/Donut.jpg", title: "Golden Alure", caption: "Graphic design work, 2022" },
        { image: "images/cartoonearth.jpg", title: "Earthy", caption: "Enviormental activism poster, 2024" },
      ] },
    { id: "3d", title: "3D Modeling", menu: "3D Modeling", intro: "Character design, solid surface modeling, 3D Prints, props and animations, models and renders.",
      items: [
        { images: ["images/felixdance.mp4", "images/felixBTS.png"], title: "Character Animation and Model test", caption: "Blender, 2025" },
        { images: ["images/BlenderSharkScene.mp4", "images/blenderoceanbehindthescenes.png", "images/sharkbehindthescene.png"], title: "Shark Ocean Scene", caption: "Blender, 2026" },
        { images: ["images/blenderclickers.png", "images/tinkerkad3.png", "images/tinkerkad1.png", "images/tinekrkad.png", "images/lshbangchan.jpeg"], title: "My Kpop Kingdom Product Designs", caption: "Blender and Tinkercad, 2022-2026" },
        { images: ["images/Candy cane fusion.png", "images/blendcane2.jpeg"], title: "Twisted Tale giant candy cane model", caption: "Blender, 2025" },
        { images: ["images/blenderheadwork.png", "images/pizzahead2.jpeg"], title: "Blender head sculpts and models", caption: "Blender, 2025" },
        { images: ["images/saturndevoursskull.png", ""], title: "Saturn Devours Skull Model", caption: "Blender, 2025" }
      ] },
    { id: "film-theatre", title: "Film & Theatre", menu: "Film & Theatre", intro: "Prop, costume, and set fabrication for film, theatre, and television.",
      items: [
        { images: ["images/bloodlust.JPEG", "images/bloodlust prop weapon.JPG", "images/bloodlust face.JPG", "images/bloodlust heart.JPG", "images/bloodlust 2nd leg images.jpeg"], title: "Blood Lust",     caption: "Short Film, 2023", role: "Prop Master, Head SFX, and Set Decorator" },
        { images: ["images/saturnfirst.jpeg", "images/saturnsissors.jpeg", "images/saturn head.jpeg", "images/saturn concept art.jpeg", "images/saturnbuildvideo.mp4"], title: "Saturn Devours", caption: "Short Film, 2025", role: "SFX lead, Prop Master,and Costume Fabricator" },
        { images: ["images/twisted tale.png", "images/twisted tale car shot.png", "images/candycanepaper1.JPG", "images/candycanepaper2.JPG", "images/Candy cane fusion.png"], title: "A Wonderfully Twisted Tale of Christmas",  caption: "Indie Horror Short Film, 2025", role: "Prop Master & Fabricator" },
        { images: ["images/nathancoldembrace.png", "images/coffin.jpg", "images/coffin1.jpg", "images/coffin2.jpg", "images/coffin3.jpg"], title: "Colde Embrace", caption: "Short Film, 2025", role: "Prop Fabricator" },
      ] },
    { id: "costume", title: "Costume Work", menu: "Costuming", intro: "Costume designs and costumes built for the screen and stage.",
      items: [
        { image: "images/saturn concept art.jpeg", title: "Satan concept art", caption: "Saturn Devours, 2025" },
        { images: ["images/intimateapperal1.jpeg", "images/intimateapperal2.jpeg", "images/intimateapperal3.jpeg"], title: "Intimate Apparel Concept art", caption: "Intimate Apparel, 2023" },
        { image: "images/lotebravo.jpeg", title: "La Santa Muerte Concept Art", caption: "Lote Bravo, 2024" },
      ] },
    { id: "prop", title: "Prop Work", menu: "Props", intro: "Props built to be seen up close by the camera and audience. Both practical and display pieces.",
      items: [
        { images: ["images/Halorepaint.mp4","images/halopic.jpg","images/halopicfront.jpg"], title: "Halo Master Chief repaint", caption: "Prop, 2025" },
        { images: ["images/bloodlustgun.jpg"], title: "Hawthorne prop gun", caption: "Blood Lust Short Film, 2023" },
        { images: ["images/savethebird.jpeg"], title: "Crow cage", caption: "Save the Bird, 2024" }, 
      ] } 
  ],

  /* ---------- 11. ARCHIVE PAGE (a big wall of photos) ----------
     Dump as many photos as you like here.
     Fastest way: just list the file paths in "quotes".
     To add hover text, use { image: "images/archive/a1.jpg", caption: "Your text" }.
     The caption appears over the bottom of the photo when the mouse is on it. */
  archive: {
    title: "Archive",
    intro: "A collection of builds, tests, and behind-the-scenes shots from my workshop and other past projects.",
    photos: [
      { image: "images/thomas_helmet_stand_alone.jpg", caption: "A Recreation of Thomas Bangalter's helmet from the music group Daft Punk. Made by hand from fiberglass resin and cloth and ready for a silicone mold." },
      { image: "images/thomas_helmet_ears_casting.jpg", caption: "A close-up of the Daft Punk helmet's ear pieces and the cast in silicone." },
      { image: "images/thomas_helmet_mother_mold.jpg", caption: "The main mother mold used for creating the helmet inside the hard smooth-on shell." },
      { image: "images/thomas_helmet_helmet_casting.jpg", caption: "A finished slush cast of the helmet from the mold." },
      { image: "images/levithan_axe_build.jpg", caption: "A wood and faux metal recreation of the leviathan axe from God Of War." },
      { image: "images/skull guitar video.mov", caption: "An art piece created based off the play Cambodian Rock Band by Lauren Yee" },
      { image: "images/arduinotest.jpg", caption: "Learning and experimenting with Arduino electronics." },
      { image: "images/wallet.jpg", caption: "Learning leatherworking techniques, with a simple wallet." },
      { image: "images/thomas helmet elding.mp4", caption: "Plastic welding process for the Daft Punk helmet." }
    ]
  }
};
