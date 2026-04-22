import { useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import type { RootStackParamList } from '../types';
import { Button } from '../../componentes/Button';
import { Input } from '../../componentes/Input';
import { useMeals } from '../mealsContext';
import { styles } from './styles';

type Props = NativeStackScreenProps<RootStackParamList, 'EditarRefeicao'>;

function formatDateInput(value: string) {
    const digits = value.replace(/\D/g, '').slice(0, 8);

    if (digits.length <= 2) return digits;
    if (digits.length <= 4) return `${digits.slice(0, 2)}/${digits.slice(2)}`;

    return `${digits.slice(0, 2)}/${digits.slice(2, 4)}/${digits.slice(4)}`;
}

function formatTimeInput(value: string) {
    const digits = value.replace(/\D/g, '').slice(0, 4);

    if (digits.length <= 2) return digits;

    return `${digits.slice(0, 2)}:${digits.slice(2)}`;
}

export default function EditarRefeicaoScreen({ navigation, route }: Props) {
    const { updateMeal } = useMeals();
    const { meal } = route.params;
    const [name, setName] = useState(meal.name);
    const [description, setDescription] = useState(meal.description);
    const [date, setDate] = useState(meal.date);
    const [time, setTime] = useState(meal.time);
    const [inDiet, setInDiet] = useState<boolean>(meal.inDiet);

    function handleSave() {
        const updated = updateMeal(meal.id, {
            name: name.trim(),
            description: description.trim(),
            date: date.trim(),
            time: time.trim(),
            inDiet,
        });

        if (!updated) {
            navigation.navigate('Home');
            return;
        }

        navigation.navigate('Refeicao', { meal: updated });
    }

    return (
        <View style={styles.container}>
            <Text style={styles.label}>Nome</Text>
            <Input value={name} onChangeText={setName} style={styles.input} />

            <Text style={styles.label}>Descricao</Text>
            <Input value={description} onChangeText={setDescription} style={[styles.input, styles.multiline]} multiline />

            <View style={styles.row}>
                <View style={styles.half}>
                    <Text style={styles.label}>Data</Text>
                    <Input
                        value={date}
                        onChangeText={setDate}
                        formatter={formatDateInput}
                        style={styles.input}
                        placeholder="DD/MM/AAAA"
                        keyboardType="number-pad"
                        maxLength={10}
                    />
                </View>

                <View style={styles.half}>
                    <Text style={styles.label}>Hora</Text>
                    <Input
                        value={time}
                        onChangeText={setTime}
                        formatter={formatTimeInput}
                        style={styles.input}
                        placeholder="HH:MM"
                        keyboardType="number-pad"
                        maxLength={5}
                    />
                </View>
            </View>

            <Text style={styles.label}>Esta dentro da dieta?</Text>
            <View style={styles.row}>
                <Pressable onPress={() => setInDiet(true)} style={[styles.choiceButton, inDiet && styles.choicePositiveSelected]}>
                    <View style={[styles.choiceDot, styles.dotPositive]} />
                    <Text style={styles.choiceText}>Sim</Text>
                </Pressable>

                <Pressable
                    onPress={() => setInDiet(false)}
                    style={[styles.choiceButton, !inDiet && styles.choiceNegativeSelected]}
                >
                    <View style={[styles.choiceDot, styles.dotNegative]} />
                    <Text style={styles.choiceText}>Nao</Text>
                </Pressable>
            </View>

            <View style={styles.footer}>
                <Button
                    title="Salvar alteracoes"
                    onPress={handleSave}
                />
            </View>
        </View>
    );
}
