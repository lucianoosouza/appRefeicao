import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';

import { meals as seedMeals } from './mockData';
import type { Meal } from './types';

const STORAGE_KEY = '@apprefeicao:meals';

type CreateMealInput = Omit<Meal, 'id'>;

type MealsContextData = {
    meals: Meal[];
    createMeal: (input: CreateMealInput) => Meal;
    updateMeal: (mealId: string, changes: Omit<Meal, 'id'>) => Meal | null;
    deleteMeal: (mealId: string) => void;
    clearMeals: () => Promise<void>;
};

const MealsContext = createContext<MealsContextData | null>(null);

function isMeal(value: unknown): value is Meal {
    if (!value || typeof value !== 'object') return false;

    const meal = value as Meal;
    return (
        typeof meal.id === 'string' &&
        typeof meal.name === 'string' &&
        typeof meal.description === 'string' &&
        typeof meal.date === 'string' &&
        typeof meal.time === 'string' &&
        typeof meal.inDiet === 'boolean'
    );
}

export function MealsProvider({ children }: { children: ReactNode }) {
    const [meals, setMeals] = useState<Meal[]>(() => seedMeals.map((meal) => ({ ...meal })));
    const [hydrated, setHydrated] = useState(false);

    useEffect(() => {
        async function loadMeals() {
            try {
                const stored = await AsyncStorage.getItem(STORAGE_KEY);
                if (!stored) return;

                const parsed = JSON.parse(stored) as unknown;
                if (Array.isArray(parsed)) {
                    const validMeals = parsed.filter(isMeal);
                    if (validMeals.length > 0) {
                        setMeals(validMeals);
                    }
                }
            } catch {
                // Keep seed meals as fallback when persistence data is invalid.
            } finally {
                setHydrated(true);
            }
        }

        void loadMeals();
    }, []);

    useEffect(() => {
        if (!hydrated) return;

        async function saveMeals() {
            try {
                await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(meals));
            } catch {
                // Ignore write failures to keep app usable.
            }
        }

        void saveMeals();
    }, [meals, hydrated]);

    const value = useMemo<MealsContextData>(
        () => ({
            meals,
            createMeal(input) {
                const newMeal: Meal = {
                    id: String(Date.now()),
                    ...input,
                };

                setMeals((prev) => [newMeal, ...prev]);
                return newMeal;
            },
            updateMeal(mealId, changes) {
                let updatedMeal: Meal | null = null;

                setMeals((prev) =>
                    prev.map((meal) => {
                        if (meal.id !== mealId) return meal;
                        updatedMeal = { ...meal, ...changes };
                        return updatedMeal;
                    })
                );

                return updatedMeal;
            },
            deleteMeal(mealId) {
                setMeals((prev) => prev.filter((meal) => meal.id !== mealId));
            },
            async clearMeals() {
                setMeals([]);

                try {
                    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify([]));
                } catch {
                    // Ignore write failures to keep app usable.
                }
            },
        }),
        [meals]
    );

    return <MealsContext.Provider value={value}>{children}</MealsContext.Provider>;
}

export function useMeals() {
    const context = useContext(MealsContext);

    if (!context) {
        throw new Error('useMeals must be used within a MealsProvider');
    }

    return context;
}
