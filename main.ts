// Cerita Pendek Terbaik untuk Animasi AI — make.fun entry.
// Writes one original short story (Indonesian) to /output/entry.txt.
// Deterministic: no network, no clock, no randomness — the same bytes
// on every run. The story is a fixed literal below.

import { mkdirSync, writeFileSync } from "node:fs";

const STORY =
  "Kakek Marwan membangun perahu di atap rumahnya. Sudah sebelas tahun tidak hujan di kampung itu, dan tetangga menertawakannya setiap kali ia memaku papan baru. Cucunya, Nara, tujuh tahun, membawakannya paku setiap sore dan bertanya kapan perahu itu berlayar. \"Kalau hujan datang,\" jawab kakek. Malam itu, untuk pertama kalinya dalam sebelas tahun, langit pecah. Hujan turun seperti tirai. Air naik melewati jendela, melewati pintu, dan mengangkat perahu itu dari atapnya. Malam itu Nara tertidur di dalam perahu, menunggu hujan. Ia terbangun terapung di atas kampung yang tidur. Di tangannya, segenggam paku. Ia menatap kakeknya yang berdiri di atap, melambaikan tangan, dan baru saat itu Nara mengerti: perahu itu tidak pernah dibuat untuk kakek. Perahu itu dibuat untuknya.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", STORY, "utf8");
