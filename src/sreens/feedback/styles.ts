import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f8f8',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
    gap: 16,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    textAlign: 'center',
  },
  titlePositive: {
    color: '#4a8f4d',
  },
  titleNegative: {
    color: '#b44b54',
  },
  description: {
    fontSize: 16,
    color: '#33343a',
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 6,
  },
  illustrationWrap: {
    width: 180,
    height: 180,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    marginBottom: 10,
  },
  illustration: {
    width: 128,
    height: 128,
  },
  illustrationPositive: {
    backgroundColor: '#d9ead2',
  },
  illustrationNegative: {
    backgroundColor: '#f0d3d7',
  },
});
