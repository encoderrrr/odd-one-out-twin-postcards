// Odd One Out — The Twin Postcards: scene catalogue and tuning.
// Every scene is painted twice from the same code; the twin differs at
// exactly the seven spots listed here, and nowhere else.
export const PANEL = { w: 560, h: 500 };
export const RULES = {
  secondsPerScene: 150,
  hintsPerScene: 3,
  basePoints: 150,
  streakStep: 50,
  wrongPoints: 100,
  wrongSeconds: 5,
  hintCost: 75,
  timeBonusPerSecond: 4,
};

export const SCENES = [
  {
    id: 'alpine',
    title: 'The Cable-Car Station',
    place: 'Postcard No. 1 · High Alps',
    blurb: 'A red gondola, a pine ridge and one very patient stationmaster.',
    diffs: [
      { x: 318, y: 168, r: 34, label: 'the gondola turned teal' },
      { x: 96, y: 96, r: 30, label: 'a second cable car appeared' },
      { x: 452, y: 318, r: 30, label: 'the chalet window went dark' },
      { x: 176, y: 392, r: 30, label: 'the signpost now points to the lake' },
      { x: 74, y: 300, r: 30, label: 'a snowman grew a third snowball' },
      { x: 392, y: 96, r: 28, label: 'the summit flag changed colour' },
      { x: 250, y: 448, r: 32, label: 'the sled lost its parcels' },
    ],
  },
  {
    id: 'garden',
    title: "The Beekeeper's Garden",
    place: 'Postcard No. 2 · Late Summer',
    blurb: 'Striped hives, tall sunflowers and a swarm with opinions.',
    diffs: [
      { x: 118, y: 330, r: 34, label: 'the tall hive swapped its stripes' },
      { x: 452, y: 210, r: 32, label: 'one sunflower turned away' },
      { x: 300, y: 120, r: 30, label: 'a bee trail spelled a loop' },
      { x: 210, y: 430, r: 30, label: 'the watering can turned violet' },
      { x: 500, y: 400, r: 30, label: 'the wheelbarrow gained pumpkins' },
      { x: 64, y: 150, r: 28, label: 'the apple tree lost its apples' },
      { x: 356, y: 340, r: 30, label: 'the beekeeper raised her smoker' },
    ],
  },
  {
    id: 'reef',
    title: 'The Coral Observatory',
    place: 'Postcard No. 3 · Forty Fathoms',
    blurb: 'A brass diving bell, a turtle on rounds and patient coral.',
    diffs: [
      { x: 280, y: 210, r: 40, label: 'the porthole lamp went out' },
      { x: 96, y: 140, r: 32, label: 'the turtle wore a tiny hat' },
      { x: 470, y: 330, r: 32, label: 'the treasure chest opened' },
      { x: 150, y: 400, r: 30, label: 'a starfish changed colour' },
      { x: 420, y: 120, r: 30, label: 'one fish in the shoal turned round' },
      { x: 350, y: 440, r: 30, label: 'the anchor lost its rope' },
      { x: 60, y: 280, r: 28, label: 'a jellyfish drifted in' },
    ],
  },
  {
    id: 'rooftop',
    title: "The Astronomer's Rooftop",
    place: 'Postcard No. 4 · Clear Midnight',
    blurb: 'A brass telescope, chimney smoke and the whole Milky Way.',
    diffs: [
      { x: 200, y: 300, r: 38, label: 'the telescope swung to the moon' },
      { x: 462, y: 92, r: 34, label: 'the moon grew a crater ring' },
      { x: 96, y: 180, r: 30, label: 'a comet crossed the chimneys' },
      { x: 380, y: 380, r: 30, label: 'the star chart flipped its constellation' },
      { x: 500, y: 300, r: 30, label: 'the dormer window lit up' },
      { x: 120, y: 430, r: 30, label: 'the potted fern sprouted a flower' },
      { x: 332, y: 266, r: 34, label: 'one chimney stopped smoking' },
    ],
  },
];
