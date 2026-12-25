// Public repositories shown under "open work" on Home. Public repos only.

export type Work = { name: string; summary: string; field: string; repo: string };

export const WORK: Work[] = [
  {
    name: "Grid Link",
    summary:
      "Hybrid post-quantum key exchange for power-grid links, inside an end-to-end encrypted messenger.",
    field: "Cryptography",
    repo: "https://github.com/NiryXD/grid-link",
  },
  {
    name: "A Grid That Can Move Laterally",
    summary:
      "Team UT Intelligence's entry to the Tennessee Quantum Hackathon 2026: no link rests on a single kind of lock.",
    field: "Quantum security",
    repo: "https://github.com/NiryXD/ut-intelligence-secure-the-grid",
  },
  {
    name: "ConveyerGaps",
    summary:
      "Watches a conveyor belt through any camera. Reports the gaps, and when the belt runs empty.",
    field: "Computer vision",
    repo: "https://github.com/NiryXD/ConveyerGaps",
  },
  {
    name: "Cavitation Early-Warning",
    summary:
      "Forecasts centrifugal-pump cavitation from plant historian data, before the pump notices.",
    field: "Machine learning",
    repo: "https://github.com/NiryXD/GenericCavitationPredict",
  },
  {
    name: "Space Shooter",
    summary: "A first game in Godot. There are meteors.",
    field: "Games",
    repo: "https://github.com/NiryXD/SpaceShooter",
  },
];
