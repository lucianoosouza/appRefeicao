import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from './src/sreens/home';
import EstatisticasScreen from './src/sreens/estatisticas';
import NovaDietaScreen from './src/sreens/novadieta';
import FeedbackScreen from './src/sreens/feedback';
import RefeicaoScreen from './src/sreens/refeicao';
import EditarRefeicaoScreen from './src/sreens/editarrefeicao';
import { MealsProvider } from './src/sreens/mealsContext';
import type { RootStackParamList } from './src/sreens/types';

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <MealsProvider>
      <NavigationContainer>
        <Stack.Navigator
          initialRouteName="Home"
          screenOptions={{
            headerTitleAlign: 'center',
          }}      >
          <Stack.Screen name="Home" component={HomeScreen} options={{ headerShown: false }} />
          <Stack.Screen name="Estatisticas" component={EstatisticasScreen} options={{ title: 'Estatísticas' }} />
          <Stack.Screen name="NovaDieta" component={NovaDietaScreen} options={{ title: 'Nova Refeição' }} />
          <Stack.Screen name="Feedback" component={FeedbackScreen} options={{ headerShown: false }} />
          <Stack.Screen name="Refeicao" component={RefeicaoScreen} options={{ title: 'Refeição' }} />
          <Stack.Screen name="EditarRefeicao" component={EditarRefeicaoScreen} options={{ title: 'Editar Refeição' }} />
        </Stack.Navigator>
      </NavigationContainer>
    </MealsProvider>
  );
}
