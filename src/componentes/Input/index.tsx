import { type TextInputProps, TextInput } from 'react-native';

import { styles } from './styles';

type Props = TextInputProps & {
    formatter?: (value: string) => string;
};

export function Input({ formatter, multiline, onChangeText, style, ...rest }: Props) {
    function handleChangeText(value: string) {
        const formattedValue = formatter ? formatter(value) : value;
        onChangeText?.(formattedValue);
    }

    return (
        <TextInput
            {...rest}
            multiline={multiline}
            onChangeText={handleChangeText}
            style={[styles.input, multiline && styles.multiline, style]}
        />
    );
}
