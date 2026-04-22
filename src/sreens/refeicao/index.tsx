import { useState } from 'react';
import { Modal, Pressable, Text, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import type { RootStackParamList } from '../types';
import { Button } from '../../componentes/Button';
import { useMeals } from '../mealsContext';
import { styles } from './styles';

type Props = NativeStackScreenProps<RootStackParamList, 'Refeicao'>;

export default function RefeicaoScreen({ navigation, route }: Props) {
    const { deleteMeal } = useMeals();
    const { meal } = route.params;
    const [showDeleteModal, setShowDeleteModal] = useState(false);

    return (
        <View style={styles.screen}>
            <View style={styles.content}>
                <Text style={styles.title}>{meal.name}</Text>
                <Text style={styles.description}>{meal.description}</Text>

                <Text style={styles.label}>Data e hora</Text>
                <Text style={styles.value}>
                    {meal.date} as {meal.time}
                </Text>

                <View style={styles.badge}>
                    <View style={[styles.badgeDot, meal.inDiet ? styles.dotPositive : styles.dotNegative]} />
                    <Text style={styles.badgeText}>{meal.inDiet ? 'dentro da dieta' : 'fora da dieta'}</Text>
                </View>
            </View>

            <View style={styles.actions}>
                <Button title="Editar refeicao" onPress={() => navigation.navigate('EditarRefeicao', { meal })} />
                <Button title="Excluir refeicao" variant="outline" onPress={() => setShowDeleteModal(true)} />
            </View>

            <Modal transparent visible={showDeleteModal} animationType="fade" onRequestClose={() => setShowDeleteModal(false)}>
                <Pressable style={styles.modalOverlay} onPress={() => setShowDeleteModal(false)}>
                    <Pressable style={styles.modalCard} onPress={() => undefined}>
                        <Text style={styles.modalTitle}>Deseja realmente excluir o registro da refeicao?</Text>

                        <View style={styles.modalActions}>
                            <Pressable style={styles.modalCancel} onPress={() => setShowDeleteModal(false)}>
                                <Text style={styles.modalCancelText}>Cancelar</Text>
                            </Pressable>

                            <Pressable
                                style={styles.modalDelete}
                                onPress={() => {
                                    deleteMeal(meal.id);
                                    setShowDeleteModal(false);
                                    navigation.navigate('Home');
                                }}
                            >
                                <Text style={styles.modalDeleteText}>Sim, excluir</Text>
                            </Pressable>
                        </View>
                    </Pressable>
                </Pressable>
            </Modal>
        </View>
    );
}
