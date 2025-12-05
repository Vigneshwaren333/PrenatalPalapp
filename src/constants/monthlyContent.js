export const MONTHS = [2, 3, 4, 5, 6, 7];

export const monthlyContent = {
  2: {
    summary: 'Focus on steady energy, gentle movement, and hydration as baby begins rapid growth.',
    nutrition: [
      { id: '2-n-1', title: 'Iron + Vitamin C duo', detail: 'Pair lentils, spinach, or fortified cereals with citrus, berries, or bell peppers to improve iron absorption.' },
      { id: '2-n-2', title: 'Protein every meal', detail: 'Aim for 15–25g per meal from eggs, yogurt, tofu, beans, or lean poultry to support tissue growth.' },
      { id: '2-n-3', title: 'Steady snacks', detail: 'Keep nuts, cheese sticks, or hummus with veggies handy to manage nausea and blood sugar.' },
    ],
    avoid: [
      { id: '2-a-1', title: 'Skip deli meats unless heated', detail: 'If craving sandwiches, heat deli meats until steaming to reduce listeria risk.' },
      { id: '2-a-2', title: 'Limit high-mercury fish', detail: 'Avoid swordfish, king mackerel, tilefish; choose salmon, cod, shrimp instead.' },
    ],
    exercises: [
      { id: '2-e-1', title: '10-min guided walk', detail: 'Short, frequent walks with deep breathing; add light arm swings for circulation.' },
      { id: '2-e-2', title: 'Seated cat-cow', detail: 'Gentle spine mobility seated on chair or birth ball, 8–10 reps.' },
    ],
    reminders: [
      { id: '2-r-1', title: 'Hydration goal', detail: 'Target ~8–10 cups water; add electrolytes if nauseated (check sugar levels).' },
      { id: '2-r-2', title: 'Prenatal vitamin', detail: 'Take with a small snack to reduce nausea.' },
    ],
  },
  3: {
    summary: 'Keep meals calm on the stomach and introduce light strength for posture.',
    nutrition: [
      { id: '3-n-1', title: 'Ginger + small meals', detail: 'Ginger tea, crackers, and 4–5 smaller meals can ease lingering nausea.' },
      { id: '3-n-2', title: 'Folate focus', detail: 'Leafy greens, beans, avocado, and fortified grains support neural development.' },
    ],
    avoid: [
      { id: '3-a-1', title: 'Unpasteurized items', detail: 'Skip raw milk cheeses and unpasteurized juices to avoid infection risk.' },
    ],
    exercises: [
      { id: '3-e-1', title: 'Side-lying clamshells', detail: 'Light glute activation, 2x10 per side to support hips.' },
      { id: '3-e-2', title: 'Wall angels', detail: 'Posture work: back to wall, slide arms up/down for 8–12 reps.' },
    ],
    reminders: [
      { id: '3-r-1', title: 'Steady fiber', detail: 'Add oats, pears, chia to keep digestion regular.' },
    ],
  },
  4: {
    summary: 'Energy often improves—build routine strength and balanced meals.',
    nutrition: [
      { id: '4-n-1', title: 'Colorful plate', detail: 'Aim for 3 colors per meal: berries, leafy greens, orange veggies.' },
      { id: '4-n-2', title: 'Calcium + D', detail: 'Yogurt, fortified plant milks, sardines, sunlight or safe supplement per provider.' },
    ],
    avoid: [
      { id: '4-a-1', title: 'Undercooked eggs', detail: 'Keep yolks set; opt for pasteurized products in dressings.' },
    ],
    exercises: [
      { id: '4-e-1', title: 'Light resistance circuit', detail: 'Bodyweight squats to chair, wall pushups, band rows; 2–3 rounds.' },
      { id: '4-e-2', title: 'Pelvic floor breaths', detail: 'Inhale relax, exhale gently lift; 8–10 reps daily.' },
    ],
    reminders: [
      { id: '4-r-1', title: 'Posture check', detail: 'Keep screen at eye level; use a footrest to ease low-back load.' },
    ],
  },
  5: {
    summary: 'Support circulation and back comfort with movement and magnesium-rich foods.',
    nutrition: [
      { id: '5-n-1', title: 'Magnesium sources', detail: 'Pumpkin seeds, black beans, bananas, and cocoa powder can ease cramps.' },
      { id: '5-n-2', title: 'Hydrate with electrolytes', detail: 'Sip water with lemon or a low-sugar electrolyte mix during warmer days.' },
    ],
    avoid: [
      { id: '5-a-1', title: 'High-sugar drinks', detail: 'Choose infused water or diluted juices to reduce glucose spikes.' },
    ],
    exercises: [
      { id: '5-e-1', title: 'Hip circles on ball', detail: 'Gentle circles and figure-8s to release hips (5 each direction).' },
      { id: '5-e-2', title: 'Supported lunges', detail: 'Hold a wall/chair, small range, 2x8 per leg to maintain strength.' },
    ],
    reminders: [
      { id: '5-r-1', title: 'Foot elevation breaks', detail: 'Elevate feet 5–10 minutes midday to reduce swelling.' },
    ],
  },
  6: {
    summary: 'Mobility and sleep comfort matter—keep evening screens low and move earlier.',
    nutrition: [
      { id: '6-n-1', title: 'Protein + complex carbs at dinner', detail: 'Combine salmon or beans with quinoa or sweet potato for steady overnight energy.' },
      { id: '6-n-2', title: 'Evening caffeine cutoff', detail: 'Pause caffeine at least 8 hours before bed to protect sleep.' },
    ],
    avoid: [
      { id: '6-a-1', title: 'Very salty snacks at night', detail: 'Too much sodium late may worsen swelling; pair with water if craving.' },
    ],
    exercises: [
      { id: '6-e-1', title: 'Thoracic openers', detail: 'Open-book rotations side-lying, 6–8 per side for chest/upper back relief.' },
      { id: '6-e-2', title: 'Calf pumps', detail: 'Seated heel raises/toe raises, 15–20 reps to aid circulation.' },
    ],
    reminders: [
      { id: '6-r-1', title: 'Left-side rest', detail: 'Rest on left side with pillow between knees to aid blood flow.' },
    ],
  },
  7: {
    summary: 'Keep movement gentle, prioritize breath, and practice rest positions.',
    nutrition: [
      { id: '7-n-1', title: 'Light, frequent meals', detail: 'Small meals reduce reflux; add yogurt, oats, soft fruits for comfort.' },
      { id: '7-n-2', title: 'Iron re-check foods', detail: 'Include beef, beans, spinach + citrus; discuss labs with provider.' },
    ],
    avoid: [
      { id: '7-a-1', title: 'Greasy late dinners', detail: 'Choose baked or grilled options to lessen reflux overnight.' },
    ],
    exercises: [
      { id: '7-e-1', title: 'Supported wall sit hold', detail: '10–20s holds, 3 rounds for leg endurance; keep range comfortable.' },
      { id: '7-e-2', title: '90-90 breathing', detail: 'Feet on couch, knees bent; inhale nose, long exhale to relax pelvic floor.' },
    ],
    reminders: [
      { id: '7-r-1', title: 'Pack a mini go-bag', detail: 'Water bottle, snacks, chargers, and appointment cards ready.' },
    ],
  },
};

