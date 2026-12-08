export const rewardOptions = [
  { id: "coffee", name: "Neighbor coffee", points: 100, description: "A little thank-you for your next good deed." },
  { id: "badge", name: "Community helper badge", points: 180, description: "Show your neighborhood spirit on your profile." },
  { id: "donation", name: "Plant a community tree", points: 240, description: "Turn helpfulness into a little more green." },
];

export function redeemReward(points: number, cost: number) {
  return points >= cost ? points - cost : null;
}
