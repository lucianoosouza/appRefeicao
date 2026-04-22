import { Image, Text, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import type { RootStackParamList } from '../types';
import { Button } from '../../componentes/Button';
import { styles } from './styles';

type Props = NativeStackScreenProps<RootStackParamList, 'Feedback'>;

export default function FeedbackScreen({ navigation, route }: Props) {
    const { inDiet } = route.params;

    return (
        <View style={styles.container}>
            <Text style={[styles.title, inDiet ? styles.titlePositive : styles.titleNegative]}>
                {inDiet ? 'Continue assim!' : 'Que pena!'}
            </Text>

            <Text style={styles.description}>
                {inDiet
                    ? 'Você continua dentro da dieta. Muito bem!'
                    : 'Você saiu da dieta dessa vez, mas continue se esforcando e não desista!'}
            </Text>

            <View style={[styles.illustrationWrap, inDiet ? styles.illustrationPositive : styles.illustrationNegative]}>
                <Image
                    source={
                        inDiet
                            ? require('../../../assets/parabens.png')
                            : require('../../../assets/polegares-para-baixo.png')
                    }
                    style={styles.illustration}
                    resizeMode="contain"
                />
            </View>

            <Button title="Ir para a pagina inicial" onPress={() => navigation.navigate('Home')} />
        </View>
    );
}
