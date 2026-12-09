// Photos are from Wikimedia Commons under the licences listed. CC BY / BY-SA
// require attribution, which the /photo-credits page provides.
export const photoCredits = [
  { use: "Budget package", file: "Lush green meadows of Gulmarg, J&K, India.jpg", author: "Debapriya Hore", license: "CC0" },
  { use: "Deluxe hotels", file: "Hotel by the Lidder river, Pahalgam 2012.jpg", author: "Suneeta3", license: "CC BY-SA 4.0" },
  { use: "Enquiry background", file: "House boats on Dal Lake, Srinagar 5.jpg", author: "Slyronit", license: "CC BY-SA 4.0" },
].map((c) => ({
  ...c,
  url: `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(c.file.replace(/ /g, "_"))}`,
}));
