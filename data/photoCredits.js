// Photos are from Wikimedia Commons under the licences listed. CC BY / BY-SA
// require attribution, which the /photo-credits page provides.
export const photoCredits = [
  { use: "Family package", file: "Lidder river at Betaab Valley.jpg", author: "Nandanupadhyay", license: "CC BY-SA 3.0" },
  { use: "Honeymoon package", file: "Dal Lake's sunset tour on a shikara - Srinagar (9966936105).jpg", author: "Fulvio Spada", license: "CC BY-SA 2.0" },
  { use: "Luxury package", file: "Krishansar Lake, Sonmarg, Kashmir valley, India 01.jpg", author: "Rohit Sharma", license: "CC BY-SA 4.0" },
  { use: "Budget package", file: "Lush green meadows of Gulmarg, J&K, India.jpg", author: "Debapriya Hore", license: "CC0" },
  { use: "5 Nights 6 Days package", file: "Dal lake by Ahanger HOBO.jpg", author: "Abid Sidiq Ahanger", license: "CC BY 4.0" },
  { use: "6 Nights 7 Days package", file: "Doude pather meadows upper.jpg", author: "MDG27Q", license: "CC BY-SA 4.0" },
  { use: "Deluxe hotels", file: "Cafe and resort in kokernag botanical garden, Kashmir.jpg", author: "KahkashaaN", license: "CC BY-SA 4.0" },
  { use: "Premium hotels", file: "Hotel by the Lidder river, Pahalgam 2012.jpg", author: "Suneeta3", license: "CC BY-SA 4.0" },
  { use: "Luxury resorts", file: "Aru Valley Pehalgam Jammu and Kashmir.jpg", author: "TheAutumnal", license: "CC BY-SA 4.0" },
  { use: "Houseboats", file: "Houseboat at Dal Lake, Srinagar.jpg", author: "Nilesh Keshri", license: "CC BY-SA 4.0" },
  { use: "Enquiry background", file: "House boats on Dal Lake, Srinagar 5.jpg", author: "Slyronit", license: "CC BY-SA 4.0" },
].map((c) => ({
  ...c,
  url: `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(c.file.replace(/ /g, "_"))}`,
}));
