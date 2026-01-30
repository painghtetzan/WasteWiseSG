export const TIERS = [
  { name: 'Seedling', minPoints: 0, icon: '🌱' },
  { name: 'Sprout', minPoints: 50, icon: '🌿' },
  { name: 'Tree', minPoints: 150, icon: '🌳' },
  { name: 'Garden', minPoints: 300, icon: '🌻' },
  { name: 'Forest', minPoints: 500, icon: '🌲' },
  { name: 'Earth Guardian', minPoints: 1000, icon: '🌍' },
];

export const CATEGORY_POINTS = {
  'Plastic': 10,
  'Paper': 5,
  'Food Waste': 15,
  'E-Waste': 25,
  'Reuse': 15,
  'Repair': 20,
};

export function getCurrentTier(totalPoints) {
  for (let i = TIERS.length - 1; i >= 0; i--) {
    if (totalPoints >= TIERS[i].minPoints) {
      return TIERS[i];
    }
  }
  return TIERS[0];
}

export function getNextTier(totalPoints) {
  const currentTier = getCurrentTier(totalPoints);
  const currentIndex = TIERS.indexOf(currentTier);
  return currentIndex < TIERS.length - 1 ? TIERS[currentIndex + 1] : null;
}

export function getProgressToNextTier(totalPoints) {
  const nextTier = getNextTier(totalPoints);
  if (!nextTier) return 100;
  
  const currentTier = getCurrentTier(totalPoints);
  const pointsInCurrentTier = totalPoints - currentTier.minPoints;
  const pointsNeeded = nextTier.minPoints - currentTier.minPoints;
  
  return (pointsInCurrentTier / pointsNeeded) * 100;
}
