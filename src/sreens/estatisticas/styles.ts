import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  screenPositive: {
    backgroundColor: '#dff0de',
  },
  screenNegative: {
    backgroundColor: '#f7dfdf',
  },
  headerCard: {
    paddingTop: 26,
    paddingBottom: 28,
    alignItems: 'center',
  },
  headerValue: {
    fontSize: 36,
    lineHeight: 40,
    fontWeight: '700',
    color: '#1d1f25',
  },
  headerLabel: {
    marginTop: 6,
    fontSize: 14,
    color: '#2d2f36',
  },
  content: {
    flexGrow: 1,
    backgroundColor: '#f3f3f5',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingHorizontal: 24,
    paddingTop: 28,
    paddingBottom: 32,
    gap: 12,
  },
  title: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1f2128',
    textAlign: 'center',
    marginBottom: 10,
  },
  cardNeutral: {
    backgroundColor: '#ffffff',
    borderRadius: 8,
    minHeight: 90,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 16,
    paddingVertical: 14,
    gap: 4,
  },
  row: {
    flexDirection: 'row',
    gap: 12,
  },
  cardHalf: {
    flex: 1,
    borderRadius: 8,
    minHeight: 105,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 10,
    paddingVertical: 14,
    gap: 4,
  },
  cardPositive: {
    backgroundColor: '#e7f2df',
  },
  cardNegative: {
    backgroundColor: '#f5e0e1',
  },
  cardValue: {
    fontSize: 30,
    lineHeight: 34,
    fontWeight: '700',
    color: '#1d1f25',
    textAlign: 'center',
  },
  cardLabel: {
    fontSize: 14,
    color: '#34363d',
    textAlign: 'center',
    lineHeight: 19,
  },
});
