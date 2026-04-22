import { Alert, Image, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../types';
import { styles } from './styles';
import { SafeAreaView } from 'react-native-safe-area-context';
import { getDietPercentage, groupMealsByDate } from '../mockData';
import { useMeals } from '../mealsContext';

type Props = NativeStackScreenProps<RootStackParamList, 'Home'>;

export default function HomeScreen({ navigation }: Props) {
    const { meals, clearMeals } = useMeals();
    const percentage = getDietPercentage(meals);
    const summaryIsPositive = percentage >= 50;
    const mealGroups = groupMealsByDate(meals);

    function handleClearData() {
        Alert.alert(
            'Limpar dados',
            'Deseja remover todas as refeicoes salvas?',
            [
                { text: 'Cancelar', style: 'cancel' },
                {
                    text: 'Limpar',
                    style: 'destructive',
                    onPress: () => {
                        void clearMeals();
                    },
                },
            ]
        );
    }

    return (
        <SafeAreaView style={styles.screen}>
            <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
                <View style={styles.topRow}>
                    <View>
                        <Text style={styles.brand}>Minha Dieta</Text>
                    </View>

                    <View style={styles.avatar}>
                        <Image source={require('../../../assets/dieta.png')} style={styles.avatarImage} />
                    </View>
                </View>

                <TouchableOpacity
                    activeOpacity={0.85}
                    style={[styles.summaryCard, summaryIsPositive ? styles.summaryPositive : styles.summaryNegative]}
                    onPress={() => navigation.navigate('Estatisticas', { percent: percentage })}
                >
                    <Text style={styles.summaryValue}>{String(percentage).replace('.', ',')}%</Text>
                    <Text style={styles.summaryLabel}>das refeições dentro da dieta</Text>
                    <Text style={[styles.summaryArrow, summaryIsPositive ? styles.arrowPositive : styles.arrowNegative]}>↗</Text>
                </TouchableOpacity>


                <TouchableOpacity style={styles.newMealButton} onPress={() => navigation.navigate('NovaDieta')}>
                    <Text style={styles.newMealButtonIcon}>+</Text>
                    <Text style={styles.newMealButtonText}>Inserir Refeição</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.clearButton} onPress={handleClearData}>
                    <Text style={styles.clearButtonIcon}>🗑️</Text   >
                    <Text style={styles.clearButtonText}>Limpar dados</Text>
                </TouchableOpacity>

                <View style={styles.sectionHeader}>
                    <Text style={styles.sectionTitle}>Refeições registradas:
                        <Text style={styles.sectionCount}> {meals.length}</Text>
                    </Text>
                </View>
                {mealGroups.map((group) => (
                    <View key={group.date} style={styles.dateGroup}>
                        <Text style={styles.dateTitle}>{group.date}</Text>
                        {group.meals.map((meal) => (
                            <TouchableOpacity
                                key={meal.id}
                                style={styles.mealCard}
                                onPress={() => navigation.navigate('Refeicao', { meal })}
                                activeOpacity={0.8}>
                                <Text style={styles.mealTime}>{meal.time}</Text>
                                <View style={styles.mealDivider} />
                                <Text numberOfLines={1} style={styles.mealTitle}>
                                    {meal.name}
                                </Text>
                                <View style={[styles.mealStatus, meal.inDiet ? styles.statusOn : styles.statusOff]} />
                            </TouchableOpacity>
                        ))}
                    </View>
                ))}
            </ScrollView>
        </SafeAreaView>
    );
}