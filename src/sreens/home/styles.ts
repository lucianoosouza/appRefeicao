import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create
    (
        {
            screen: {
                flex: 1,
                backgroundColor: '#f3f5f5',
            },
            content: {
                paddingHorizontal: 24,
                paddingTop: 24,
                paddingBottom: 42,
            },
            topRow: {
                flexDirection: 'row',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: 28,
            },
            brand: {
                fontSize: 28,
                fontWeight: '700',
                color: '#1b1d24',
                letterSpacing: -0.5,
            },
            avatar: {
                width: 46,
                height: 46,
                borderRadius: 23,
                backgroundColor: '#f2f2f4',
                alignItems: 'center',
                justifyContent: 'center',
                overflow: 'hidden',
            },
            avatarImage: {
                width: '100%',
                height: '100%',
            },
            summaryCard: {
                borderRadius: 20,
                alignItems: 'center',
                justifyContent: 'center',
                paddingVertical: 24,
                marginBottom: 32,
                position: 'relative',
            },
            summaryPositive: {
                backgroundColor: '#e2ecd8',
            },
            summaryNegative: {
                backgroundColor: '#f4dede',
            },
            summaryValue: {
                fontSize: 42,
                lineHeight: 46,
                fontWeight: '700',
                color: '#000000',
            },
            summaryLabel: {
                fontSize: 20,
                color: '#35363b',
                marginTop: 6,
            },
            summaryArrow: {
                position: 'absolute',
                top: 12,
                right: 12,
                fontSize: 30,
                fontWeight: '700',
            },
            arrowPositive: {
                color: '#6c9955',
            },
            arrowNegative: {
                color: '#b14f59',
            },
            sectionHeader: {
                marginBottom: 12,
            },
            sectionTitle: {
                fontSize: 18,
                fontWeight: '500',
                color: '#30323a',
                marginBottom: 10,
                textAlign: 'left',
            },
            sectionCount: {
                fontSize: 18,
                fontWeight: '700',
                color: '#111319',
            },
            newMealButton: {
                backgroundColor: '#0e2864',
                borderRadius: 10,
                height: 56,
                flexDirection: 'row',
                justifyContent: 'center',
                alignItems: 'center',
                gap: 15,
                marginBottom: 24,
            },
            newMealButtonIcon: {
                color: '#ffffff',
                fontSize: 20,
                fontWeight: '600',
            },
            newMealButtonText: {
                color: '#ffffff',
                fontSize: 16,
                fontWeight: '600',
            },
            clearButton: {
                backgroundColor: '#0e2864',
                borderRadius: 10,
                height: 56,
                flexDirection: 'row',
                justifyContent: 'center',
                alignItems: 'center',
                gap: 15,
                marginBottom: 24,
            },
            clearButtonText: {
                color: '#ffffff',
                fontSize: 16,
                fontWeight: '600',
            },
            clearButtonIcon: {
                color: '#ffffff',
                fontSize: 20,
                fontWeight: '600',
            },
            dateGroup: {
                marginBottom: 22,
                gap: 10,
            },
            dateTitle: {
                fontSize: 15,
                fontWeight: '700',
                color: '#23252c',
                marginBottom: 10,
                textAlign: 'left',
            },
            mealCard: {
                height: 62,
                backgroundColor: '#f8f8f8',
                borderRadius: 8,
                borderWidth: 1,
                borderColor: '#e0e1e3',
                flexDirection: 'row',
                alignItems: 'center',
                paddingHorizontal: 14,
                gap: 10,
            },
            mealTime: {
                width: 54,
                fontSize: 14,
                fontWeight: '700',
                color: '#2a2c33',
            },
            mealDivider: {
                width: 1,
                height: 18,
                backgroundColor: '#d4d5d8',
            },
            mealTitle: {
                flex: 1,
                fontSize: 16,
                color: '#3a3d45',
            },
            mealStatus: {
                width: 14,
                height: 14,
                borderRadius: 7,
            },
            statusOn: {
                backgroundColor: '#b8d4a2',
            },
            statusOff: {
                backgroundColor: '#efb5bb',
            },
        }
    );