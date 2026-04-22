export type Meal = {
    id: string;
    name: string;
    description: string;
    date: string;
    time: string;
    inDiet: boolean;
};

export type RootStackParamList = {
    Home: undefined;
    Estatisticas: { percent: number };
    NovaDieta: undefined;
    Feedback: { inDiet: boolean };
    Refeicao: { meal: Meal };
    EditarRefeicao: { meal: Meal };
};
