import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
    screen: {
        flex: 1,
        backgroundColor: '#f3f3f5',
        padding: 24,
        justifyContent: 'space-between',
    },
    content: {
        backgroundColor: '#ffffff',
        borderRadius: 12,
        padding: 20,
        gap: 12,
    },
    title: {
        fontSize: 26,
        fontWeight: '700',
        color: '#1f2025',
    },
    description: {
        fontSize: 16,
        color: '#3d3f46',
    },
    label: {
        marginTop: 8,
        fontSize: 14,
        fontWeight: '700',
        color: '#2a2d33',
    },
    value: {
        fontSize: 16,
        color: '#3a3c44',
    },
    badge: {
        marginTop: 4,
        backgroundColor: '#eef0f2',
        borderRadius: 999,
        paddingVertical: 8,
        paddingHorizontal: 12,
        flexDirection: 'row',
        alignItems: 'center',
        alignSelf: 'flex-start',
        gap: 8,
    },
    badgeDot: {
        width: 10,
        height: 10,
        borderRadius: 5,
    },
    dotPositive: {
        backgroundColor: '#8bc98f',
    },
    dotNegative: {
        backgroundColor: '#df7f89',
    },
    badgeText: {
        fontSize: 14,
        color: '#2f3238',
    },
    actions: {
        gap: 10,
    },
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.35)',
        justifyContent: 'center',
        padding: 24,
    },
    modalCard: {
        backgroundColor: '#ffffff',
        borderRadius: 10,
        padding: 20,
        gap: 16,
    },
    modalTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: '#27292f',
        textAlign: 'center',
        lineHeight: 24,
    },
    modalActions: {
        flexDirection: 'row',
        gap: 10,
    },
    modalCancel: {
        flex: 1,
        height: 44,
        borderRadius: 6,
        borderWidth: 1,
        borderColor: '#2d2f36',
        justifyContent: 'center',
        alignItems: 'center',
    },
    modalCancelText: {
        color: '#2d2f36',
        fontWeight: '700',
        fontSize: 14,
    },
    modalDelete: {
        flex: 1,
        height: 44,
        borderRadius: 6,
        backgroundColor: '#2d2f36',
        justifyContent: 'center',
        alignItems: 'center',
    },
    modalDeleteText: {
        color: '#ffffff',
        fontWeight: '700',
        fontSize: 14,
    },
});
