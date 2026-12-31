const BANCO_QUESTOES = [
    {
        materia: "matematica",
        pergunta: "Qual é o valor de x na equação 2x + 6 = 14?",
        opcoes: ["2", "4", "5", "6"],
        correta: 1,
        explicacao: "2x = 14 - 6 = 8, logo x = 8 ÷ 2 = 4."
    },
    {
        materia: "matematica",
        pergunta: "Quanto é 25% de 200?",
        opcoes: ["25", "40", "50", "75"],
        correta: 2,
        explicacao: "25% equivale a 1/4. Então 200 ÷ 4 = 50."
    },
    {
        materia: "matematica",
        pergunta: "Qual é a raiz quadrada de 144?",
        opcoes: ["10", "11", "12", "13"],
        correta: 2,
        explicacao: "12 × 12 = 144, portanto a raiz quadrada de 144 é 12."
    },
    {
        materia: "matematica",
        pergunta: "Qual destes números é primo?",
        opcoes: ["21", "27", "29", "33"],
        correta: 2,
        explicacao: "29 só é divisível por 1 e por ele mesmo, logo é primo."
    },
    {
        materia: "matematica",
        pergunta: "Qual é o MMC de 6 e 8?",
        opcoes: ["12", "18", "24", "48"],
        correta: 2,
        explicacao: "Os múltiplos comuns de 6 e 8 começam em 24, o menor deles."
    },
    {
        materia: "matematica",
        pergunta: "Quanto é 7 × 8?",
        opcoes: ["54", "56", "64", "48"],
        correta: 1,
        explicacao: "7 vezes 8 é igual a 56."
    },
    {
        materia: "matematica",
        pergunta: "Quantos minutos há em 2 horas e meia?",
        opcoes: ["120", "130", "150", "180"],
        correta: 2,
        explicacao: "2 horas são 120 minutos. Somando os 30 minutos da meia hora, temos 150."
    },
    {
        materia: "matematica",
        pergunta: "Qual figura geométrica possui quatro lados iguais e quatro ângulos retos?",
        opcoes: ["Retângulo", "Losango", "Quadrado", "Trapézio"],
        correta: 2,
        explicacao: "O quadrado tem os quatro lados iguais e todos os ângulos de 90°."
    },
    {
        materia: "matematica",
        pergunta: "Um produto de R$ 80,00 recebeu desconto de 15%. Qual o valor final?",
        opcoes: ["R$ 65,00", "R$ 68,00", "R$ 70,00", "R$ 72,00"],
        correta: 1,
        explicacao: "15% de 80 é 12. Então 80 - 12 = 68 reais."
    },
    {
        materia: "matematica",
        pergunta: "Qual é o valor de 3² + 4²?",
        opcoes: ["12", "25", "49", "7"],
        correta: 1,
        explicacao: "3² = 9 e 4² = 16. Somando, 9 + 16 = 25."
    },

    {
        materia: "portugues",
        pergunta: "Qual palavra está escrita corretamente?",
        opcoes: ["Excessão", "Exeção", "Exceção", "Excessao"],
        correta: 2,
        explicacao: "A grafia correta é 'exceção', com ç e til."
    },
    {
        materia: "portugues",
        pergunta: "Assinale a frase com a concordância verbal correta.",
        opcoes: [
            "Fazem dois anos que estudo aqui.",
            "Faz dois anos que estudo aqui.",
            "Fazem dois anos que estudamos aqui.",
            "Fazes dois anos que estudo aqui."
        ],
        correta: 1,
        explicacao: "O verbo 'fazer' indicando tempo decorrido é impessoal e fica no singular: 'faz dois anos'."
    },
    {
        materia: "portugues",
        pergunta: "Qual é o antônimo de 'efêmero'?",
        opcoes: ["Passageiro", "Breve", "Duradouro", "Rápido"],
        correta: 2,
        explicacao: "'Efêmero' significa de curta duração; seu antônimo é 'duradouro'."
    },
    {
        materia: "portugues",
        pergunta: "Em 'O livro que comprei é ótimo', a palavra 'que' é um:",
        opcoes: ["Pronome relativo", "Pronome pessoal", "Advérbio", "Artigo"],
        correta: 0,
        explicacao: "'Que' retoma 'o livro' e introduz a oração, funcionando como pronome relativo."
    },
    {
        materia: "portugues",
        pergunta: "Qual alternativa apresenta uma palavra proparoxítona?",
        opcoes: ["Caju", "Sofá", "Lâmpada", "Café"],
        correta: 2,
        explicacao: "'Lâmpada' tem a sílaba tônica na antepenúltima sílaba, sendo proparoxítona."
    },
    {
        materia: "portugues",
        pergunta: "Qual é o plural de 'cidadão'?",
        opcoes: ["Cidadões", "Cidadãos", "Cidadães", "Cidadans"],
        correta: 1,
        explicacao: "O plural de 'cidadão' é 'cidadãos'."
    },
    {
        materia: "portugues",
        pergunta: "Na frase 'Ela chegou atrasada', a palavra 'atrasada' é:",
        opcoes: ["Substantivo", "Adjetivo", "Verbo", "Advérbio"],
        correta: 1,
        explicacao: "'Atrasada' caracteriza 'ela', funcionando como adjetivo."
    },
    {
        materia: "portugues",
        pergunta: "Qual opção usa a crase corretamente?",
        opcoes: [
            "Vou à escola.",
            "Vou à pé.",
            "Refiro-me à você.",
            "Cheguei à casa cedo."
        ],
        correta: 0,
        explicacao: "A crase ocorre em 'à escola' pela fusão da preposição 'a' com o artigo 'a'."
    },

    {
        materia: "ciencias",
        pergunta: "Qual é a função principal da fotossíntese?",
        opcoes: [
            "Absorver água do solo",
            "Produzir alimento para a planta",
            "Eliminar gás carbônico",
            "Resfriar a planta"
        ],
        correta: 1,
        explicacao: "Na fotossíntese a planta produz glicose, seu alimento, liberando oxigênio."
    },
    {
        materia: "ciencias",
        pergunta: "Qual planeta é conhecido como planeta vermelho?",
        opcoes: ["Terra", "Marte", "Júpiter", "Vênus"],
        correta: 1,
        explicacao: "Marte é chamado de planeta vermelho pela presença de óxido de ferro em sua superfície."
    },
    {
        materia: "ciencias",
        pergunta: "Qual é o maior planeta do Sistema Solar?",
        opcoes: ["Terra", "Marte", "Júpiter", "Saturno"],
        correta: 2,
        explicacao: "Júpiter é o maior planeta do Sistema Solar."
    },
    {
        materia: "ciencias",
        pergunta: "Qual gás os seres humanos liberam na respiração?",
        opcoes: ["Oxigênio", "Hidrogênio", "Gás carbônico", "Nitrogênio"],
        correta: 2,
        explicacao: "Na respiração liberamos gás carbônico (CO₂) e absorvemos oxigênio."
    },
    {
        materia: "ciencias",
        pergunta: "Qual órgão é responsável por bombear o sangue pelo corpo?",
        opcoes: ["Pulmão", "Fígado", "Coração", "Rim"],
        correta: 2,
        explicacao: "O coração bombeia o sangue para todo o organismo."
    },
    {
        materia: "ciencias",
        pergunta: "A energia solar é uma fonte de energia:",
        opcoes: ["Não renovável", "Renovável", "Fóssil", "Nuclear"],
        correta: 1,
        explicacao: "A energia solar é renovável, pois o Sol é uma fonte praticamente inesgotável."
    },

    {
        materia: "geral",
        pergunta: "Qual é a capital do Brasil?",
        opcoes: ["Rio de Janeiro", "Brasília", "São Paulo", "Salvador"],
        correta: 1,
        explicacao: "Brasília é a capital federal do Brasil desde 1960."
    },
    {
        materia: "geral",
        pergunta: "Em que continente fica o Egito?",
        opcoes: ["Ásia", "Europa", "África", "Oceania"],
        correta: 2,
        explicacao: "O Egito está localizado no nordeste do continente africano."
    },
    {
        materia: "geral",
        pergunta: "Quem proclamou a Independência do Brasil em 1822?",
        opcoes: ["Dom Pedro II", "Dom Pedro I", "Tiradentes", "Marechal Deodoro"],
        correta: 1,
        explicacao: "Dom Pedro I proclamou a Independência do Brasil em 7 de setembro de 1822."
    },
    {
        materia: "geral",
        pergunta: "Qual é o rio mais extenso do Brasil?",
        opcoes: ["Rio São Francisco", "Rio Tietê", "Rio Amazonas", "Rio Paraná"],
        correta: 2,
        explicacao: "O Rio Amazonas é o mais extenso e volumoso do Brasil."
    },
    {
        materia: "geral",
        pergunta: "Qual documento de 1988 é a atual lei máxima do Brasil?",
        opcoes: [
            "Código Civil",
            "Constituição Federal",
            "Lei Áurea",
            "Consolidação das Leis do Trabalho"
        ],
        correta: 1,
        explicacao: "A Constituição Federal de 1988 é a lei máxima que organiza o Estado brasileiro."
    },
    {
        materia: "geral",
        pergunta: "Quantos estados compõem a Federação brasileira?",
        opcoes: ["24", "25", "26", "27"],
        correta: 2,
        explicacao: "O Brasil possui 26 estados, além do Distrito Federal."
    },
    {
        materia: "geral",
        pergunta: "Qual é o idioma oficial do Brasil?",
        opcoes: ["Espanhol", "Português", "Inglês", "Tupi"],
        correta: 1,
        explicacao: "O idioma oficial do Brasil é o português."
    },
    {
        materia: "geral",
        pergunta: "O que o termo 'sustentabilidade' procura equilibrar?",
        opcoes: [
            "Apenas o lucro das empresas",
            "Meio ambiente, sociedade e economia",
            "Somente o consumo",
            "Apenas a tecnologia"
        ],
        correta: 1,
        explicacao: "Sustentabilidade busca equilibrar os aspectos ambiental, social e econômico."
    },
    {
        materia: "matematica",
        pergunta: "Um ônibus percorre 240 km em 3 horas. Qual é a velocidade média?",
        opcoes: ["60 km/h", "70 km/h", "80 km/h", "90 km/h"],
        correta: 2,
        explicacao: "Velocidade média é distância dividida por tempo: 240 ÷ 3 = 80 km/h."
    },
    {
        materia: "matematica",
        pergunta: "Qual é a área de um triângulo de base 10 cm e altura 6 cm?",
        opcoes: ["30 cm²", "60 cm²", "16 cm²", "32 cm²"],
        correta: 0,
        explicacao: "Área do triângulo = base × altura ÷ 2 = 10 × 6 ÷ 2 = 30 cm²."
    },
    {
        materia: "matematica",
        pergunta: "Se 4 cadernos custam R$ 36,00, quanto custam 7 cadernos iguais?",
        opcoes: ["R$ 54,00", "R$ 56,00", "R$ 60,00", "R$ 63,00"],
        correta: 3,
        explicacao: "Cada caderno custa 36 ÷ 4 = R$ 9,00. Então 7 × 9 = R$ 63,00."
    },
    {
        materia: "matematica",
        pergunta: "Quais são as raízes da equação x² - 5x + 6 = 0?",
        opcoes: ["1 e 6", "2 e 3", "-2 e -3", "-1 e -6"],
        correta: 1,
        explicacao: "A soma das raízes é 5 e o produto é 6. Os números são 2 e 3."
    },
    {
        materia: "matematica",
        pergunta: "Lançando um dado comum, qual é a probabilidade de sair um número maior que 4?",
        opcoes: ["1/6", "1/2", "1/3", "2/3"],
        correta: 2,
        explicacao: "Os casos favoráveis são 5 e 6, ou seja, 2 em 6, que é igual a 1/3."
    },
    {
        materia: "matematica",
        pergunta: "Qual é a média aritmética de 6, 7, 8 e 9?",
        opcoes: ["7", "7,5", "8", "8,5"],
        correta: 1,
        explicacao: "A soma é 30. Dividindo por 4 valores, a média é 7,5."
    },
    {
        materia: "matematica",
        pergunta: "Quanto é 3/4 + 1/8?",
        opcoes: ["4/12", "1/2", "5/8", "7/8"],
        correta: 3,
        explicacao: "3/4 é igual a 6/8. Somando 1/8, o resultado é 7/8."
    },
    {
        materia: "matematica",
        pergunta: "Um triângulo retângulo tem catetos de 6 cm e 8 cm. Quanto mede a hipotenusa?",
        opcoes: ["10 cm", "12 cm", "14 cm", "48 cm"],
        correta: 0,
        explicacao: "Pelo teorema de Pitágoras: 6² + 8² = 36 + 64 = 100, e a raiz de 100 é 10."
    },
    {
        materia: "matematica",
        pergunta: "Um salário de R$ 2.000,00 teve aumento de 8%. Qual é o novo valor?",
        opcoes: ["R$ 2.008,00", "R$ 2.080,00", "R$ 2.160,00", "R$ 2.800,00"],
        correta: 2,
        explicacao: "8% de 2.000 é 160. O novo salário é 2.000 + 160 = R$ 2.160,00."
    },
    {
        materia: "matematica",
        pergunta: "A soma dos ângulos internos de um triângulo é:",
        opcoes: ["90°", "180°", "270°", "360°"],
        correta: 1,
        explicacao: "Em qualquer triângulo, os três ângulos internos somam 180°."
    },
    {
        materia: "matematica",
        pergunta: "Em um mapa na escala 1:100.000, 5 cm correspondem a quantos quilômetros?",
        opcoes: ["0,5 km", "50 km", "500 km", "5 km"],
        correta: 3,
        explicacao: "Cada centímetro vale 100.000 cm, que é 1 km. Então 5 cm são 5 km."
    },
    {
        materia: "matematica",
        pergunta: "Qual é o próximo número da sequência 2, 6, 18, 54?",
        opcoes: ["72", "108", "162", "216"],
        correta: 2,
        explicacao: "Cada termo é o anterior multiplicado por 3: 54 × 3 = 162."
    },
    {
        materia: "portugues",
        pergunta: "Em 'Faz dois anos que não o vejo', o verbo 'fazer' fica no singular porque:",
        opcoes: ["indica tempo decorrido e é impessoal", "concorda com 'não'", "o sujeito é 'anos'", "está no futuro"],
        correta: 0,
        explicacao: "Quando indica tempo decorrido, 'fazer' é impessoal e fica na 3ª pessoa do singular."
    },
    {
        materia: "portugues",
        pergunta: "Qual figura de linguagem aparece em 'Já te falei isso um milhão de vezes'?",
        opcoes: ["Metáfora", "Ironia", "Hipérbole", "Eufemismo"],
        correta: 2,
        explicacao: "Hipérbole é o exagero proposital usado para dar ênfase."
    },
    {
        materia: "portugues",
        pergunta: "Em 'O vento sussurrava entre as árvores', a figura de linguagem é:",
        opcoes: ["Personificação", "Antítese", "Pleonasmo", "Onomatopeia"],
        correta: 0,
        explicacao: "Sussurrar é uma ação humana atribuída ao vento, o que caracteriza personificação."
    },
    {
        materia: "portugues",
        pergunta: "Complete: 'Não fui à festa ___ estava doente.'",
        opcoes: ["por que", "porquê", "por quê", "porque"],
        correta: 3,
        explicacao: "'Porque', junto e sem acento, introduz uma causa ou explicação."
    },
    {
        materia: "portugues",
        pergunta: "Complete: 'Ela não veio, ___ avisou que se atrasaria.'",
        opcoes: ["mais", "mas", "más", "mas também"],
        correta: 1,
        explicacao: "'Mas' indica oposição. 'Mais' indica quantidade e 'más' é o plural de 'má'."
    },
    {
        materia: "portugues",
        pergunta: "Qual frase está de acordo com a norma-padrão?",
        opcoes: ["Houveram muitos problemas.", "Haviam muitas pessoas na fila.", "Houve muitos problemas.", "Haverão novas provas."],
        correta: 2,
        explicacao: "No sentido de existir ou ocorrer, 'haver' é impessoal e fica no singular."
    },
    {
        materia: "portugues",
        pergunta: "Qual é um sinônimo de 'conciso'?",
        opcoes: ["Resumido", "Confuso", "Longo", "Duvidoso"],
        correta: 0,
        explicacao: "Conciso é o que diz o necessário em poucas palavras."
    },
    {
        materia: "portugues",
        pergunta: "Na frase 'Os alunos entregaram o trabalho', o sujeito é:",
        opcoes: ["o trabalho", "entregaram", "oculto", "Os alunos"],
        correta: 3,
        explicacao: "O sujeito é quem pratica a ação de entregar: 'Os alunos'."
    },
    {
        materia: "portugues",
        pergunta: "Qual conjunção indica conclusão?",
        opcoes: ["Embora", "Portanto", "Porém", "Caso"],
        correta: 1,
        explicacao: "'Portanto' introduz conclusão. 'Embora' é concessão, 'porém' é oposição e 'caso' é condição."
    },
    {
        materia: "portugues",
        pergunta: "Um texto que defende uma opinião com argumentos é, principalmente:",
        opcoes: ["narrativo", "descritivo", "argumentativo", "instrucional"],
        correta: 2,
        explicacao: "O texto argumentativo apresenta uma tese e a sustenta com argumentos."
    },
    {
        materia: "portugues",
        pergunta: "Quem é o autor de 'Dom Casmurro'?",
        opcoes: ["José de Alencar", "Machado de Assis", "Jorge Amado", "Graciliano Ramos"],
        correta: 1,
        explicacao: "'Dom Casmurro', publicado em 1899, é um romance de Machado de Assis."
    },
    {
        materia: "portugues",
        pergunta: "Em 'Entregaram-me o livro', o pronome 'me' está em:",
        opcoes: ["ênclise", "próclise", "mesóclise", "elipse"],
        correta: 0,
        explicacao: "Na ênclise, o pronome aparece depois do verbo."
    },
    {
        materia: "ciencias",
        pergunta: "Qual organela é a principal responsável pela produção de energia na célula?",
        opcoes: ["Ribossomo", "Lisossomo", "Mitocôndria", "Vacúolo"],
        correta: 2,
        explicacao: "A mitocôndria realiza a respiração celular e produz ATP."
    },
    {
        materia: "ciencias",
        pergunta: "Qual é o símbolo químico do sódio?",
        opcoes: ["S", "So", "Sd", "Na"],
        correta: 3,
        explicacao: "O símbolo Na vem do latim 'natrium'."
    },
    {
        materia: "ciencias",
        pergunta: "Uma solução com pH 3 é considerada:",
        opcoes: ["ácida", "neutra", "básica", "alcalina"],
        correta: 0,
        explicacao: "Valores de pH abaixo de 7, a 25 °C, indicam solução ácida."
    },
    {
        materia: "ciencias",
        pergunta: "A que temperatura a água pura ferve ao nível do mar?",
        opcoes: ["50 °C", "100 °C", "150 °C", "212 °C"],
        correta: 1,
        explicacao: "Sob pressão de 1 atm, a água pura ferve a 100 °C."
    },
    {
        materia: "ciencias",
        pergunta: "Que tipo de célula sanguínea transporta oxigênio?",
        opcoes: ["Plaquetas", "Leucócitos", "Hemácias", "Linfócitos"],
        correta: 2,
        explicacao: "As hemácias contêm hemoglobina, proteína que se liga ao oxigênio."
    },
    {
        materia: "ciencias",
        pergunta: "Qual é a unidade de força no Sistema Internacional?",
        opcoes: ["Joule", "Newton", "Watt", "Pascal"],
        correta: 1,
        explicacao: "A força é medida em newtons. Joule é energia, watt é potência e pascal é pressão."
    },
    {
        materia: "ciencias",
        pergunta: "Um corpo de 2 kg recebe força resultante de 10 N. Qual é a aceleração?",
        opcoes: ["5 m/s²", "8 m/s²", "12 m/s²", "20 m/s²"],
        correta: 0,
        explicacao: "Pela segunda lei de Newton, a = F ÷ m = 10 ÷ 2 = 5 m/s²."
    },
    {
        materia: "ciencias",
        pergunta: "Qual destas doenças é transmitida pelo mosquito Aedes aegypti?",
        opcoes: ["Malária", "Tuberculose", "Doença de Chagas", "Dengue"],
        correta: 3,
        explicacao: "O Aedes aegypti transmite dengue, zika, chikungunya e febre amarela urbana."
    },
    {
        materia: "ciencias",
        pergunta: "Em uma cadeia alimentar, as plantas são classificadas como:",
        opcoes: ["consumidores primários", "decompositores", "produtores", "consumidores secundários"],
        correta: 2,
        explicacao: "As plantas produzem o próprio alimento pela fotossíntese."
    },
    {
        materia: "ciencias",
        pergunta: "O gelo derretendo é um exemplo de:",
        opcoes: ["solidificação", "fusão", "sublimação", "condensação"],
        correta: 1,
        explicacao: "Fusão é a passagem do estado sólido para o líquido."
    },
    {
        materia: "ciencias",
        pergunta: "A molécula que guarda a informação genética dos seres vivos é:",
        opcoes: ["a glicose", "o colesterol", "a hemoglobina", "o DNA"],
        correta: 3,
        explicacao: "O DNA contém as instruções genéticas transmitidas aos descendentes."
    },
    {
        materia: "ciencias",
        pergunta: "As estações do ano acontecem principalmente por causa:",
        opcoes: ["da inclinação do eixo da Terra", "da distância entre a Terra e a Lua", "das fases da Lua", "do tamanho do Sol"],
        correta: 0,
        explicacao: "A inclinação do eixo faz cada hemisfério receber mais ou menos luz ao longo da translação."
    },
    {
        materia: "geral",
        pergunta: "Em que ano foi assinada a Lei Áurea, que aboliu a escravidão no Brasil?",
        opcoes: ["1822", "1850", "1888", "1889"],
        correta: 2,
        explicacao: "A Lei Áurea foi assinada em 13 de maio de 1888 pela princesa Isabel."
    },
    {
        materia: "geral",
        pergunta: "Qual é o maior bioma brasileiro em extensão?",
        opcoes: ["Amazônia", "Cerrado", "Caatinga", "Pampa"],
        correta: 0,
        explicacao: "A Amazônia é o maior bioma do Brasil, seguida pelo Cerrado."
    },
    {
        materia: "geral",
        pergunta: "A Revolução Industrial começou em qual país?",
        opcoes: ["França", "Alemanha", "Estados Unidos", "Inglaterra"],
        correta: 3,
        explicacao: "O processo começou na Inglaterra, na segunda metade do século XVIII."
    },
    {
        materia: "geral",
        pergunta: "Qual evento marcou o início da Revolução Francesa, em 1789?",
        opcoes: ["O Congresso de Viena", "A Queda da Bastilha", "A Batalha de Waterloo", "A coroação de Napoleão"],
        correta: 1,
        explicacao: "A tomada da prisão da Bastilha, em 14 de julho de 1789, é o marco do início da revolução."
    },
    {
        materia: "geral",
        pergunta: "A Proclamação da República no Brasil ocorreu em:",
        opcoes: ["7 de setembro de 1822", "13 de maio de 1888", "15 de novembro de 1889", "3 de outubro de 1930"],
        correta: 2,
        explicacao: "A República foi proclamada em 15 de novembro de 1889 pelo marechal Deodoro da Fonseca."
    },
    {
        materia: "geral",
        pergunta: "Qual linha imaginária divide a Terra em hemisférios Norte e Sul?",
        opcoes: ["Equador", "Greenwich", "Trópico de Câncer", "Trópico de Capricórnio"],
        correta: 0,
        explicacao: "A linha do Equador separa os hemisférios Norte e Sul. Greenwich separa Leste e Oeste."
    },
    {
        materia: "geral",
        pergunta: "Qual poder é responsável por elaborar as leis no Brasil?",
        opcoes: ["Executivo", "Judiciário", "Moderador", "Legislativo"],
        correta: 3,
        explicacao: "O Poder Legislativo elabora as leis. No nível federal, é exercido pelo Congresso Nacional."
    },
    {
        materia: "geral",
        pergunta: "O período de governo de Getúlio Vargas entre 1937 e 1945 é chamado de:",
        opcoes: ["República Velha", "Estado Novo", "Nova República", "Regência"],
        correta: 1,
        explicacao: "O Estado Novo foi o período ditatorial iniciado com o golpe de 1937."
    },
    {
        materia: "geral",
        pergunta: "A saída de pessoas do campo para morar nas cidades é chamada de:",
        opcoes: ["êxodo rural", "imigração", "conurbação", "nomadismo"],
        correta: 0,
        explicacao: "Êxodo rural é a migração do campo para a cidade."
    },
    {
        materia: "geral",
        pergunta: "Quantos são os Objetivos de Desenvolvimento Sustentável da ONU?",
        opcoes: ["10", "12", "17", "20"],
        correta: 2,
        explicacao: "A Agenda 2030 da ONU reúne 17 Objetivos de Desenvolvimento Sustentável."
    },
    {
        materia: "geral",
        pergunta: "A Guerra Fria foi marcada pela disputa entre:",
        opcoes: ["França e Inglaterra", "Alemanha e Itália", "China e Japão", "Estados Unidos e União Soviética"],
        correta: 3,
        explicacao: "Depois da Segunda Guerra, Estados Unidos e União Soviética disputaram influência mundial."
    },
    {
        materia: "matematica",
        pergunta: "Se f(x) = 3x - 5, qual é o valor de f(4)?",
        opcoes: ["2", "7", "12", "17"],
        correta: 1,
        explicacao: "f(4) = 3 × 4 - 5 = 12 - 5 = 7."
    },
    {
        materia: "matematica",
        pergunta: "Qual é o volume de uma caixa de 5 cm de comprimento, 4 cm de largura e 3 cm de altura?",
        opcoes: ["12 cm³", "47 cm³", "60 cm³", "94 cm³"],
        correta: 2,
        explicacao: "Volume = comprimento × largura × altura = 5 × 4 × 3 = 60 cm³."
    },
    {
        materia: "matematica",
        pergunta: "Um capital de R$ 1.000,00 é aplicado a juros simples de 2% ao mês. Quanto rende em 6 meses?",
        opcoes: ["R$ 120,00", "R$ 126,16", "R$ 200,00", "R$ 1.120,00"],
        correta: 0,
        explicacao: "Juros simples = 1000 × 0,02 × 6 = 120 reais."
    },
    {
        materia: "matematica",
        pergunta: "Dividindo R$ 600,00 entre duas pessoas na razão 2 para 3, quanto recebe quem fica com a maior parte?",
        opcoes: ["R$ 240,00", "R$ 300,00", "R$ 400,00", "R$ 360,00"],
        correta: 3,
        explicacao: "São 2 + 3 = 5 partes de R$ 120,00. A maior parte é 3 × 120 = 360 reais."
    },
    {
        materia: "matematica",
        pergunta: "Qual é a mediana do conjunto 3, 9, 4, 7, 12?",
        opcoes: ["4", "7", "9", "12"],
        correta: 1,
        explicacao: "Em ordem: 3, 4, 7, 9, 12. O valor do meio é 7."
    },
    {
        materia: "matematica",
        pergunta: "Com 3 camisetas e 4 calças, quantos conjuntos diferentes de uma camiseta e uma calça podem ser formados?",
        opcoes: ["7", "10", "12", "24"],
        correta: 2,
        explicacao: "Para cada uma das 3 camisetas há 4 calças: 3 × 4 = 12."
    },
    {
        materia: "matematica",
        pergunta: "Quatro pedreiros fazem um muro em 6 dias. No mesmo ritmo, em quantos dias 8 pedreiros fazem um muro igual?",
        opcoes: ["3", "4", "8", "12"],
        correta: 0,
        explicacao: "As grandezas são inversamente proporcionais: com o dobro de pedreiros, o tempo cai pela metade, 3 dias."
    },
    {
        materia: "matematica",
        pergunta: "Qual é o resultado de 2⁵ ÷ 2³?",
        opcoes: ["2", "8", "16", "4"],
        correta: 3,
        explicacao: "Na divisão de potências de mesma base, os expoentes são subtraídos: 2² = 4."
    },
    {
        materia: "portugues",
        pergunta: "Em 'Comprei maçãs, peras e uvas', a vírgula serve para:",
        opcoes: ["isolar o vocativo", "separar itens de uma enumeração", "marcar uma explicação", "separar o sujeito do verbo"],
        correta: 1,
        explicacao: "A vírgula separa os elementos de uma lista."
    },
    {
        materia: "portugues",
        pergunta: "Em 'Pedro, feche a porta', o termo 'Pedro' é:",
        opcoes: ["sujeito", "objeto direto", "aposto", "vocativo"],
        correta: 3,
        explicacao: "O vocativo é o chamamento de quem fala ao interlocutor e vem isolado por vírgula."
    },
    {
        materia: "portugues",
        pergunta: "Qual palavra é formada por prefixação?",
        opcoes: ["infeliz", "felizmente", "pedreiro", "guarda-chuva"],
        correta: 0,
        explicacao: "'Infeliz' recebe o prefixo 'in-'. 'Felizmente' e 'pedreiro' têm sufixo, e 'guarda-chuva' é composta."
    },
    {
        materia: "portugues",
        pergunta: "Complete: 'Ele se saiu ___ na prova, mas não é um ___ aluno.'",
        opcoes: ["mau, mal", "mal, mal", "mal, mau", "mau, mau"],
        correta: 2,
        explicacao: "'Mal' é o contrário de 'bem'. 'Mau' é o contrário de 'bom'."
    },
    {
        materia: "portugues",
        pergunta: "Em 'Se chover, ficaremos em casa', a palavra 'se' indica:",
        opcoes: ["causa", "condição", "tempo", "comparação"],
        correta: 1,
        explicacao: "A conjunção 'se' introduz a condição para que a outra ação aconteça."
    },
    {
        materia: "portugues",
        pergunta: "Qual figura de linguagem aparece em 'Seus olhos são duas estrelas'?",
        opcoes: ["Metáfora", "Ironia", "Onomatopeia", "Pleonasmo"],
        correta: 0,
        explicacao: "Há uma comparação implícita, sem o uso de 'como'. Isso é uma metáfora."
    },
    {
        materia: "portugues",
        pergunta: "'Os Sertões', que narra a Guerra de Canudos, foi escrito por:",
        opcoes: ["José de Alencar", "Graciliano Ramos", "Euclides da Cunha", "Lima Barreto"],
        correta: 2,
        explicacao: "Euclides da Cunha publicou 'Os Sertões' em 1902."
    },
    {
        materia: "portugues",
        pergunta: "A Semana de Arte Moderna, marco do Modernismo no Brasil, ocorreu em:",
        opcoes: ["1889", "1900", "1945", "1922"],
        correta: 3,
        explicacao: "O evento aconteceu em fevereiro de 1922, no Theatro Municipal de São Paulo."
    },
    {
        materia: "portugues",
        pergunta: "Na voz passiva, 'O aluno resolveu a questão' fica:",
        opcoes: ["O aluno tinha resolvido a questão", "A questão foi resolvida pelo aluno", "A questão resolveu o aluno", "O aluno resolverá a questão"],
        correta: 1,
        explicacao: "O objeto direto 'a questão' vira sujeito, e o verbo passa para 'foi resolvida'."
    },
    {
        materia: "portugues",
        pergunta: "Em 'Estudou muito, porém não passou', a conjunção 'porém' indica:",
        opcoes: ["oposição", "adição", "conclusão", "explicação"],
        correta: 0,
        explicacao: "'Porém' é adversativa: liga ideias que se opõem."
    },
    {
        materia: "ciencias",
        pergunta: "Qual é a fórmula química do gás carbônico?",
        opcoes: ["CO", "O₂", "CO₂", "CH₄"],
        correta: 2,
        explicacao: "O gás carbônico tem um átomo de carbono e dois de oxigênio: CO₂."
    },
    {
        materia: "ciencias",
        pergunta: "Quantos prótons tem um átomo de número atômico 11?",
        opcoes: ["11", "12", "22", "23"],
        correta: 0,
        explicacao: "O número atômico é a quantidade de prótons no núcleo."
    },
    {
        materia: "ciencias",
        pergunta: "A passagem do estado líquido para o gasoso é chamada de:",
        opcoes: ["fusão", "condensação", "solidificação", "vaporização"],
        correta: 3,
        explicacao: "Vaporização é a mudança de líquido para gás, por evaporação ou ebulição."
    },
    {
        materia: "ciencias",
        pergunta: "Um aparelho de 1.000 W ligado por 2 horas consome:",
        opcoes: ["0,5 kWh", "2 kWh", "20 kWh", "2.000 kWh"],
        correta: 1,
        explicacao: "1.000 W = 1 kW. Energia = 1 kW × 2 h = 2 kWh."
    },
    {
        materia: "ciencias",
        pergunta: "Um resistor de 10 Ω é ligado a uma tensão de 20 V. Qual é a corrente?",
        opcoes: ["0,5 A", "10 A", "2 A", "200 A"],
        correta: 2,
        explicacao: "Pela lei de Ohm, i = U ÷ R = 20 ÷ 10 = 2 A."
    },
    {
        materia: "ciencias",
        pergunta: "Em qual órgão ocorre a maior parte da absorção dos nutrientes?",
        opcoes: ["Intestino delgado", "Estômago", "Esôfago", "Intestino grosso"],
        correta: 0,
        explicacao: "As vilosidades do intestino delgado aumentam a área de absorção dos nutrientes."
    },
    {
        materia: "ciencias",
        pergunta: "As bactérias são organismos:",
        opcoes: ["eucariontes e pluricelulares", "eucariontes e unicelulares", "procariontes e pluricelulares", "procariontes e unicelulares"],
        correta: 3,
        explicacao: "Bactérias têm uma única célula, sem núcleo delimitado por membrana."
    },
    {
        materia: "ciencias",
        pergunta: "Do cruzamento Aa × Aa, qual é a probabilidade de nascer um descendente aa?",
        opcoes: ["0%", "25%", "50%", "75%"],
        correta: 1,
        explicacao: "Os resultados possíveis são AA, Aa, Aa e aa. Um em quatro é aa: 25%."
    },
    {
        materia: "ciencias",
        pergunta: "Qual camada da atmosfera concentra o ozônio que filtra raios ultravioleta?",
        opcoes: ["Troposfera", "Mesosfera", "Estratosfera", "Exosfera"],
        correta: 2,
        explicacao: "A camada de ozônio fica na estratosfera."
    },
    {
        materia: "ciencias",
        pergunta: "Qual método separa a areia da água?",
        opcoes: ["Filtração", "Destilação fracionada", "Separação magnética", "Cristalização"],
        correta: 0,
        explicacao: "O filtro retém a areia, que é sólida e não se dissolve, e deixa a água passar."
    },
    {
        materia: "ciencias",
        pergunta: "A teoria da evolução por seleção natural é associada a:",
        opcoes: ["Gregor Mendel", "Louis Pasteur", "Isaac Newton", "Charles Darwin"],
        correta: 3,
        explicacao: "Darwin publicou 'A Origem das Espécies' em 1859."
    },
    {
        materia: "ciencias",
        pergunta: "Por que se diz que as vacinas previnem doenças?",
        opcoes: ["Porque matam bactérias já instaladas", "Porque estimulam o corpo a produzir defesas", "Porque substituem os antibióticos", "Porque aumentam a glicose no sangue"],
        correta: 1,
        explicacao: "A vacina apresenta o agente, ou parte dele, ao sistema imunológico, que cria anticorpos e memória."
    },
    {
        materia: "geral",
        pergunta: "Qual região brasileira tem o maior número de estados?",
        opcoes: ["Norte", "Sudeste", "Sul", "Nordeste"],
        correta: 3,
        explicacao: "O Nordeste tem nove estados. O Norte tem sete."
    },
    {
        materia: "geral",
        pergunta: "Em que ano os portugueses chegaram ao Brasil com a frota de Pedro Álvares Cabral?",
        opcoes: ["1492", "1500", "1530", "1549"],
        correta: 1,
        explicacao: "A frota de Cabral chegou em 22 de abril de 1500."
    },
    {
        materia: "geral",
        pergunta: "A principal atividade econômica do Brasil colonial no Nordeste, nos séculos XVI e XVII, foi:",
        opcoes: ["a produção de açúcar", "o cultivo do café", "a extração de borracha", "a indústria têxtil"],
        correta: 0,
        explicacao: "Os engenhos de cana-de-açúcar foram a base da economia colonial nesse período."
    },
    {
        materia: "geral",
        pergunta: "A Inconfidência Mineira, em 1789, teve como uma de suas causas:",
        opcoes: ["a abolição da escravidão", "a chegada da família real", "a cobrança de impostos sobre o ouro", "a Guerra do Paraguai"],
        correta: 2,
        explicacao: "A ameaça da derrama, cobrança forçada dos impostos atrasados sobre o ouro, alimentou a revolta."
    },
    {
        materia: "geral",
        pergunta: "Em que período o Brasil viveu sob ditadura militar?",
        opcoes: ["1930 a 1945", "1946 a 1960", "1955 a 1974", "1964 a 1985"],
        correta: 3,
        explicacao: "O regime começou com o golpe de 1964 e terminou em 1985."
    },
    {
        materia: "geral",
        pergunta: "Qual fato é considerado o estopim da Primeira Guerra Mundial?",
        opcoes: ["O assassinato do arquiduque Francisco Ferdinando", "A invasão da Polônia", "A queda da Bastilha", "O ataque a Pearl Harbor"],
        correta: 0,
        explicacao: "O herdeiro do trono austro-húngaro foi morto em Sarajevo, em junho de 1914."
    },
    {
        materia: "geral",
        pergunta: "O clima predominante na Amazônia é:",
        opcoes: ["semiárido", "equatorial", "subtropical", "temperado"],
        correta: 1,
        explicacao: "O clima equatorial é quente e úmido, com chuvas em quase todo o ano."
    },
    {
        materia: "geral",
        pergunta: "A Caatinga é típica de qual tipo de clima?",
        opcoes: ["Polar", "Equatorial", "Semiárido", "Mediterrâneo"],
        correta: 2,
        explicacao: "A vegetação da Caatinga é adaptada à pouca chuva do semiárido nordestino."
    },
    {
        materia: "geral",
        pergunta: "Quais países fundaram o Mercosul com o Brasil, em 1991?",
        opcoes: ["Chile, Peru e Bolívia", "Argentina, Paraguai e Uruguai", "Argentina, Chile e Colômbia", "México, Paraguai e Uruguai"],
        correta: 1,
        explicacao: "O Tratado de Assunção foi assinado por Argentina, Brasil, Paraguai e Uruguai."
    },
    {
        materia: "geral",
        pergunta: "Qual oceano banha o litoral brasileiro?",
        opcoes: ["Pacífico", "Índico", "Ártico", "Atlântico"],
        correta: 3,
        explicacao: "Todo o litoral do Brasil é banhado pelo Oceano Atlântico."
    },
    {
        materia: "geral",
        pergunta: "No Brasil, o voto é obrigatório para pessoas alfabetizadas com idade:",
        opcoes: ["entre 18 e 70 anos", "entre 16 e 60 anos", "acima de 16 anos", "acima de 21 anos"],
        correta: 0,
        explicacao: "Pela Constituição, o voto é facultativo para quem tem 16 e 17 anos, mais de 70 ou não é alfabetizado."
    }
];

const MATERIAS = {
    matematica: { nome: "Matemática", icone: "📐" },
    portugues: { nome: "Português", icone: "📖" },
    ciencias: { nome: "Ciências", icone: "🔬" },
    geral: { nome: "Conhecimentos Gerais", icone: "🌍" }
};

function embaralhar(lista) {
    const copia = [...lista];
    for (let i = copia.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copia[i], copia[j]] = [copia[j], copia[i]];
    }
    return copia;
}

function questoesPorMateria(materia) {
    return BANCO_QUESTOES.filter(q => q.materia === materia);
}

function sortearQuestoes(quantidade) {
    return embaralhar(BANCO_QUESTOES).slice(0, quantidade);
}
