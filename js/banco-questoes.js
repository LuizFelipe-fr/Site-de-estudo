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
