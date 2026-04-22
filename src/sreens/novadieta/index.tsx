import { useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Alert } from 'react-native';

import { Button } from '../../componentes/Button';
import { Input } from '../../componentes/Input';
import type { RootStackParamList } from '../types';
import { useMeals } from '../mealsContext';
import { styles } from './styles';

type Props = NativeStackScreenProps<RootStackParamList, 'NovaDieta'>;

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

export default function NovaDietaScreen({ navigation }: Props) {
    const { createMeal } = useMeals();
    const [name, setName] = useState('');
    const [description, setDescription] = useState('');
    const [date, setDate] = useState('');
    const [time, setTime] = useState('');
    const [inDiet, setInDiet] = useState<boolean | null>(true);

    function handleCreateMeal() {
        if (!name.trim() || !description.trim() || !date.trim() || !time.trim() || inDiet === null) {
            Alert.alert('Campos obrigatórios', 'Preencha nome, descrição, data, hora e situação da dieta.');
            return;
        }

        createMeal({
            name: name.trim(),
            description: description.trim(),
            date: date.trim(),
            time: time.trim(),
            inDiet,
        });

        navigation.navigate('Feedback', { inDiet });
    }

    return (
        <View style={styles.container}>
            <Text style={styles.label}>Nome</Text>
            <Input value={name} onChangeText={setName} style={styles.input} placeholder="Ex: Sanduiche" />

            <Text style={styles.label}>Descrição</Text>
            <Input
                value={description}
                onChangeText={setDescription}
                style={[styles.input, styles.multiline]}
                placeholder="Detalhes da refeição"
                multiline />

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
                <Pressable
                    onPress={() => setInDiet(true)}
                    style={[styles.choiceButton, inDiet === true && styles.choicePositiveSelected]}>
                    <View style={[styles.choiceDot, styles.dotPositive]} />
                    <Text style={styles.choiceText}>Sim</Text>
                </Pressable>
                <Pressable
                    onPress={() => setInDiet(false)}
                    style={[styles.choiceButton, inDiet === false && styles.choiceNegativeSelected]}
                >
                    <View style={[styles.choiceDot, styles.dotNegative]} />
                    <Text style={styles.choiceText}>Não</Text>
                </Pressable>
            </View>

            <View style={styles.footer}>
                <Button style={styles.button} title="Cadastrar refeição" onPress={handleCreateMeal} />
            </View>
        </View>
    );
}

