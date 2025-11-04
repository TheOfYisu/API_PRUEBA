import path from "path";

const imgsFiles = [
  "unibarranquilla-logo.png",
  "academusoft-icon.png",
  "outlook-icon.png",
  "moodle-icon.png",
  "teams-icon.png",
  "escritorios-icon.png",
  "app-unibarranquilla-logo.png",
];

export const getBaseImgs = imgsFiles.map((img) => ({
  filename: img,
  path: path.join(__dirname, "../assets/images", img),
  cid: img.replace(".png", ""),
}));
