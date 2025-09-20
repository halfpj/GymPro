
import { Exercise, MuscleGroup } from '../types';

export const EXERCISES: Exercise[] = [
  // Peito
  {
    id: 1,
    name: "Supino Reto com Barra",
    muscleGroup: MuscleGroup.Peito,
    image: "https://picsum.photos/seed/supino/800/600",
    instructions: [
      "Deite-se num banco reto, com os pés firmes no chão.",
      "Agarre a barra com as mãos um pouco mais afastadas que a largura dos ombros.",
      "Retire a barra do suporte e posicione-a acima do peito com os braços estendidos.",
      "Baixe a barra lentamente até tocar o meio do seu peito.",
      "Empurre a barra de volta à posição inicial de forma explosiva, contraindo o peito.",
      "Repita o movimento pelo número desejado de repetições."
    ]
  },
  {
    id: 2,
    name: "Crucifixo Inclinado com Halteres",
    muscleGroup: MuscleGroup.Peito,
    image: "https://picsum.photos/seed/crucifixo/800/600",
    instructions: [
      "Deite-se num banco inclinado (30-45 graus) com um halter em cada mão.",
      "Posicione os halteres acima do peito com as palmas das mãos viradas uma para a outra e uma ligeira flexão nos cotovelos.",
      "Baixe os halteres para os lados num movimento de arco amplo, sentindo o alongamento no peito.",
      "Quando os halteres estiverem ao nível do peito, inverta o movimento, contraindo o peito para juntar os pesos na posição inicial.",
      "Mantenha a ligeira flexão nos cotovelos durante todo o exercício."
    ]
  },
  {
    id: 3,
    name: "Flexões (Push-ups)",
    muscleGroup: MuscleGroup.Peito,
    image: "https://picsum.photos/seed/flexoes/800/600",
    instructions: [
        "Comece na posição de prancha, com as mãos um pouco mais afastadas que os ombros.",
        "Mantenha o corpo reto da cabeça aos calcanhares, ativando o core.",
        "Baixe o corpo até o peito quase tocar o chão.",
        "Empurre o corpo para cima, estendendo completamente os braços.",
        "Repita."
    ]
  },
  {
    id: 4,
    name: "Dips (Paralelas)",
    muscleGroup: MuscleGroup.Peito,
    image: "https://picsum.photos/seed/dips/800/600",
    instructions: [
        "Segure as barras paralelas com os braços estendidos.",
        "Incline o tronco ligeiramente para a frente para focar no peito.",
        "Baixe o corpo dobrando os cotovelos até sentir um bom alongamento no peito.",
        "Empurre para cima de volta à posição inicial."
    ]
  },

  // Costas
  {
    id: 5,
    name: "Barra Fixa (Pull-ups)",
    muscleGroup: MuscleGroup.Costas,
    image: "https://picsum.photos/seed/pullups/800/600",
    instructions: [
      "Agarre a barra com uma pegada pronada (palmas para a frente), mais larga que os ombros.",
      "Pendure-se na barra com os braços totalmente estendidos.",
      "Puxe o corpo para cima, liderando com o peito, até que o queixo passe a barra.",
      "Concentre-se em usar os músculos das costas para puxar.",
      "Baixe o corpo de forma controlada até à posição inicial.",
      "Para iniciantes, use uma máquina de assistência ou bandas elásticas."
    ]
  },
  {
    id: 6,
    name: "Remada Curvada com Barra",
    muscleGroup: MuscleGroup.Costas,
    image: "https://picsum.photos/seed/remada/800/600",
    instructions: [
      "Fique de pé com os pés na largura dos ombros, segurando uma barra com pegada pronada.",
      "Dobre os joelhos ligeiramente e incline o tronco para a frente a partir das ancas, mantendo as costas retas.",
      "A barra deve ficar pendurada em frente às suas canelas.",
      "Puxe a barra em direção à parte inferior do abdómen, apertando as omoplatas juntas.",
      "Baixe a barra de forma controlada até à posição inicial.",
    ]
  },
  {
    id: 7,
    name: "Peso Morto (Deadlift)",
    muscleGroup: MuscleGroup.Costas,
    image: "https://picsum.photos/seed/deadlift/800/600",
    instructions: [
        "Aproxime-se da barra para que ela passe por cima do meio dos seus pés.",
        "Agache-se e agarre a barra com as mãos na largura dos ombros.",
        "Mantenha o peito para cima e as costas retas.",
        "Levante a barra empurrando o chão com os pés, mantendo-a perto do corpo.",
        "Estenda completamente as ancas e os joelhos no topo.",
        "Baixe a barra de forma controlada, revertendo o movimento."
    ]
  },

  // Pernas
  {
    id: 8,
    name: "Agachamento Livre (Squat)",
    muscleGroup: MuscleGroup.Pernas,
    image: "https://picsum.photos/seed/squat/800/600",
    instructions: [
      "Posicione uma barra nas costas, sobre os trapézios.",
      "Fique de pé com os pés na largura dos ombros, com os dedos dos pés ligeiramente para fora.",
      "Mantenha o peito para cima e o core ativado.",
      "Desça como se estivesse a sentar-se numa cadeira, mantendo as costas retas.",
      "Continue a descer até que as coxas estejam pelo menos paralelas ao chão.",
      "Empurre através dos calcanhares para voltar à posição inicial."
    ]
  },
  {
    id: 9,
    name: "Leg Press",
    muscleGroup: MuscleGroup.Pernas,
    image: "https://picsum.photos/seed/legpress/800/600",
    instructions: [
      "Sente-se na máquina com as costas e a cabeça apoiadas confortavelmente.",
      "Coloque os pés na plataforma na largura dos ombros.",
      "Empurre a plataforma para estender completamente as pernas, mas sem bloquear os joelhos.",
      "Destrave os suportes de segurança.",
      "Baixe a plataforma lentamente, dobrando os joelhos, até formar um ângulo de 90 graus.",
      "Empurre a plataforma de volta à posição inicial."
    ]
  },
  {
    id: 10,
    name: "Hip Thrust",
    muscleGroup: MuscleGroup.Pernas,
    image: "https://picsum.photos/seed/hipthrust/800/600",
    instructions: [
        "Sente-se no chão com a parte superior das costas contra um banco.",
        "Coloque uma barra sobre as suas ancas (use uma almofada para conforto).",
        "Dobre os joelhos e mantenha os pés firmes no chão.",
        "Levante as ancas em direção ao teto, apertando os glúteos no topo.",
        "O seu corpo deve formar uma linha reta dos ombros aos joelhos.",
        "Baixe as ancas de forma controlada."
    ]
  },

  // Ombros
  {
    id: 11,
    name: "Desenvolvimento Militar (Overhead Press)",
    muscleGroup: MuscleGroup.Ombros,
    image: "https://picsum.photos/seed/militarypress/800/600",
    instructions: [
      "Fique de pé com os pés na largura dos ombros, segurando uma barra na altura da clavícula com as palmas para a frente.",
      "Ative o core e os glúteos para estabilidade.",
      "Empurre a barra verticalmente para cima até que os braços estejam totalmente estendidos sobre a cabeça.",
      "Mantenha a cabeça ligeiramente para trás para a barra passar.",
      "Baixe a barra de forma controlada de volta à posição inicial."
    ]
  },
  {
    id: 12,
    name: "Elevação Lateral com Halteres",
    muscleGroup: MuscleGroup.Ombros,
    image: "https://picsum.photos/seed/lateralraise/800/600",
    instructions: [
      "Fique de pé ou sentado, segurando um halter em cada mão ao lado do corpo.",
      "Mantenha uma ligeira flexão nos cotovelos.",
      "Levante os halteres para os lados até que os braços estejam paralelos ao chão.",
      "Concentre-se em levantar com os ombros, não com os braços.",
      "Baixe os halteres de forma controlada."
    ]
  },

  // Braços
  {
    id: 13,
    name: "Rosca Direta com Barra (Biceps Curl)",
    muscleGroup: MuscleGroup.Bracos,
    image: "https://picsum.photos/seed/bicepcurl/800/600",
    instructions: [
      "Fique de pé, segurando uma barra com uma pegada supinada (palmas para cima), na largura dos ombros.",
      "Mantenha os cotovelos fixos ao lado do corpo.",
      "Levante a barra em direção ao peito, contraindo os bíceps.",
      "Apenas os antebraços devem mover-se.",
      "Baixe a barra de forma controlada até à extensão completa dos braços."
    ]
  },
  {
    id: 14,
    name: "Tríceps Pulley com Corda",
    muscleGroup: MuscleGroup.Bracos,
    image: "https://picsum.photos/seed/tricep/800/600",
    instructions: [
      "Prenda uma corda a uma polia alta.",
      "Agarre a corda com as duas mãos e posicione-se de frente para a máquina.",
      "Mantenha os cotovelos fixos ao lado do corpo.",
      "Empurre a corda para baixo até que os braços estejam totalmente estendidos.",
      "No final do movimento, afaste as mãos para maximizar a contração do tríceps.",
      "Retorne lentamente à posição inicial."
    ]
  },

  // Core
  {
    id: 15,
    name: "Prancha (Plank)",
    muscleGroup: MuscleGroup.Core,
    image: "https://picsum.photos/seed/plank/800/600",
    instructions: [
      "Posicione-se com os antebraços no chão, cotovelos alinhados com os ombros.",
      "Estenda as pernas para trás, apoiando-se nos dedos dos pés.",
      "Mantenha o corpo numa linha reta da cabeça aos calcanhares.",
      "Ative o core e os glúteos para evitar que as ancas caiam.",
      "Mantenha a posição pelo tempo desejado."
    ]
  },
  {
    id: 16,
    name: "Leg Raise (Elevação de Pernas)",
    muscleGroup: MuscleGroup.Core,
    image: "https://picsum.photos/seed/legraise/800/600",
    instructions: [
      "Deite-se de costas com as pernas retas e juntas.",
      "Coloque as mãos debaixo da parte inferior das costas para apoio.",
      "Levante as pernas em direção ao teto até que fiquem perpendiculares ao chão.",
      "Mantenha as pernas o mais retas possível.",
      "Baixe as pernas lentamente, quase até tocar no chão, e repita."
    ]
  },

  // Cardio
  {
    id: 17,
    name: "Kettlebell Swing",
    muscleGroup: MuscleGroup.Cardio,
    image: "https://picsum.photos/seed/kettlebell/800/600",
    instructions: [
      "Fique de pé com os pés um pouco mais largos que os ombros, com um kettlebell no chão à sua frente.",
      "Dobre as ancas para trás e agarre o kettlebell com as duas mãos.",
      "Puxe o kettlebell para trás entre as pernas.",
      "De forma explosiva, estenda as ancas para a frente para balançar o kettlebell até à altura do peito.",
      "O movimento deve ser impulsionado pelas ancas, não pelos braços.",
      "Deixe o kettlebell balançar de volta entre as pernas e repita."
    ]
  },
  {
    id: 18,
    name: "Burpees",
    muscleGroup: MuscleGroup.Cardio,
    image: "https://picsum.photos/seed/burpee/800/600",
    instructions: [
      "Comece de pé. Agache-se e coloque as mãos no chão.",
      "Salte com os pés para trás para a posição de prancha.",
      "Faça uma flexão (opcional).",
      "Salte com os pés para a frente, perto das mãos.",
      "Salte explosivamente para cima com os braços estendidos."
    ]
  }
];
