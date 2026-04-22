import type { Meal } from './types';

export const meals: Meal[] = [
    
];

export function groupMealsByDate(input: Meal[]) {
    const map = new Map<string, Meal[]>();

    input.forEach((meal) => {
        const current = map.get(meal.date) ?? [];
        current.push(meal);
        map.set(meal.date, current);
    });

    return Array.from(map.entries()).map(([date, mealsByDate]) => ({
        date,
        meals: mealsByDate,
    }));
}

export function getDietPercentage(input: Meal[]) {
    if (!input.length) return 0;
    const inDietCount = input.filter((meal) => meal.inDiet).length;
    return Number(((inDietCount / input.length) * 100).toFixed(2));
}
