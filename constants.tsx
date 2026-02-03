
import { Category, Question } from './types';

export const INITIAL_CATEGORIES: Category[] = [
  { id: 'cat1', title: '1. Fundamentos e Ativos', maxPoints: 200, description: 'Foco na imagem da marca e cuidado com o patrimônio.' },
  { id: 'cat2', title: '2. A Execução dos 8 Passos', maxPoints: 300, description: 'Cada passo da visita vale 37.5 pontos (total 300).' },
  { id: 'cat3', title: '3. Comportamento e Estratégia', maxPoints: 500, description: 'O diferencial competitivo do vendedor.' }
];

export const INITIAL_QUESTIONS: Question[] = [
  // Categoria 1
  { id: 'q1', categoryId: 'cat1', text: 'Aparência e Higiene: Uniforme limpo, crachá, apresentação pessoal, cabelo, unhas, barba/maquiagem, calçados.', maxPoints: 50 },
  { id: 'q2', categoryId: 'cat1', text: 'Zelo pelo Veículo: Limpeza, organização do estoque/materiais PDV, condução defensiva.', maxPoints: 75 },
  { id: 'q3', categoryId: 'cat1', text: 'Cuidado com Equipamentos: Celular/Tablet sem telas quebradas, baterias carregadas, maquineta limpa.', maxPoints: 75 },
  
  // Categoria 2 (8 Passos - 300 total, 37.5 cada)
  { id: 'q4', categoryId: 'cat2', text: 'Planejamento: Roteiro organizado antecipadamente.', maxPoints: 37.5 },
  { id: 'q5', categoryId: 'cat2', text: 'Preparação: Conhece histórico e estratégia do cliente.', maxPoints: 37.5 },
  { id: 'q6', categoryId: 'cat2', text: 'Apresentação: Expos objetivo dentro da estratégia.', maxPoints: 37.5 },
  { id: 'q7', categoryId: 'cat2', text: 'Investigação: Identificou dores e analisou concorrência.', maxPoints: 37.5 },
  { id: 'q8', categoryId: 'cat2', text: 'Merchandising: Aplicou/renovou material no PDV.', maxPoints: 37.5 },
  { id: 'q9', categoryId: 'cat2', text: 'Oferta: Produto no melhor lugar e argumento de valor.', maxPoints: 37.5 },
  { id: 'q10', categoryId: 'cat2', text: 'Fechamento: Venda engatilhada para próxima visita.', maxPoints: 37.5 },
  { id: 'q11', categoryId: 'cat2', text: 'Acompanhamento: Acompanhou desfecho no cliente.', maxPoints: 37.5 },

  // Categoria 3
  { id: 'q12', categoryId: 'cat3', text: 'Políticas Comerciais: Respeita prazos, descontos, limites de crédito e horários.', maxPoints: 200 },
  { id: 'q13', categoryId: 'cat3', text: 'Relacionamento 360º: Trata cliente com respeito; comunicação efetiva com suporte/televendas.', maxPoints: 200 },
  { id: 'q14', categoryId: 'cat3', text: 'Gestão de Indicadores: Acompanha meta diariamente e discute estratégias.', maxPoints: 100 }
];
