// Dados dos treinos "Start sofrência"
const treinoData = {
    titulo: "Start sofrência",
    subtitulo: "Treino Semanal - Hipertrofia e Força",
    duracao: "45-55 minutos por sessão",
    
    // Treino Masculino - Hipertrofia e Força
    masculino: {
        titulo: "Treino Masculino",
        subtitulo: "Hipertrofia e Força",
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
                    { nome: "Puxada frontal", series: 4, repeticoes: "8-10", descanso: 90 },
                    { nome: "Remada curvada com barra", series: 4, repeticoes: "10-12", descanso: 75 },
                    { nome: "Remada unilateral com halter", series: 3, repeticoes: "12 cada braço", descanso: 60 },
                    { nome: "Puxada triângulo", series: 3, repeticoes: "10-12", descanso: 75 },
                    { nome: "Remada baixa", series: 3, repeticoes: "12-15", descanso: 60 },
                    { nome: "Pullover", series: 3, repeticoes: "12-15", descanso: 60 },
                    { nome: "Bom dia", series: 3, repeticoes: "12-15", descanso: 60, grupo: "Lombar" },
                    { nome: "Hiperextensão", series: 3, repeticoes: "15-20", descanso: 45, grupo: "Lombar" }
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
                    { nome: "Supino reto com barra", series: 4, repeticoes: "8-10", descanso: 90 },
                    { nome: "Supino inclinado com halteres", series: 4, repeticoes: "10-12", descanso: 75 },
                    { nome: "Supino inclinado com barra", series: 3, repeticoes: "10-12", descanso: 75 },
                    { nome: "Mergulho paralelas", series: 3, repeticoes: "12-15", descanso: 60 },
                    { nome: "Crucifixo inclinado", series: 3, repeticoes: "12-15", descanso: 60 },
                    { nome: "Fly peck deck", series: 3, repeticoes: "12-15", descanso: 60 },
                    { nome: "Panturrilha em pé", series: 4, repeticoes: "15-20", descanso: 45, grupo: "Panturrilha" },
                    { nome: "Panturrilha sentado", series: 3, repeticoes: "15-20", descanso: 45, grupo: "Panturrilha" }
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
                    { nome: "Agachamento livre", series: 4, repeticoes: "8-10", descanso: 90 },
                    { nome: "Leg press 45°", series: 4, repeticoes: "12-15", descanso: 75 },
                    { nome: "Cadeira extensora", series: 4, repeticoes: "12-15", descanso: 60 },
                    { nome: "Agachamento búlgaro", series: 3, repeticoes: "12 cada perna", descanso: 60 },
                    { nome: "Afundo com halteres", series: 3, repeticoes: "12 cada perna", descanso: 60 },
                    { nome: "Cadeira adutora", series: 3, repeticoes: "15-20", descanso: 60 },
                    { nome: "Cadeira abdutora", series: 3, repeticoes: "15-20", descanso: 60 }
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
                    { nome: "Desenvolvimento militar", series: 4, repeticoes: "8-10", descanso: 90 },
                    { nome: "Desenvolvimento com halteres", series: 4, repeticoes: "10-12", descanso: 75 },
                    { nome: "Elevação lateral", series: 4, repeticoes: "12-15", descanso: 60 },
                    { nome: "Elevação posterior", series: 4, repeticoes: "12-15", descanso: 60 },
                    { nome: "Desenvolvimento Arnold", series: 3, repeticoes: "10-12", descanso: 60 },
                    { nome: "Elevação frontal alternada", series: 3, repeticoes: "12-15", descanso: 60 }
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
                    { nome: "Levantamento terra", series: 4, repeticoes: "8-10", descanso: 90 },
                    { nome: "Mesa flexora", series: 4, repeticoes: "12-15", descanso: 75 },
                    { nome: "Stiff com halteres", series: 4, repeticoes: "10-12", descanso: 75 },
                    { nome: "Mesa flexora unilateral", series: 3, repeticoes: "12 cada perna", descanso: 60 },
                    { nome: "Elevação pélvica", series: 4, repeticoes: "15-20", descanso: 60 },
                    { nome: "Cadeira adutora", series: 3, repeticoes: "15-20", descanso: 60 },
                    { nome: "Cadeira abdutora", series: 3, repeticoes: "15-20", descanso: 60 }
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
                    { nome: "Canivete", series: 4, repeticoes: "15-20", descanso: 60 },
                    { nome: "Remador unilateral", series: 4, repeticoes: "12 cada lado", descanso: 60 },
                    { nome: "Prancha", series: 3, repeticoes: "45-60s", descanso: 60 },
                    { nome: "Abdução de quadril lateral", series: 3, repeticoes: "15 cada lado", descanso: 45 },
                    { nome: "Russian twist", series: 3, repeticoes: "20", descanso: 45 },
                    { nome: "Mountain climber", series: 3, repeticoes: "30s", descanso: 45 },
                    { nome: "Dead bug", series: 3, repeticoes: "10 cada lado", descanso: 45 }
                ]
            }
        }
    },

    // Treino Feminino - Emagrecimento e Fortalecimento
    feminino: {
        titulo: "Treino Feminino",
        subtitulo: "Emagrecimento e Fortalecimento",
        dias: {
            segunda: {
                nome: "SEGUNDA-FEIRA",
                grupo: "Inferior (Glúteos e Posterior)",
                cardio: {
                    duracao: "5-7 min",
                    exercicio: "Esteira, bicicleta ou pular corda"
                },
                aquecimento: {
                    duracao: "5 min",
                    exercicios: [
                        "Mobilidade de quadril",
                        "Glute bridge leve"
                    ]
                },
                exercicios: [
                    { nome: "Agachamento livre", series: 3, repeticoes: "12-15", descanso: 60 },
                    { nome: "Elevação pélvica", series: 3, repeticoes: "15-20", descanso: 60 },
                    { nome: "Levantamento terra romeno", series: 3, repeticoes: "12-15", descanso: 60 },
                    { nome: "Afundo alternado", series: 3, repeticoes: "12 cada perna", descanso: 60 },
                    { nome: "Cadeira adutora", series: 3, repeticoes: "15-20", descanso: 45 },
                    { nome: "Cadeira abdutora", series: 3, repeticoes: "15-20", descanso: 45 }
                ],
                alongamento: {
                    duracao: "5 min",
                    exercicios: [
                        "Alongamento de glúteos",
                        "Alongamento de posterior de coxa",
                        "Alongamento de quadríceps"
                    ]
                }
            },
            terca: {
                nome: "TERÇA-FEIRA",
                grupo: "Superior (Costas e Postura)",
                cardio: {
                    duracao: "5-7 min",
                    exercicio: "Esteira, bicicleta ou pular corda"
                },
                aquecimento: {
                    duracao: "5 min",
                    exercicios: [
                        "Rotação de ombros",
                        "Mobilidade de coluna"
                    ]
                },
                exercicios: [
                    { nome: "Puxada alta", series: 3, repeticoes: "12-15", descanso: 60 },
                    { nome: "Remada curvada com barra", series: 3, repeticoes: "12-15", descanso: 60 },
                    { nome: "Remada unilateral com halter", series: 3, repeticoes: "12 cada lado", descanso: 60 },
                    { nome: "Puxada triângulo", series: 3, repeticoes: "12-15", descanso: 60 },
                    { nome: "Rosca inversa (barra)", series: 3, repeticoes: "12-15", descanso: 45 },
                    { nome: "Encolhimento de ombros", series: 3, repeticoes: "15-20", descanso: 45 }
                ],
                alongamento: {
                    duracao: "5 min",
                    exercicios: [
                        "Alongamento de costas",
                        "Alongamento de ombros",
                        "Alongamento de peitoral"
                    ]
                }
            },
            quarta: {
                nome: "QUARTA-FEIRA",
                grupo: "Inferior (Quadríceps e Glúteos)",
                cardio: {
                    duracao: "5-7 min",
                    exercicio: "Esteira, bicicleta ou pular corda"
                },
                aquecimento: {
                    duracao: "5 min",
                    exercicios: [
                        "Agachamento livre leve",
                        "Articular joelhos"
                    ]
                },
                exercicios: [
                    { nome: "Leg press 45°", series: 3, repeticoes: "12-15", descanso: 60 },
                    { nome: "Cadeira extensora", series: 3, repeticoes: "12-15", descanso: 60 },
                    { nome: "Agachamento búlgaro", series: 3, repeticoes: "12 cada perna", descanso: 60 },
                    { nome: "Glute bridge", series: 3, repeticoes: "15-20", descanso: 60 },
                    { nome: "Cadeira adutora", series: 3, repeticoes: "15-20", descanso: 45 },
                    { nome: "Cadeira abdutora", series: 3, repeticoes: "15-20", descanso: 45 }
                ],
                alongamento: {
                    duracao: "5 min",
                    exercicios: [
                        "Alongamento de quadríceps",
                        "Alongamento de glúteos",
                        "Alongamento de adutores"
                    ]
                }
            },
            quinta: {
                nome: "QUINTA-FEIRA",
                grupo: "Superior (Peito e Postura)",
                cardio: {
                    duracao: "5-7 min",
                    exercicio: "Esteira, bicicleta ou pular corda"
                },
                aquecimento: {
                    duracao: "5 min",
                    exercicios: [
                        "Rotação de ombros",
                        "Flexões leves"
                    ]
                },
                exercicios: [
                    { nome: "Supino inclinado com halteres", series: 3, repeticoes: "12-15", descanso: 60 },
                    { nome: "Fly peck deck", series: 3, repeticoes: "12-15", descanso: 60 },
                    { nome: "Flexão na máquina", series: 3, repeticoes: "12-15", descanso: 60 },
                    { nome: "Crucifixo inclinado", series: 3, repeticoes: "12-15", descanso: 60 },
                    { nome: "Rosca direta (barra)", series: 3, repeticoes: "12-15", descanso: 45 },
                    { nome: "Elevação lateral", series: 3, repeticoes: "12-15", descanso: 45 }
                ],
                alongamento: {
                    duracao: "5 min",
                    exercicios: [
                        "Alongamento de peitoral",
                        "Alongamento de ombros",
                        "Alongamento de costas"
                    ]
                }
            },
            sexta: {
                nome: "SEXTA-FEIRA",
                grupo: "Abdômen e Core (Isométrico)",
                cardio: {
                    duracao: "5-7 min",
                    exercicio: "Esteira, bicicleta ou pular corda"
                },
                aquecimento: {
                    duracao: "5 min",
                    exercicios: [
                        "Mobilidade de coluna",
                        "Respiração diafragmática"
                    ]
                },
                exercicios: [
                    { nome: "Prancha frontal", series: 3, repeticoes: "30-45s", descanso: 60, grupo: "Isométrico" },
                    { nome: "Prancha lateral", series: 3, repeticoes: "20-30s cada lado", descanso: 60, grupo: "Isométrico" },
                    { nome: "Dead bug", series: 3, repeticoes: "12 cada lado", descanso: 45 },
                    { nome: "Bird dog", series: 3, repeticoes: "12 cada lado", descanso: 45 },
                    { nome: "Canivete", series: 3, repeticoes: "12-15", descanso: 45 },
                    { nome: "Mountain climber", series: 3, repeticoes: "30s", descanso: 45 }
                ],
                alongamento: {
                    duracao: "5 min",
                    exercicios: [
                        "Alongamento de abdômen",
                        "Alongamento de coluna",
                        "Respiração profunda"
                    ]
                }
            },
            sabado: {
                nome: "SÁBADO",
                grupo: "Abdômen e Core (Isométrico)",
                cardio: {
                    duracao: "5-7 min",
                    exercicio: "Esteira, bicicleta ou pular corda"
                },
                aquecimento: {
                    duracao: "5 min",
                    exercicios: [
                        "Mobilidade de coluna",
                        "Respiração diafragmática"
                    ]
                },
                exercicios: [
                    { nome: "Prancha frontal", series: 3, repeticoes: "30-45s", descanso: 60, grupo: "Isométrico" },
                    { nome: "Prancha lateral", series: 3, repeticoes: "20-30s cada lado", descanso: 60, grupo: "Isométrico" },
                    { nome: "Crunch", series: 3, repeticoes: "15-20", descanso: 45 },
                    { nome: "Abdução de quadril lateral", series: 3, repeticoes: "15 cada lado", descanso: 45 },
                    { nome: "Russian twist", series: 3, repeticoes: "20", descanso: 45 },
                    { nome: "Elevação de perna deitada", series: 3, repeticoes: "12-15", descanso: 45 }
                ],
                alongamento: {
                    duracao: "5 min",
                    exercicios: [
                        "Alongamento de abdômen",
                        "Alongamento de coluna",
                        "Alongamento de flexores de quadril"
                    ]
                }
            }
        }
    },

    // Compatibilidade com código antigo
    dias: null,
    
    getDias(tipo = 'masculino') {
        return this[tipo].dias;
    }
};

// Compatibilidade com código antigo
treinoData.dias = treinoData.masculino.dias;
