// Dados do treino "Start sofrência"
const treinoData = {
    titulo: "Start sofrência",
    subtitulo: "Treino Semanal - Hipertrofia e Força",
    duracao: "45-55 minutos por sessão",
    dias: {
        segunda: {
            nome: "SEGUNDA-FEIRA",
            grupo: "Costas e Lombar",
            aquecimento: {
                duracao: "5 min",
                exercicios: [
                    "Puxada alta leve",
                    "Mobilidade de coluna"
                ]
            },
            exercicios: [
                {
                    nome: "Puxada frontal",
                    series: 4,
                    repeticoes: "8-10",
                    descanso: 90
                },
                {
                    nome: "Remada curvada com barra",
                    series: 4,
                    repeticoes: "10-12",
                    descanso: 75
                },
                {
                    nome: "Remada unilateral com halter",
                    series: 3,
                    repeticoes: "12 cada braço",
                    descanso: 60
                },
                {
                    nome: "Puxada triângulo",
                    series: 3,
                    repeticoes: "10-12",
                    descanso: 75
                },
                {
                    nome: "Remada baixa",
                    series: 3,
                    repeticoes: "12-15",
                    descanso: 60
                },
                {
                    nome: "Pullover",
                    series: 3,
                    repeticoes: "12-15",
                    descanso: 60
                },
                {
                    nome: "Bom dia",
                    series: 3,
                    repeticoes: "12-15",
                    descanso: 60,
                    grupo: "Lombar"
                },
                {
                    nome: "Hiperextensão",
                    series: 3,
                    repeticoes: "15-20",
                    descanso: 45,
                    grupo: "Lombar"
                }
            ]
        },
        terca: {
            nome: "TERÇA-FEIRA",
            grupo: "Peito e Panturrilha",
            aquecimento: {
                duracao: "5 min",
                exercicios: [
                    "Articular ombros e punhos",
                    "Flexões leves"
                ]
            },
            exercicios: [
                {
                    nome: "Supino reto com barra",
                    series: 4,
                    repeticoes: "8-10",
                    descanso: 90
                },
                {
                    nome: "Supino inclinado com halteres",
                    series: 4,
                    repeticoes: "10-12",
                    descanso: 75
                },
                {
                    nome: "Supino inclinado com barra",
                    series: 3,
                    repeticoes: "10-12",
                    descanso: 75
                },
                {
                    nome: "Mergulho paralelas",
                    series: 3,
                    repeticoes: "12-15",
                    descanso: 60
                },
                {
                    nome: "Crucifixo inclinado",
                    series: 3,
                    repeticoes: "12-15",
                    descanso: 60
                },
                {
                    nome: "Fly peck deck",
                    series: 3,
                    repeticoes: "12-15",
                    descanso: 60
                },
                {
                    nome: "Panturrilha em pé",
                    series: 4,
                    repeticoes: "15-20",
                    descanso: 45,
                    grupo: "Panturrilha"
                },
                {
                    nome: "Panturrilha sentado",
                    series: 3,
                    repeticoes: "15-20",
                    descanso: 45,
                    grupo: "Panturrilha"
                }
            ]
        },
        quarta: {
            nome: "QUARTA-FEIRA",
            grupo: "Pernas (Quadríceps e Glúteos)",
            aquecimento: {
                duracao: "5 min",
                exercicios: [
                    "Agachamento livre",
                    "Articular joelhos e quadris"
                ]
            },
            exercicios: [
                {
                    nome: "Agachamento livre",
                    series: 4,
                    repeticoes: "8-10",
                    descanso: 90
                },
                {
                    nome: "Leg press 45°",
                    series: 4,
                    repeticoes: "12-15",
                    descanso: 75
                },
                {
                    nome: "Cadeira extensora",
                    series: 4,
                    repeticoes: "12-15",
                    descanso: 60
                },
                {
                    nome: "Agachamento búlgaro",
                    series: 3,
                    repeticoes: "12 cada perna",
                    descanso: 60
                },
                {
                    nome: "Afundo com halteres",
                    series: 3,
                    repeticoes: "12 cada perna",
                    descanso: 60
                },
                {
                    nome: "Cadeira adutora",
                    series: 3,
                    repeticoes: "15-20",
                    descanso: 60
                },
                {
                    nome: "Cadeira abdutora",
                    series: 3,
                    repeticoes: "15-20",
                    descanso: 60
                }
            ]
        },
        quinta: {
            nome: "QUINTA-FEIRA",
            grupo: "Ombros",
            aquecimento: {
                duracao: "5 min",
                exercicios: [
                    "Rotação de ombros",
                    "Elevações laterais leves"
                ]
            },
            exercicios: [
                {
                    nome: "Desenvolvimento militar",
                    series: 4,
                    repeticoes: "8-10",
                    descanso: 90
                },
                {
                    nome: "Desenvolvimento com halteres",
                    series: 4,
                    repeticoes: "10-12",
                    descanso: 75
                },
                {
                    nome: "Elevação lateral",
                    series: 4,
                    repeticoes: "12-15",
                    descanso: 60
                },
                {
                    nome: "Elevação posterior",
                    series: 4,
                    repeticoes: "12-15",
                    descanso: 60
                },
                {
                    nome: "Desenvolvimento Arnold",
                    series: 3,
                    repeticoes: "10-12",
                    descanso: 60
                },
                {
                    nome: "Elevação frontal alternada",
                    series: 3,
                    repeticoes: "12-15",
                    descanso: 60
                }
            ]
        },
        sexta: {
            nome: "SEXTA-FEIRA",
            grupo: "Pernas (Posterior e Glúteos)",
            aquecimento: {
                duracao: "5 min",
                exercicios: [
                    "Terra sumo leve",
                    "Mobilidade de quadril"
                ]
            },
            exercicios: [
                {
                    nome: "Levantamento terra",
                    series: 4,
                    repeticoes: "8-10",
                    descanso: 90
                },
                {
                    nome: "Mesa flexora",
                    series: 4,
                    repeticoes: "12-15",
                    descanso: 75
                },
                {
                    nome: "Stiff com halteres",
                    series: 4,
                    repeticoes: "10-12",
                    descanso: 75
                },
                {
                    nome: "Mesa flexora unilateral",
                    series: 3,
                    repeticoes: "12 cada perna",
                    descanso: 60
                },
                {
                    nome: "Elevação pélvica",
                    series: 4,
                    repeticoes: "15-20",
                    descanso: 60
                },
                {
                    nome: "Cadeira adutora",
                    series: 3,
                    repeticoes: "15-20",
                    descanso: 60
                },
                {
                    nome: "Cadeira abdutora",
                    series: 3,
                    repeticoes: "15-20",
                    descanso: 60
                }
            ]
        },
        sabado: {
            nome: "SÁBADO",
            grupo: "Abdômen e Core",
            aquecimento: {
                duracao: "5 min",
                exercicios: [
                    "Mobilidade de coluna",
                    "Prancha leve"
                ]
            },
            exercicios: [
                {
                    nome: "Canivete",
                    series: 4,
                    repeticoes: "15-20",
                    descanso: 60
                },
                {
                    nome: "Remador unilateral",
                    series: 4,
                    repeticoes: "12 cada lado",
                    descanso: 60
                },
                {
                    nome: "Prancha",
                    series: 3,
                    repeticoes: "45-60s",
                    descanso: 60
                },
                {
                    nome: "Abdução de quadril lateral",
                    series: 3,
                    repeticoes: "15 cada lado",
                    descanso: 45
                },
                {
                    nome: "Russian twist",
                    series: 3,
                    repeticoes: "20",
                    descanso: 45
                },
                {
                    nome: "Mountain climber",
                    series: 3,
                    repeticoes: "30s",
                    descanso: 45
                },
                {
                    nome: "Dead bug",
                    series: 3,
                    repeticoes: "10 cada lado",
                    descanso: 45
                }
            ]
        }
    }
};

