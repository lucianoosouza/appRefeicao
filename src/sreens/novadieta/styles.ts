import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#ffffff',
        padding: 24,
    },
    label: {
        fontSize: 14,
        color: '#1d1f25',
        fontWeight: '600',
        marginBottom: 6,
        marginTop: 12,
    },
    input: {
        borderWidth: 1,
        borderColor: '#d7d9dd',
        borderRadius: 8,
        height: 48,
        paddingHorizontal: 12,
        fontSize: 14,
        color: '#1d1f25',
        backgroundColor: '#ffffff',
    },
    inputButton: {
        justifyContent: 'center',
    },
    inputValue: {
        fontSize: 14,
        color: '#1d1f25',
    },
    inputPlaceholder: {
        fontSize: 14,
        color: '#9aa0a8',
    },
    multiline: {
        minHeight: 100,
        textAlignVertical: 'top',
        paddingTop: 10,
    },
    row: {
        flexDirection: 'row',
        gap: 12,
    },
    half: {
        flex: 1,
    },
    choiceButton: {
        flex: 1,
        borderWidth: 1,
        borderColor: '#d7d9dd',
        borderRadius: 8,
        height: 48,
        alignItems: 'center',
        justifyContent: 'center',
        flexDirection: 'row',
        gap: 8,
        backgroundColor: '#f7f8fa',
        marginTop: 8,
    },
    choicePositiveSelected: {
        borderColor: '#5f9d67',
        backgroundColor: '#e3f2e5',
    },
    choiceNegativeSelected: {
        borderColor: '#cc6e7c',
        backgroundColor: '#f8e4e7',
    },
    choiceDot: {
        width: 10,
        height: 10,
        borderRadius: 5,
    },
    dotPositive: {
        backgroundColor: '#5f9d67',
    },
    dotNegative: {
        backgroundColor: '#cc6e7c',
    },
    choiceText: {
        fontSize: 14,
        fontWeight: '700',
        color: '#1d1f25',
    },
    footer: {
        marginTop: 'auto',
        paddingBottom: 12,
    },
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.35)',
        justifyContent: 'center',
        paddingHorizontal: 24,
    },
    modalCard: {
        backgroundColor: '#ffffff',
        borderRadius: 12,
        padding: 12,
    },
    modalHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 6,
        paddingBottom: 8,
    },
    modalActionText: {
        color: '#2d2f36',
        fontSize: 14,
        fontWeight: '700',
    },
    modalTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: '#27292f',
        textAlign: 'center',
        lineHeight: 24,
    },
    modalDescription: {
        fontSize: 14,
        color: '#2d2f36',
        textAlign: 'center',
    },
    button: {
        backgroundColor: '#0e2864',
        borderRadius: 10,
        height: 56,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 15,
        marginBottom: 24,
    }
});

