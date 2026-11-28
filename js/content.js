/* ------------------------------------------------------------------
   EVERYTHING PUBLIC ON THE SITE IS EDITED HERE.
   Change the text between the quotes, save, push. That's it.

   (The private part: journey, wedding photos, highlights. That lives
   in private/content.json and is locked with tools/lock.mjs.)
------------------------------------------------------------------- */
window.SITE = {
  names: ["Nidhil", "Meenu"],

  // Small line above the names, and the line below them
  preTitle: "A love story, still running",
  tagline: "Two people, one long road, and a great many photographs.",

  // Your wedding date, YYYY-MM-DD. Drives the "Married for" counter.
  // Set to "" to hide the counter.
  weddingDate: "2021-11-29",

  // Shown under the date as you scroll past the opening, and in the moving band
  place: "Kayamkulam, Kerala",

  // Full-width photo behind the names (landscape, about 2400px wide)
  hero: "assets/photos/hero-2026.jpg",
  // Which part of the hero photo to keep in view on narrow screens (0 = left edge, 1 = right edge)
  heroFocus: 0.655,

  // The two of you
  people: [
    {
      name: "Nidhil",
      line: "Turning everyday moments into gold. Travel, life, stories.",
      photo: "assets/photos/nidhil.jpg",
      instagram: { handle: "@thenimoverse", url: "https://www.instagram.com/thenimoverse/" },
      // Favourite posts: a picture and the link to the post
      posts: [
        { img: "assets/photos/n-post-1.jpg", url: "https://www.instagram.com/p/CTQExaiB1CK/" },
        { img: "assets/photos/n-post-2.jpg", url: "https://www.instagram.com/p/Bmp8AO3gPrh/" },
        { img: "assets/photos/n-post-3.jpg", url: "https://www.instagram.com/p/CTPBhQtlCod/" }
      ]
    },
    {
      name: "Meenu",
      line: "Saree, travel, vibes.",
      photo: "assets/photos/meenu.jpg",
      instagram: { handle: "@its.simplymeenu", url: "https://www.instagram.com/its.simplymeenu/" },
      posts: [
        { img: "assets/photos/m-post-1.jpg", url: "https://www.instagram.com/p/DfkGMgIGnBW/" },
        { img: "assets/photos/m-post-2.jpg", url: "https://www.instagram.com/p/DapBL_qmi9n/" },
        { img: "assets/photos/m-post-3.jpg", url: "https://www.instagram.com/p/DTu3dMfk_Q0/" }
      ]
    }
  ],

  // The moving film strip. These photos are PUBLIC. Add as many as you like.
  stillsLede: "Frames from our save-the-date shoot. The rest is behind the ticket further down.",
  stills: [
    "assets/photos/frame-01.jpg",
    "assets/photos/frame-02.jpg",
    "assets/photos/frame-03.jpg",
    "assets/photos/frame-04.jpg",
    "assets/photos/frame-05.jpg",
    "assets/photos/frame-06.jpg",
    "assets/photos/frame-07.jpg",
    "assets/photos/frame-08.jpg",
    "assets/photos/frame-09.jpg",
    "assets/photos/frame-10.jpg",
    "assets/photos/frame-11.jpg",
    "assets/photos/frame-12.jpg"
  ],

  // Your films. These are PUBLIC and play inside the page.
  films: [
    { title: "Wedding highlight film", note: "Foxeye Media, 8 min", url: "https://www.youtube.com/watch?v=apO282gVuZA&t=350s", thumb: "assets/photos/film-1.jpg" },
    { title: "Kerala wedding highlights", note: "Frames For You, 5 min", url: "https://www.youtube.com/watch?v=vYdg1T7YSGY", thumb: "assets/photos/film-2.jpg" }
  ],

  // End credits
  fin: "To be continued",
  credits: [
    ["Starring", "Nidhil & Meenu"],
    ["Married at", "Mikas Convention Centre, Kayamkulam, Kerala"],
    ["Wedding films by", "Foxeye Media & Frames For You"]
  ],
  footNote: "Made with love by the two of us."
};
