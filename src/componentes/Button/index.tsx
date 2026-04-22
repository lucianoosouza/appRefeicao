import { TouchableOpacityProps, TouchableOpacity, Text, GestureResponderEvent } from 'react-native'
import { styles } from './styles';
type Props = TouchableOpacityProps & {
    title: string
    variant?: 'primary' | 'outline'
}
type VarianteBotao = 'primary' | 'secondary' | 'danger' | 'ghost';

interface PropriedadesBotao {
    titulo: string;
    aoPressionar: (event: GestureResponderEvent) => void;
    variante?: VarianteBotao;
    larguraTotal?: boolean;
    desabilitado?: boolean;
    carregando?: boolean;
}
export function Button({ title, variant = 'primary', ...rest }: Props) {
    const containerStyle = [styles.container, variant === 'outline' && styles.containerOutline];
    const titleStyle = [styles.title, variant === 'outline' && styles.titleOutline];

    return (
        <TouchableOpacity style={containerStyle} activeOpacity={0.8} {...rest}>
            <Text style={titleStyle}>{title}</Text>
        </TouchableOpacity>
    )
}
