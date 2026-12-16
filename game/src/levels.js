// levels.js — the five twin plates: titles, painters, and every planted
// difference with its panel-local position, catch radius and hint clue.
// Coordinates match the conditional strokes in scenes-a.js / scenes-b.js.

import { paintObservatory, paintOasis } from "./scenes-a.js";
import { paintStation, paintCanopy, paintLibrary } from "./scenes-b.js";

function diff(x, y, r, name, hint) {
  return { x, y, r, name, hint };
}

export const LEVELS = [
  {
    id: "observatory",
    title: "Plate I · Aurora Observatory",
    sub: "The night sky was reprinted. Check it twice.",
    seconds: 240,
    paint: paintObservatory,
    diffs: [
      diff(472, 72, 34, "The moon filled in", "Something in the sky changed its phase."),
      diff(258, 62, 26, "A sixth constellation star", "Count the joined-up stars."),
      diff(280, 100, 24, "The beacon turned red", "The dome is signalling differently."),
      diff(266, 167, 28, "The telescope lost its emblem", "Look along the brass tube."),
      diff(96, 258, 34, "The chart planet lost its ring", "Study the pinned star chart."),
      diff(452, 222, 30, "The gauge needle swung", "An instrument disagrees with itself."),
      diff(182, 332, 28, "The last book was re-bound", "One spine on the desk is another colour."),
      diff(465, 292, 28, "The owl is winking", "Someone on a perch is teasing you."),
    ],
  },
  {
    id: "oasis",
    title: "Plate II · Oasis Caravan",
    sub: "Dusk at the wells. The caravan packed in a hurry.",
    seconds: 225,
    paint: paintOasis,
    diffs: [
      diff(129, 182, 28, "A coconut went missing", "Count what hangs under the left palm."),
      diff(452, 212, 30, "The tent flag changed shape", "Look at the very top of the tent."),
      diff(291, 303, 38, "The camel's blanket was re-dyed", "The resting camel wears new colours."),
      diff(72, 281, 36, "The signpost was re-lettered", "Read the wooden sign."),
      diff(196, 380, 30, "A jar stripe changed colour", "Inspect the clay jars by the pool."),
      diff(474, 306, 30, "The lantern glows green", "One light burns the wrong colour."),
      diff(35, 310, 26, "The cactus flower vanished", "Something bloomed, then didn't."),
      diff(133, 357, 28, "The duck gained a scarf", "The pool's resident dressed up."),
      diff(400, 404, 28, "A rug diamond is missing", "Count the diamonds on the woven rug."),
    ],
  },
  {
    id: "station",
    title: "Plate III · The Last Train",
    sub: "Platform NORTH — or is it? The 7:04 is boarding.",
    seconds: 210,
    paint: paintStation,
    diffs: [
      diff(300, 100, 34, "The station clock runs fast", "What time does the tower keep?"),
      diff(456, 166, 40, "The platform sign flipped", "Read where this train is headed."),
      diff(466, 112, 32, "The steam formed a ring", "Watch the locomotive breathe."),
      diff(155, 224, 30, "A passenger lost his hat", "Look through the carriage windows."),
      diff(322, 240, 26, "The number plate changed", "Which engine is this, exactly?"),
      diff(83, 172, 32, "The poster emblem swapped", "The travel poster advertises differently."),
      diff(420, 320, 32, "The bench cat lifted its tail", "The station cat is signalling."),
      diff(134, 372, 34, "The suitcase strap changed", "Luggage was re-strapped."),
      diff(520, 260, 30, "The platform lamp turned green", "One lamp burns the wrong colour."),
    ],
  },
  {
    id: "canopy",
    title: "Plate IV · Canopy Laboratory",
    sub: "A treehouse lab, mid-experiment. Mind the parrot.",
    seconds: 195,
    paint: paintCanopy,
    diffs: [
      diff(132, 152, 34, "The parrot's wing recoloured", "The lab assistant changed plumage."),
      diff(228, 249, 30, "The flask liquid turned red", "An experiment changed colour."),
      diff(258, 335, 30, "The lab sign emblem swapped", "Read the sign by the door."),
      diff(457, 346, 30, "A bridge plank was painted", "Cross the rope bridge slowly."),
      diff(448, 150, 34, "The fireflies turned violet", "The hanging jar glows differently."),
      diff(392, 158, 28, "The vine flower turned white", "A bloom by the roof changed."),
      diff(496, 257, 38, "The butterfly lost its spots", "Wings, on the right-hand side."),
      diff(103, 330, 30, "The frog was crowned", "Royalty visits the lily leaf."),
      diff(516, 364, 30, "A mushroom spot vanished", "Count spots on the biggest cap."),
    ],
  },
  {
    id: "library",
    title: "Plate V · Winter Library",
    sub: "Fireside, snowfall, and one very smug cat.",
    seconds: 180,
    paint: paintLibrary,
    diffs: [
      diff(100, 176, 32, "The snowman swapped his scarf", "Look out of the window."),
      diff(364, 86, 28, "A garland bulb turned white", "Follow the string of lights."),
      diff(270, 252, 30, "The middle stocking changed", "Stockings hang by the fire."),
      diff(469, 148, 32, "A book is missing", "The top shelf has a gap."),
      diff(461, 46, 34, "The portrait gained a hat", "The sitter dressed for the twin."),
      diff(374, 300, 36, "The pendulum swung over", "The tall clock keeps other time."),
      diff(104, 334, 32, "The cushion star vanished", "The armchair lost its emblem."),
      diff(257, 329, 28, "The teacup changed colour", "Tea was served differently."),
      diff(317, 378, 30, "The cat gained a collar", "Someone by the rug is dressed up."),
    ],
  },
];

// 44 differences in all: 8 + 9 + 9 + 9 + 9, difficulty rising per plate.
export const TOTAL_DIFFS = LEVELS.reduce((sum, level) => sum + level.diffs.length, 0);

export function gradeFor(level, timeLeft, mistakes, hints) {
  const ratio = timeLeft / level.seconds;
  const penalty = mistakes * 0.04 + hints * 0.06;
  const score = ratio - penalty;
  if (score > 0.55) return "S";
  if (score > 0.38) return "A";
  if (score > 0.22) return "B";
  if (score > 0.08) return "C";
  return "D";
}
