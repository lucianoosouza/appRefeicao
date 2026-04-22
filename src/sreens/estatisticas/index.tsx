import { ScrollView, Text, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import type { RootStackParamList } from '../types';
import { useMeals } from '../mealsContext';
import { styles } from './styles';

type Props = NativeStackScreenProps<RootStackParamList, 'Estatisticas'>;

function getStats(meals: Array<{ date: string; time: string; inDiet: boolean }>) {
    const total = meals.length;
    const onDiet = meals.filter((meal) => meal.inDiet).length;
    const offDiet = total - onDiet;

    let best = 0;
    let current = 0;

    meals
        .slice()
        .sort((a, b) => {
            const [dayA, monthA, yearA] = a.date.split('.').map(Number);
            const [dayB, monthB, yearB] = b.date.split('.').map(Number);
            const [hourA, minA] = a.time.split(':').map(Number);
            const [hourB, minB] = b.time.split(':').map(Number);
            const dateA = new Date(2000 + yearA, monthA - 1, dayA, hourA, minA).getTime();
            const dateB = new Date(2000 + yearB, monthB - 1, dayB, hourB, minB).getTime();
            return dateA - dateB;
        })
        .forEach((meal) => {
            if (meal.inDiet) {
                current += 1;
                if (current > best) best = current;
            } else {
                current = 0;
            }
        });

    const percent = total ? Number(((onDiet / total) * 100).toFixed(2)) : 0;

    return {
        total,
        onDiet,
        offDiet,
        best,
        percent,
    };
}

export default function EstatisticasScreen({ route }: Props) {
    const { meals } = useMeals();
    const { percent } = route.params;
    const isPositive = percent >= 50;
    const stats = getStats(meals);

    return (
        <View style={[styles.screen, isPositive ? styles.screenPositive : styles.screenNegative]}>
            <View style={styles.headerCard}>
                <Text style={styles.headerValue}>{String(percent).replace('.', ',')}%</Text>
                <Text style={styles.headerLabel}>das refeicoes dentro da dieta</Text>
            </View>

            <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
                <Text style={styles.title}>Estatisticas gerais</Text>

                <View style={styles.cardNeutral}>
                    <Text style={styles.cardValue}>{stats.best}</Text>
                    <Text style={styles.cardLabel}>melhor sequencia de pratos dentro da dieta</Text>
                </View>

                <View style={styles.cardNeutral}>
                    <Text style={styles.cardValue}>{stats.total}</Text>
                    <Text style={styles.cardLabel}>refeicoes registradas</Text>
                </View>

                <View style={styles.row}>
                    <View style={[styles.cardHalf, styles.cardPositive]}>
                        <Text style={styles.cardValue}>{stats.onDiet}</Text>
                        <Text style={styles.cardLabel}>refeicoes dentro da dieta</Text>
                    </View>

                    <View style={[styles.cardHalf, styles.cardNegative]}>
                        <Text style={styles.cardValue}>{stats.offDiet}</Text>
                        <Text style={styles.cardLabel}>refeicoes fora da dieta</Text>
                    </View>
                </View>
            </ScrollView>
        </View>
    );
}
