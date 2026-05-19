import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

const commonFoods = [
  // Whole foods
  { name: 'Whole Egg', brand: null, servingSize: 1, servingUnit: 'piece', per100Calories: 143, per100Protein: 12.6, per100Carbs: 0.7, per100TotalSugar: 0.4, per100AddedSugar: 0, per100Fibre: 0, per100TotalFat: 9.5, per100SatFat: 3.1, per100TransFat: 0, per100Sodium: 142 },
  { name: 'Banana', brand: null, servingSize: 1, servingUnit: 'piece', per100Calories: 89, per100Protein: 1.1, per100Carbs: 23, per100TotalSugar: 12, per100AddedSugar: 0, per100Fibre: 2.6, per100TotalFat: 0.3, per100SatFat: 0.1, per100TransFat: 0, per100Sodium: 1 },
  { name: 'Apple', brand: null, servingSize: 1, servingUnit: 'piece', per100Calories: 52, per100Protein: 0.3, per100Carbs: 14, per100TotalSugar: 10, per100AddedSugar: 0, per100Fibre: 2.4, per100TotalFat: 0.2, per100SatFat: 0, per100TransFat: 0, per100Sodium: 1 },
  { name: 'Whole Milk', brand: null, servingSize: 200, servingUnit: 'ml', per100Calories: 61, per100Protein: 3.2, per100Carbs: 4.8, per100TotalSugar: 5.1, per100AddedSugar: 0, per100Fibre: 0, per100TotalFat: 3.3, per100SatFat: 2.1, per100TransFat: 0, per100Sodium: 44 },
  { name: 'Paneer', brand: null, servingSize: 100, servingUnit: 'g', per100Calories: 265, per100Protein: 18.3, per100Carbs: 1.2, per100TotalSugar: 0, per100AddedSugar: 0, per100Fibre: 0, per100TotalFat: 20.8, per100SatFat: 13, per100TransFat: 0, per100Sodium: 30 },
  { name: 'Chicken Breast (cooked)', brand: null, servingSize: 100, servingUnit: 'g', per100Calories: 165, per100Protein: 31, per100Carbs: 0, per100TotalSugar: 0, per100AddedSugar: 0, per100Fibre: 0, per100TotalFat: 3.6, per100SatFat: 1, per100TransFat: 0, per100Sodium: 74 },
  { name: 'White Rice (cooked)', brand: null, servingSize: 100, servingUnit: 'g', per100Calories: 130, per100Protein: 2.7, per100Carbs: 28, per100TotalSugar: 0, per100AddedSugar: 0, per100Fibre: 0.4, per100TotalFat: 0.3, per100SatFat: 0.1, per100TransFat: 0, per100Sodium: 1 },
  { name: 'Rolled Oats', brand: null, servingSize: 40, servingUnit: 'g', per100Calories: 389, per100Protein: 17, per100Carbs: 66, per100TotalSugar: 1, per100AddedSugar: 0, per100Fibre: 10.6, per100TotalFat: 6.9, per100SatFat: 1.2, per100TransFat: 0, per100Sodium: 2 },
  { name: 'Toor Dal (cooked)', brand: null, servingSize: 100, servingUnit: 'g', per100Calories: 116, per100Protein: 6.8, per100Carbs: 20, per100TotalSugar: 1.5, per100AddedSugar: 0, per100Fibre: 3.7, per100TotalFat: 0.4, per100SatFat: 0.1, per100TransFat: 0, per100Sodium: 17 },
  { name: 'Greek Yogurt', brand: null, servingSize: 100, servingUnit: 'g', per100Calories: 59, per100Protein: 10, per100Carbs: 3.6, per100TotalSugar: 3.2, per100AddedSugar: 0, per100Fibre: 0, per100TotalFat: 0.4, per100SatFat: 0.1, per100TransFat: 0, per100Sodium: 36 },
  { name: 'Almonds', brand: null, servingSize: 30, servingUnit: 'g', per100Calories: 579, per100Protein: 21, per100Carbs: 22, per100TotalSugar: 4.4, per100AddedSugar: 0, per100Fibre: 12.5, per100TotalFat: 50, per100SatFat: 3.8, per100TransFat: 0, per100Sodium: 1 },
  { name: 'Sweet Potato (boiled)', brand: null, servingSize: 100, servingUnit: 'g', per100Calories: 86, per100Protein: 1.6, per100Carbs: 20, per100TotalSugar: 4.2, per100AddedSugar: 0, per100Fibre: 3, per100TotalFat: 0.1, per100SatFat: 0, per100TransFat: 0, per100Sodium: 27 },
  { name: 'Chapati / Roti', brand: null, servingSize: 1, servingUnit: 'piece', per100Calories: 297, per100Protein: 9.5, per100Carbs: 53, per100TotalSugar: 1, per100AddedSugar: 0, per100Fibre: 3.9, per100TotalFat: 5.4, per100SatFat: 1, per100TransFat: 0, per100Sodium: 246 },
  { name: 'Whey Protein (unflavoured)', brand: null, servingSize: 30, servingUnit: 'g', per100Calories: 370, per100Protein: 80, per100Carbs: 5, per100TotalSugar: 3, per100AddedSugar: 0, per100Fibre: 0, per100TotalFat: 4, per100SatFat: 1.5, per100TransFat: 0, per100Sodium: 150 },
];

async function main() {
  console.log('Seeding common foods...');
  for (const food of commonFoods) {
    await prisma.foodItem.create({
      data: { ...food, userId: null, isCustom: false }
    });
  }
  console.log(`Seeded ${commonFoods.length} common food items.`);
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());