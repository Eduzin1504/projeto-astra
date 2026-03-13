<img src="../assets/logointeli.png">


# GDD - Game Design Document - Módulo 1 - Inteli

**_Os trechos em itálico servem apenas como guia para o preenchimento da seção. Por esse motivo, não devem fazer parte da documentação final_**

## Nome do Grupo


- <a href="https://www.linkedin.com/in/victorbarq/">Daniel Hamoui</a>
- <a href="https://www.linkedin.com/in/eduardo-izawa-maciel-64b2a0383/">Eduardo Hirohito Izawa Maciel</a>
- <a href="www.linkedin.com/in/joão-luvisotto-alckmin-2785a83a9/">João Luvisotto Alckmin</a> 
- <a href="https://www.linkedin.com/in/victorbarq/">Julia Khristina de Oliveira Silva Souza</a> 
- <a href="www.linkedin.com/in/lucas-crespo-margoni-72358a3a9">Lucas Crespo Margoni</a>
- <a href="https://www.linkedin.com/in/miguelvvinicius/">Miguel Vinícius da Silva</a> 
- <a href="https://www.linkedin.com/in/victorbarq/">Nicoly Mendes Adesanmi</a>
- <a href="www.linkedin.com/in/vitor-tadashi-m-332a373ab/">Vitor Tadashi Martins Goia</a>


## Sumário

[1. Introdução](#c1)

[2. Visão Geral do Jogo](#c2)

[3. Game Design](#c3)

[4. Desenvolvimento do jogo](#c4)

[5. Casos de Teste](#c5)

[6. Conclusões e trabalhos futuros](#c6)

[7. Referências](#c7)

[Anexos](#c8)

<br>


# <a name="c1"></a>1. Introdução (sprints 1 a 4)

## 1.1. Plano Estratégico do Projeto

### 1.1.1. Contexto da indústria (sprint 2)

O projeto de desenvolvimento de jogos educacionais acessíveis integra-se à indústria de tecnologia assistiva, um setor em expansão que busca mitigar barreiras de aprendizagem por meio da inovação digital. Nesse cenário, a iniciativa da Universidade Federal de São Paulo (Unifesp) — instituição que atua no setor de serviços com foco em educação superior e saúde — ganha relevância estratégica. Ao unir seu sólido tripé de ensino, pesquisa e assistência médica à expertise tecnológica do Inteli, a Unifesp deixa de ser apenas uma prestadora de serviços para se posicionar como um player de inovação em um nicho competitivo que demanda soluções baseadas na inclusão. Essa colaboração foca na criação de jogos interativos integrados com aparelhos Eyetrackers , atacando uma lacuna crítica do mercado:  a falta de softwares pedagógicos que sejam compatíveis com hardware acessível para crianças com baixa visão ou deficiências motoras.

#### 1.1.1.1. Cinco Forças de Porter

O modelo das 5 Forças de Porter, desenvolvido pelo professor Michael Porter[¹](#7-referências-sprint-5), consolidou-se como uma ferramenta estratégica para o diagnóstico do ambiente competitivo e a formulação de estratégias para esse setor. Ao analisar as forças que moldam a estrutura de uma indústria — Rivalidade entre Concorrentes, Poder de Negociação de Fornecedores e Clientes, Ameaça de Novos Entrantes e Substitutos —, conseguimos mapear não apenas as pressões externas, mas também os diferenciais competitivos que sustentam o valor da nossa solução. A seguir, apresentamos a aplicação desse framework ao nosso projeto, evidenciando como a integração entre a gamificação e tecnologia viabiliza a inserção e sustentabilidade do nosso projeto no mercado.

<div align="center">
Figura 1: 5 Forças de Porter<br><br>
 <img src="../assets/5ForçasDePorter.png" width="60%" alt="Título"><br>
 <sub>Fonte: Material produzido pelos autores (2026)</sub><br><br></div>

Dentre os pontos destacados na imagem, são revelados os pontos a seguir:

**Rivalidade entre os Concorrentes:**
 - O ecossistema de inovação que une saúde e educação tem crescido consideravelmente. A Unifesp compete por destaque e fundos de inovação com outras grandes universidades públicas e privadas (como USP e Unicamp), além de EdTechs e HealthTechs focadas em acessibilidade;
 - A parceria com o Inteli cria uma vantagem competitiva ágil, unindo a validação clínica, pedagógica e a autoridade científica da Unifesp com a capacidade de execução tecnológica rápida do Inteli.

**Ameaça de Produtos ou Serviços Substitutos:**
 - Os substitutos incluem o ensino tradicional sem acessibilidade ou ensino adaptado com falta de elementos de entretenimento, além das outras possibilidades de tecnologias que não são focadas para o ensino médio;
 - Diferencial: O jogo integrado ao eyetracker atua de forma inovadora ao gamificar a terapia e a aprendizagem. Ele substitui métodos muitas vezes exaustivos por uma experiência interativa, reduzindo o risco de abandono por parte das crianças.

**Ameaça de Novos Entrantes:**
  - Barreira de proteção: A principal barreira que a Unifesp impõe é a validação científica e clínica. Novos entrantes podem ter facilidade em programar um jogo, mas terão grande dificuldade em obter o rigor médico, o acesso aos pacientes (crianças com baixa visão) para testes e o embasamento pedagógico que uma instituição de saúde e ensino referência já possui.

**Poder de Negociação dos Fornecedores:**
 - Neste projeto específico, os fornecedores englobam as empresas de hardware que possuem eye trackers e fornecedores de conteúdo educacional como a universidade;
 - O maior risco é causado pela baixa oferta de eye-trackers causando um elevado preço, e a falta de opções no mercado brasileiro causando a necessidade de importação de produtos internacionais como da empresa sueca Tobii.

**Poder de Negociação dos Clientes/Usuários e Financiadores:**
 - Os "clientes" finais são as crianças com baixa visão, suas famílias, escolas e clínicas;
 - Hoje, graças a falta de oferta combinada com a urgência e necessidade do produto, entendemos que o nosso público alvo oferece baixo risco de causar pressão sobre o preço ou demanda dos nossos serviços, apenas devemos garantir a acessibilidade e qualidade.

A aplicação das 5 Forças de Porter ao nosso projeto revela um cenário estratégico favorável, consolidado pela solidez da parceria entre a Unifesp e o Inteli. A análise demonstra que a barreira de entrada, fundamentada na validação técnico-científica e no acesso qualificado aos usuários, é um ativo estratégico que nos blinda frente a competidores que possuem apenas a capacidade tecnológica, mas carecem de autoridade clínica e pedagógica. 
Embora o poder de negociação dos fornecedores de hardware represente um desafio logístico e financeiro, a escassez de soluções acessíveis e focadas no Ensino Médio coloca o projeto em uma posição de destaque singular. Em última análise, ao contornar as limitações do mercado atual e oferecer uma experiência que une gamificação, acessibilidade e embasamento científico, o projeto não apenas se torna viável, mas projeta-se como uma iniciativa disruptiva com alto potencial de escala e impacto real na educação e na vida de jovens com baixa visão.


### 1.1.2. Análise SWOT (sprint 2)


A análise SWOT foi aplicada ao projeto do jogo em parceria com a UNIFESP, considerando fatores internos e externos que podem impactar seu desenvolvimento. Ela permite avaliar o contexto estratégico em que o jogo está inserido.


<div align="center">
 Figura 2: Análise Swot<br><br>
 <img src="../assets/Análise Swot.png" width="500" alt="Título"><br>
 <sub>Fonte: Material produzido pelos autores (2026)</sub><br><br>
</div>

O projeto do jogo possui pontos fortes, como credibilidade institucional e alinhamento com educação inclusiva. Porém, enfrenta desafio como dependência de tecnologia específica. Mesmo assim, o crescimento da tecnologia educacional cria um cenário favorável para sua continuidade e expansão.


### 1.1.3. Missão / Visão / Valores (sprint 2)

**Missão:** Democratizar o ensino de física e astronomia por meio de uma experiência tecnológica inclusiva, oferecendo ferramentas lúdicas que rompam barreiras motoras e visuais, transformando o aprendizado em uma jornada de autonomia e descoberta.

**Visão:** Tornar-se uma referência em tecnologia assistiva no ambiente escolar, liderando a transformação de matérias complexas em conteúdos acessíveis e envolventes, consolidando a ideia de que o estudo lúdico pertence a todos, independentemente de suas limitações físicas.

**Valores:** Atuar com empatia no design, rigor científico na física, inconformismo diante da exclusão educacional e simplicidade na interface, prezando sempre pela ética na inclusão e pela transparência no processo de aprendizagem.

### 1.1.4. Proposta de Valor (sprint 4)

*Posicione aqui o canvas de proposta de valor. Descreva os aspectos essenciais para a criação de valor da ideia do produto com o objetivo de ajudar a entender melhor a realidade do cliente e entregar uma solução que está alinhado com o que ele espera.*

### 1.1.5. Descrição da Solução Desenvolvida (sprint 4)

*Descreva brevemente a solução desenvolvida para o parceiro de negócios. Descreva os aspectos essenciais para a criação de valor da ideia do produto com o objetivo de ajudar a entender melhor a realidade do cliente e entregar uma solução que está alinhado com o que ele espera. Observe a seção 2 e verifique que ali é possível trazer mais detalhes, portanto seja objetivo aqui. Atualize esta descrição até a entrega final, conforme desenvolvimento.*

### 1.1.6. Matriz de Riscos (sprint 4)

*Registre na matriz os riscos identificados no projeto, visando avaliar situações que possam representar ameaças e oportunidades, bem como os impactos relevantes sobre o projeto. Apresente os riscos, ressaltando, para cada um, impactos e probabilidades com plano de ação e respostas.*

### 1.1.7. Objetivos, Metas e Indicadores (sprint 4)

*Definição de metas SMART (específicas, mensuráveis, alcançáveis, relevantes e temporais) para seu projeto, com indicadores claros para mensuração*

## 1.2. Requisitos do Projeto (sprints 1 e 2)

\#| Requisito
--- | ---
1 | O jogo deve ser configurado usando a ideia de point and click para maior adaptabilidade ao Eye Tracker.
2 | O jogo deve ter leitura guiada, em que o jogador pode ou não utilizá-la para ouvir as perguntas.
3 | O jogo deve apresentar uma arte minimalista e cores limpas para melhor identificação por parte dos usuários com deficiências visuais.
4 | O jogo deve apresentar três mecânicas principais: (1) olhar fixamente para um elemento visual e dar zoom, (2) o personagem/nave seguir o olhar do usuário e (3) desviar de meteoros, que serão utilizadas ao longo de toda a gameplay.
5 | O jogo deve apresentar diversas perguntas no meio de um desafio de esquivar de meteoritos para testar os conhecimentos do jogador.
6 | O jogo deve apresentar um desafio de chuva de meteoros, em que ao entrar em contato com um meteoro, o player terá acesso a uma pergunta para poder eliminar o objeto e continuar navegando.
7 | O jogo deve descontar uma barra de propelente para cada pergunta que o jogador errar
8 | O jogo deve reiniciar caso o player perca 3 barras de propelente.
9 | O jogo deve apresentar um desafio após a chuva de meteoros, em que a nave será desgastada e deverá entrar no planeta Marte para exploração e reconstrução, para assim aprender sobre o planeta enquanto se diverte.

## 1.3. Público-alvo do Projeto (sprint 2)

Em parceria com o Departamento de Oftalmologia da UNIFESP, Universidade Federal de São Paulo, nosso projeto pretende integrar matérias do Ensino Médio a adolescentes com deficiência visual por meio de jogos não infantilizados. O público-alvo de nossa iniciativa são adolescentes na faixa etária de 14 a 17 anos, mas não necessariamente restritos. Temos como objetivo integrá-los a um jogo que os ensina e os ajuda a revisar conteúdos programáticos do Ensino Médio. Dentro de nossa proposta, temos como prioridade total a acessibilidade a esse conteúdo e, além disso, não infantilizar o jogo, atendendo ao desejo daqueles que o utilizarão.
Idade: 14 a 17 anos.
Perfil: Estudantes do Ensino Médio.
Motivação: Integração não infantilizada de adolescentes com deficiência visual ao conteúdo do Ensino Médio.

# <a name="c2"></a>2. Visão Geral do Jogo (sprint 2)

## 2.1. Objetivos do Jogo (sprint 2)

O objetivo principal do jogo é ensinar conteúdos da base curricular do Ensino Médio a adolescentes com deficiência visual. Em nosso jogo, o jogador estudará temas como a origem do universo, a cinemática e os planetas do sistema solar, inserindo-se totalmente em uma das áreas mais fascinantes do conhecimento: a física. Nesse contexto, pretendemos criar um projeto gamificado, mas não infantil, contemplando um dos desejos dos usuários, uma vez que a maioria dos jogos existentes é infantilizada, o que não desperta muito interesse nos adolescentes. A experiência do usuário é projetada para ter um nível de dificuldade moderado, oferecendo um desafio equilibrado para que possamos integrar a tecnologia de eye tracker ao nosso jogo.

## 2.2. Características do Jogo (sprint 2)

### 2.2.1. Gênero do Jogo (sprint 2)

Astra é um jogo sobre uma aventura espacial educativa que funde simulador de navegação, quizzes científicos e exploração planetária, projetada para converter conceitos abstratos da física em uma experiência tátil e auditiva. Cada manobra entre meteoros é construída para ensinar diferentes matérias abordadas na área da astronomia e astrofísica, desafiando a compreensão teórica dos alunos através de uma mecânica de jogo adaptada inclusiva.

Sua estrutura híbrida entre Arcade e Exploração Educativa põe o estudante em uma jornada pelo Sistema Solar, onde o conhecimento é o combustível principal. Aqui, o progresso é medido pela superação de barreiras: o jogador não apenas domina fórmulas, mas desenvolve a percepção espacial e o pensamento científico, aprendendo a matéria de forma muito mais lúdica.

O design é focado integralmente na acessibilidade universal. Mais do que uma escolha estética, o uso de interfaces de alto contraste, comandos simplificados para mobilidade reduzida e um design sonoro espacializado (áudio 3D) é uma escolha estratégica. Isso garante que a ciência seja democratizada, permitindo que alunos com deficiência motora ou visual naveguem pelo espaço com autonomia, transformando o aprendizado em uma experiência sensorial fluida e, acima de tudo, equitativa.

### 2.2.2. Plataforma do Jogo (sprint 2)

Planejado para a máxima inclusão no ambiente escolar, Astra é uma aplicação multiplataforma desenvolvida prioritariamente para notebooks e desktops, mas com total suporte para dispositivos móveis, como tablets e smartphones. Exigindo a necessidade de apenas o sensor ocular *eyetrack*, o jogo roda diretamente no navegador, exigindo apenas conexão à internet.

### 2.2.3. Número de jogadores (sprint 2)

Astra é uma experiência estritamente single-player, na qual o estudante assume o comando absoluto da missão científica. Este design centrado no indivíduo é fundamental para garantir que o ritmo de aprendizagem e a navegação adaptada respeitem o tempo e as necessidades motoras ou visuais de cada usuário.

### 2.2.4. Títulos semelhantes e inspirações (sprint 2)

Inspirado pela jogabilidade de clássicos como [Dino Run](https://trex-runner.com/) e [Flappy Bird](https://flappybird.io/), o projeto adota uma mecânica de desvio de obstáculos que prioriza reflexos e precisão. No que tange à ambientação e ao sentimento de descoberta, as principais referências são [No Man's Sky](https://www.nomanssky.com/), [Galaxy Attack](https://abigames.com.vn/project/galaxy-attack-alien-shooter/) e [Starfield](https://bethesda.net/en/game/starfield), títulos que definem a estética da exploração galáctica moderna e serviram de base para a construção do universo narrativo do jogo.

### 2.2.5. Tempo estimado de jogo (sprint 5)

*Ex. O jogo pode ser concluído em 3 horas passando por todas as fases.*

*Ex. cada partida dura até 15 minutos*

# <a name="c3"></a>3. Game Design (sprints 2 e 3)

## 3.1. Enredo do Jogo (sprints 2 e 3)

O jogo começa com a visão do sistema solar, especificamente o Sol, Mercúrio, Vênus e a Terra, permitindo que o player possa focar nos planetas e receber diversas informações, como a distância até o Sol em unidades astronômicas (UA), materiais que compõem o planeta e a composição da atmosfera. Após o usuário selecionar a Terra, um tutorial é iniciado em um trajeto até este planeta, em que o player manipula uma nave, com uma introdução à chuva de asteróides, ou seja, um desafio, em que diversos detritos vão de encontro à nave espacial (controlada pelo movimento dos olhos do jogador, com auxílio do eyetracker), no qual a colisão entre os objetos gera perguntas acadêmicas sobre o conteúdo abordado em aulas de astronomia. Na chegada à Terra, uma dinâmica começa dentro do planeta, onde o jogador pode controlar um ser humano enquanto um astronauta começa a guiar e ensinar o jogador, dentro das instalações da NASA, diversas atividades como a construção da linha do tempo estelar, um simulador de telescópio e um mapa de escalas astronômicas, no qual diversos temas de astronomia são introduzidos e/ou reforçados. A partir deste desafio, um ciclo se inicia, isto é, após cada exploração, o usuário inicia a viagem para o próximo objeto astronômico e, no meio do caminho, enfrenta novas chuvas de meteoros para responder a perguntas e consolidar o conhecimento adquirido no corpo explorado anteriormente.

## 3.2. Personagens (sprints 2 e 3)

### 3.2.1. Controláveis

### NAVE

É uma espaçonave que navegará entre planetas, estrelas, nebulosas e outros corpos celestes. A sua exploração envolve uma pausa na Terra e em Marte, na qual a nave recebe algumas melhorias e reparos para continuar as descobertas.

### ADOLESCENTE

É uma pessoa (a ser escolhida, com as opções de dois meninos e duas meninas) jovem, em fase de aprendizagem sobre astronomia. Ele está controlando a nave e, na terra, para em uma base da NASA (a primeira vez que a personagem escolhida aparece) para obter alguns conhecimentos de Marte e outros corpos celestes a serem explorados. 

### 3.2.2. Non-Playable Characters (NPC)

### ASTRONAUTA

Após o jovem aterrissar a espaçonave, um astronauta será o guia do personagem controlável na base da NASA. O NPC terá o papel de ensinar as dinâmicas e ajudar o player com os erros e também explicar os acertos, para assim, o usuário consolidar o conhecimento oferecido sobre astronomia.

### 3.2.3. Diversidade e Representatividade dos Personagens

O mundo é marcado pela diversidade e, diariamente, convivemos com indivíduos que apresentam as mais variadas trajetórias em termos de raça, etnia, gênero e religião. No Brasil, essa pluralidade é um pilar central: estudos indicam que a ancestralidade da população é composta por 60% de origem europeia, 27% africana e 13% indígena[¹](#7-referências-sprint-5) . Contudo, apesar de a ancestralidade europeia ser numericamente significativa, a população que se autodeclara negra correspondia a 56,7% dos brasileiros no segundo trimestre de 2024[²](#7-referências-sprint-5). Mesmo diante dessa realidade, casos de racismo ainda são frequentes no país, evidenciando uma estrutura social que precisa urgentemente ser revertida. Essa necessidade de representatividade estende-se ao mercado de videogames. Embora existam inúmeros títulos disponíveis, poucos trazem protagonistas com deficiência física. Um exemplo recente de inclusão é o jogo Drag x Drive[³](#7-referências-sprint-5), que apresenta um personagem cadeirante; no entanto, sua proposta difere totalmente do nosso projeto, o Astra. Enquanto o título citado foca na prática do basquete, o Astra utiliza o ambiente lúdico para o ensino de física. Em diversos jogos de videogame, a figura feminina é frequentemente reduzida a um papel de fragilidade e indefesa, sendo o arquétipo da "donzela em perigo" nos jogos da franquia Super Mario Bros. um dos exemplos mais emblemáticos. Quando não são retratadas dessa forma, as personagens são, muitas vezes, alvo de uma sensualização e objetificação extremas. Esse é um cenário que demanda mudanças profundas no universo dos games. Para isso, é fundamental expandir a criação de jogos com personagens femininas que fujam desses padrões. O objetivo é desenvolvê-las sem replicar designs hipersexualizados — como ocorre com a Chun-Li em Street Fighter —, mas que sejam valorizadas por sua agência, força e complexidade narrativa.. Diante desses fatores, decidimos que os personagens do Astra refletirão essa diversidade de gênero e raça. O elenco jogável contará com um astronauta que, por usar traje espacial, poderá representar todos os jogadores. Além desse protagonista, o jogo inclui um NPC (personagem não jogável), que será uma cientista inspirada na Dorothy Vaughan[⁴](#7-referências-sprint-5), que foi a primeira mulher negra a se tornar chefe de departamento da Nasa. Ela recepciona o jogador ao chegar à planeta Terra, e com essa abordagem, buscamos garantir que o público se sinta incluído e representado, independentemente de suas características físicas ou origens, estreitando os laços de identificação entre o jogador e a experiência proposta.

## 3.3. Mundo do jogo (sprints 2 e 3)

### 3.3.1. Locações Principais e/ou Mapas (sprints 2 e 3)

### Tela Sistema Solar:  

O jogo inicia com uma visão em 2D do sistema solar, especificamente o Sol, Mercúrio, Vênus e a Terra. A interface permite que o player selecione os planetas, de modo que, ao serem escolhidos, a câmera realiza um zoom, destacando-o visualmente em relação aos outros. Neste momento, diversas informações sobre o corpo destacado são expostas, como a distância até o Sol em unidades astronômicas (UA).

<div align="center">
 Figura 3: Concept Art<br><br>
 <img src="../assets/tela_sistema_solar.png" width="500" alt="Título"><br>
 <sub>Fonte: Material produzido pelos autores (2026)</sub><br><br>
</div>

### Tela Tutorial:

Após o usuário selecionar a Terra, na tela anterior, inicia-se um tutorial no meio do trajeto Sol e  Terra, em que o player controla uma nave, com uma introdução à mecânica de chuva de asteróides. O desafio exige que o jogador desvie de detritos e, em caso de colisão entre  os dois objetos (nave e asteroide), o sistema libera perguntas sobre astronomia, que devem ser respondidas corretamente para desviar e continuar a navegação.

<div align="center">
 Figura 3: Concept Art<br><br>
 <img src="../assets/tela_inicial.png" width="500" alt="Título"><br>
 <sub>Fonte: Material produzido pelos autores (2026)</sub><br><br>
</div>

### Centro de Comando de Astronomia Global:

Na chegada à Terra, uma dinâmica começa dentro do planeta, onde o jogador pode aterrissar a sua nave e controlar um astronauta enquanto uma astrofísica começa a guiar e ensinar o jogador, dentro de um Centro de Comando de Astronomia Global. Assim, diversas atividades como uma construção da linha do tempo estelar, um simulador de telescópio e um mapa de escalas astronômicas, no qual diversos temas de astronomia são introduzidos e/ou reforçados.

<div align="center">
 Figura 3: Concept Art<br><br>
 <img src="../assets/Chegada_terra.png" width="500" alt="Título"><br>
 <sub>Fonte: Material produzido pelos autores (2026)</sub><br><br>
</div>

### 3.3.2. Navegação pelo mundo (sprints 2 e 3)

| Cenário                                   | Descrição                                                                 | Navegação e Acesso                                                   | Interação                                                                 |
|--------------------------------------------|---------------------------------------------------------------------------|----------------------------------------------------------------------|---------------------------------------------------------------------------|
| Tela Sistema Solar                        | Visão em 2D do sistema solar para seleção de planetas e consulta de dados (como distância em UA). | A seleção é feita através do cursor do mouse, integrado ao sistema de Eye Tracking. | Ao focar e selecionar um planeta, a câmera realiza um zoom e destaca o corpo celeste, expondo suas informações de astronomia. |
| Tela Tutorial                             | Sequência de voo onde a nave deve desviar de detritos no trajeto entre o Sol e a Terra. | Movimentação através do cursor do mouse, integrado ao sistema de Eye Tracking. | Esquiva de detritos espaciais. Em caso de colisão, o jogo pausa para a exibição de perguntas sobre astronomia. |
| Centro de Comando de Astronomia Global    | Base de astronomia na Terra, focado em atividades pedagógicas e exploração guiada. | A aterrissagem da nave e a movimentação do avatar pelo centro são totalmente guiadas pelo NPC Astronauta. | O jogador segue as instruções do astronauta para interagir com a linha do tempo, o simulador de telescópio e o mapa de escalas. |


### 3.3.3. Condições climáticas e temporais

Nosso jogo é ambientado no espaço sideral, um ambiente que não apresenta condições climáticas ou variações temporais como as observadas na Terra. Dessa forma, fatores como chuva, vento, temperatura ou ciclos de dia e noite não influenciam a dinâmica do jogo, não sendo elementos relevantes para a construção da gameplay.

### 3.3.4. Concept Art (sprint 2)

### Personagens do jogo

<div align="center">
 Figura 3: Concept Art Foguete<br><br>
 <img src="../assets/cf.jpeg" width="500" alt="Título"><br>
 <sub>Fonte: Material produzido pelos autores (2026)</sub><br><br>
</div>

Essa imagem representa uma concept art da primeira spritesheet do nosso jogo, a animação do foguete descendo. É possível notar isso pela quantidade de fogo que vai diminuindo da primeira imagem para a última

<div align="center">
 Figura 4: Concept Art Personagens<br><br>
 <img src="../assets/concept.png" width="500" alt="Título"><br>
 <sub>Fonte: Material produzido pelos autores (2026)</sub><br><br>
</div>

Essas imagens representam os primeiros traços na criação de personagens do nosso jogo. Na imagem da esquerda, há a representação do astronauta que pilotará a nave , sendo possível vê-lo em algumas fases do jogo e tendo sido pensado do zero por integrantes do grupo. Já na da direita, vemos a personagem Dorothy, inspirada na personagem de mesmo nome no filme "Estrelas Além do Tempo", e ela será a cientista que será encontrada na fase da Terra

### Mapa do jogo

<div align="center">
 Figura 5: Concept Art<br><br>
 <img src="../assets/mapa-astra.png" width="500" alt="Título"><br>
 <sub>Fonte: Material produzido pelos autores (2026)</sub><br><br>
</div>

Esta concepção visual representa o mapa do jogo, com o detalhe dos caminhos e os corpos celestes a serem explorados. O design reflete o objetivo principal do projeto: ser acessível para deficientes visuais, ao usufruir de poucas cores com alto contraste, baixa poluição visual e dinâmicas objetivas, interativas e educacionais.

---

### Tela inicial do jogo 

<div align="center">
 Figura 6: Concept Art - Tela Inicial<br><br>
 <img src="../assets/tela_mercurio_destacado.png" width="500" alt="Título"><br>
 <sub>Fonte: Material produzido pelos autores (2026)</sub><br><br>
</div>

Esta primeira concepção visual da interface inicial do jogo, com o destaque do planeta Mercúrio, representa o objetivo de buscar elementos simples, como a falta de estrelas e um destaque maior dos planetas em relação aos demais elementos. Assim, demonstra-se preocupação com a legibilidade e acessibilidade ao usuário final.

---

### Tela Mini Tutorial

<div align="center">
 Figura 7: Concept Art - Tela Mini Tutorial<br><br>
 <img src="../assets/tela_mini_tutorial.png" width="500" alt="Título"><br>
 <sub>Fonte: Material produzido pelos autores (2026)</sub><br><br>
</div>

Esta concepção visual apresenta o tutorial da mecânica de “Chuva de asteróides”. A arte mantém o padrão de alto contraste e minimalismo, de modo a evitar a poluição visual, para que o player foque somente nos elementos necessários e não se canse rapidamente.

---

### Tela de Pergunta

<div align="center">
 Figura 8: Concept Art - Tela de Pergunta<br><br>
 <img src="../assets/tela_pergunta.png" width="500" alt="Título"><br>
 <sub>Fonte: Material produzido pelos autores (2026)</sub><br><br>
</div>

Em sua primeira versão, esta concepção visual apresenta as perguntas abordadas na dinâmica “Chuva de asteróides”. O design segue o princípio de baixo ruído visual e alta legibilidade, com pouco texto para que o usuário não se canse, garantindo que a obtenção de conhecimento seja interativa e objetiva.


### 3.3.5. Trilha sonora (sprint 4)

*Descreva a trilha sonora do jogo, indicando quais músicas serão utilizadas no mundo e nas fases. Utilize listas ou tabelas para organizar esta seção. Caso utilize material de terceiros em licença Creative Commons, não deixe de citar os autores/fontes.*

*Exemplo de tabela*
\# | titulo | ocorrência | autoria
--- | --- | --- | ---
1 | tema de abertura | tela de início | própria
2 | tema de combate | cena de combate com inimigos comuns | Hans Zimmer
3 | ... 

## 3.4. Inventário e Bestiário (sprint 3)

### 3.4.1. Inventário

*\<opcional\> Caso seu jogo utilize itens ou poderes para os personagens obterem, descreva-os aqui, indicando títulos, imagens, meios de obtenção e funções no jogo. Utilize listas ou tabelas para organizar esta seção. Caso utilize material de terceiros em licença Creative Commons, não deixe de citar os autores/fontes.* 

*Exemplo de tabela*
\# | item |  | como obter | função | efeito sonoro
--- | --- | --- | --- | --- | ---
1 | moeda | <img src="../assets/coin.png"> | há muitas espalhadas em todas as fases | acumula dinheiro para comprar outros itens | som de moeda
2 | madeira | <img src="../assets/wood.png"> | há muitas espalhadas em todas as fases | acumula madeira para construir casas | som de madeiras
3 | ... 

### 3.4.2. Bestiário

*\<opcional\> Caso seu jogo tenha inimigos, descreva-os aqui, indicando nomes, imagens, momentos de aparição, funções e impactos no jogo. Utilize listas ou tabelas para organizar esta seção. Caso utilize material de terceiros em licença Creative Commons, não deixe de citar os autores/fontes.* 

*Exemplo de tabela*
\# | inimigo |  | ocorrências | função | impacto | efeito sonoro
--- | --- | --- | --- | --- | --- | ---
1 | robô terrestre | <img src="../assets/inimigo2.PNG"> |  a partir da fase 1 | ataca o personagem vindo pelo chão em sua direção, com velocidade constante, atirando parafusos | se encostar no inimigo ou no parafuso arremessado, o personagem perde 1 ponto de vida | sons de tiros e engrenagens girando
2 | robô voador | <img src="../assets/inimigo1.PNG"> | a partir da fase 2 | ataca o personagem vindo pelo ar, fazendo movimento em 'V' quando se aproxima | se encostar, o personagem perde 3 pontos de vida | som de hélice
3 | ... 

## 3.5. Gameflow (Diagrama de cenas) (sprint 2)

O diagrama de Gameflow apresenta como o jogo funciona desde o começo até as fases de desafio. Ele mostra a sequência das cenas, as decisões do jogador, as condições de avanço e as situações de erro. Além disso, representa as classes, atributos e métodos utilizados, evidenciando a estrutura técnica do projeto.

<div align="center">
 Figura 7: Gameflow<br><br>
 <img src="../assets/gameflow.png" width="500" alt="Título"><br>
 <sub>Fonte: Material produzido pelos autores (2026)</sub><br><br>
</div>

O jogo está organizado de forma progressiva: o jogador inicia no Sistema Solar, passa pelo tutorial, enfrenta a chuva de meteoros e avança para novas fases. As condições de continuidade e erro estão sendo definidas. A organização em classes facilita melhorias e expansão nas próximas sprints.

## 3.6. Regras do jogo

#### Objetivo geral do jogo
O jogador passará por desafios de conhecimento e de fórmulas básicas de física com o objetivo de explorar os planetas do nosso sistema solar. Em dado momento, ao fim do jogo, o jogador deverá responder às perguntas mais difíceis para ter vitória, realizando o impossível: sair de um buraco negro e retornar para casa.

#### Desenvolvimento
No início do jogo, o jogador terá a opção de selecionar o primeiro planeta a explorar. Tendo selecionado o planeta, ele enfrentará uma chuva de meteoros onde deverá evitar colisões para não quebrar seu meio de transporte: sua nave.
Chegando ao planeta selecionado, o usuário aprenderá sobre o planeta, obtendo informações para conseguir responder a perguntas sobre esse planeta no futuro. Ao sair do planeta, o “player” terá que enfrentar outra chuva, mas dessa vez sendo orientado a bater sua nave propositalmente contra os meteoros para ir para a tela de perguntas sobre aquele planeta e sobre fórmulas básicas de física.
Ao descobrir sobre os planetas, o jogador, por conta da lei da gravidade, irá parar em um buraco negro, onde, ao responder às perguntas mais difíceis, ele conseguirá realizar o impossível: sair de um buraco negro e retornar para casa.

#### Minigames
Apesar de o foco em acessibilidade ser o principal pilar do projeto, o jogo conta com minigames, como um quiz de perguntas e respostas, sendo este o principal minigame, onde o jogador, ao aprender sobre a matéria durante suas viagens interespaciais, deverá responder a perguntas do planeta selecionado e, talvez, perguntas de cálculo.
Além do quiz, existirão algumas cenas de chuva de meteoros onde o player deverá evitar colisão e, em outros casos, colidir sua nave contra os meteoros.
Por fim, mas não menos importante, existirá um jogo de cartas quando o jogador visitar o planeta Terra, no qual o player deverá colocá-las na sequência correta.

#### Proibições
O jogador deverá passar por fases desafiadoras, como as de não bater sua nave nos meteoros, para conseguir obter conhecimento prévio para responder às perguntas que terá a seguir. Além disso, o jogador deverá ser cuidadoso com suas “vidas” e não perdê-las ao colidir com meteoros que não deveria. Caso o jogador zere suas “vidas”, ele terá que reiniciar o jogo.

## 3.7. Mecânicas do jogo (sprint 3)

## Controles e Ações

| Comando | Ação | Descrição |
|---|---|---|
| Olhar para a esquerda da tela | Movimentação | Quando o jogador direciona o olhar para a esquerda, o personagem começa a se mover para esse lado. |
| Olhar para a direita da tela | Movimentação | Ao olhar para a direita, o personagem anda para a direita. |
| Olhar para cima | Pulo | O personagem pula quando o jogador olha para a parte superior da tela. |
| Manter o olhar fixo em uma direção | Movimento contínuo | Enquanto o jogador mantém o olhar na mesma direção, o personagem continua se movendo. |
| Olhar fixo em botão da tela | Seleção | Para iniciar, continuar ou reiniciar o jogo, o jogador precisa manter o olhar sobre o botão por alguns segundos. |
| Olhar fixo em alternativa do quiz | Escolha de resposta | A alternativa é selecionada quando o jogador mantém o olhar sobre ela até a confirmação. |

---

## Combinações de Comandos

| Combinação | Ação | Descrição |
|---|---|---|
| Olhar para a direita ou a esquerda + olhar para cima | Movimento com pulo | O jogador pode pular enquanto está se movendo, o que ajuda a passar por obstáculos ou alcançar plataformas mais altas. |
| Trocar rapidamente o olhar de um lado para o outro | Mudança de direção | O personagem muda de direção de forma rápida para desviar de obstáculos. |

---

## Ações Consequentes

| Ação | Resultado | Descrição |
|---|---|---|
| Movimentação lateral | Deslocamento pela fase | O personagem percorre o cenário e interage com os elementos do ambiente. |
| Pulo | Superar obstáculos | Permite evitar colisões ou alcançar áreas mais altas. |
| Escolha correta no quiz | Continuação do jogo | O jogador avança normalmente na fase. |
| Escolha incorreta ou colisão | Perda de vida | O jogador precisa continuar com mais atenção. |
| Perder todas as vidas | Game Over | O jogo exibe a tela final, dando a opção de reiniciar. |
## 3.8. Implementação Matemática de Animação/Movimento (sprint 4)

*Descreva aqui a função que implementa a movimentação/animação de personagens ou elementos gráficos no seu jogo. Sua função deve se basear em alguma formulação matemática (e.g. fórmula de aceleração). A explicação do funcionamento desta função deve conter notação matemática formal de fórmulas/equações. Se necessário, crie subseções para sua descrição.*

# <a name="c4"></a>4. Desenvolvimento do Jogo

## 4.1. Desenvolvimento preliminar do jogo (sprint 1)

*A primeira Sprint teve como foco principal o desenvolvimento dos elementos essenciais para a estrutura básica do projeto, incluindo a definição do conceito inicial, a criação do primeiro cenário (Sistema Solar), a implementação do modal de boas-vindas e o desenvolvimento da primeira mecânica baseada em Eye Tracker, que atualmente está sendo simulado pelo movimento do mouse. O grupo selecionou os seguintes requisitos para implementarmos durante a Sprint 1.*

### Esboço da Narrativa

A equipe utilizou o brainstorming para definir a abordagem do tema “Origem do Universo”, avaliando iniciar pelo Big Bang, pela formação das galáxias ou pelo Sistema Solar. Sendo assim, foi optado pelo Sistema Solar por ser mais didático e visualmente acessível. O jogo começa com um modal de boas-vindas, que apresenta a proposta e explica a interação por meio do olhar. Em seguida, o jogador observa a Terra para avançar, e uma nova tela é exibida, introduzindo a mecânica de desviar de meteoros. Essa sequência estabelece a base para as primeiras semanas de desenvolvimento do projeto.

### Personagem

O jogo foi desenvolvido com foco em acessibilidade, utilizando um foguete como personagem principal. A proposta central é que o direcionamento do foguete seja realizado por meio da tecnologia de Eye Tracker, utilizando apenas o olhar. Essa mecânica torna a experiência mais imersiva e inclusiva, especialmente por estar voltada a pessoas com multideficiências ou visão reduzida.

### Cenário

O cenário inicia-se ao redor dos planetas, em razão da escolha do tema do jogo, “Origem do Universo”, o qual está diretamente relacionado ao espaço. Nesse ambiente, cada planeta apresenta cores distintas, evidenciando suas características específicas.

Com base nas aulas ministradas e nas discussões realizadas com os professores, o jogo foi desenvolvido por meio de desenhos feitos à mão. A etapa mais desafiadora do processo consistiu na definição e aplicação das cores e dos contrastes.

<div align="center">
 Figura 8: Tela inicial do jogo apresentando o Sistema Solar com modal de boas-vindas<br><br>
 <img src="../assets/tela_sistema_solar.png" width="500" alt="Título"><br>
 <sub>Fonte: Material produzido pelos autores (2026)</sub><br><br>
</div>


### Movimentação

O jogo inicia-se com a seleção da Terra pelo jogador. Após essa etapa, uma nova tela é apresentada, marcando o início da introdução às mecânicas de deslocamento. A partir desse momento, a aeronave passa a se movimentar pelo cenário de acordo com o direcionamento vertical — para cima e para baixo — realizado pelo jogador por meio do dispositivo Eye Tracker.

<div align="center">
 Figura 9: Mecânica de navegação com o foguete desviando de asteroides controlado por Eye Tracker.<br><br>
 <img src="../assets/tela_mini_tutorial.png" width="500" alt="Título"><br>
 <sub>Fonte: Material produzido pelos autores (2026)</sub><br><br>
</div>


**Exemplo de código da implementação:**

A aplicação foi desenvolvida com a biblioteca Phaser, utilizando as funções preload, create e update. Preload carrega os recursos gráficos, create inicializa a nave, o grupo de meteoros e os temporizadores de geração de meteoros e término da fase, e update atualiza continuamente a posição da nave conforme o cursor, removendo meteoros fora da tela. A função lancarMeteoro cria meteoros em posições aleatórias, com movimento e rotação simulando o dinamismo no espaço.

A seguir, é apresentado o código principal: 

```javascript
    var game = new Phaser.Game(config);

    function preload() {
        this.load.image('nave', 'style/assets/nave.png');
        this.load.image('meteoro', 'style/assets/meteoro.png');
    }

    function create() {
        // posiciona a nave na esquerda, centralizada na vertical 
        nave = this.physics.add.image(150, 300, 'nave');
        nave.setScale(0.18); 
        nave.setCollideWorldBounds(true);
        nave.setVisible(false); // Fica invisível até o modal fechar

        // grupo para os meteoros
        meteoros = this.physics.add.group();

        // função chamada pelo botão do modal no html
        this.comecarJogo = function() {
            if (!jogoAtivo) {
                jogoAtivo = true;
                
                // define a posição inicial da nave
                nave.setPosition(150, 300);
                nave.setVisible(true);

                // Cria meteoros a cada 1 segundo e meio
                cronometroMeteoros = this.time.addEvent({
                    delay: 1500,
                    callback: lancarMeteoro,
                    callbackScope: this,
                    loop: true
                });

                cronometroFinal = this.time.delayedCall(20000, function() {
                    window.location.href = "chegada_terra.html"; 
                }, [], this);
            }
        };

    }

    function update() {
        if (jogoAtivo) {
            // a nave segue o mouse 
            // 0.1 define a velocidade de acompanhamento 
            nave.x = Phaser.Math.Linear(nave.x, this.input.x, 0.1);
            nave.y = Phaser.Math.Linear(nave.y, this.input.y, 0.1);

            // Destrói meteoros que saem da tela à esquerda
            meteoros.getChildren().forEach(meteoro => {
                if (meteoro.x < -100) {
                    meteoro.destroy();
                }
            });
        }
    }

    function lancarMeteoro() {
        // nascem fora da tela à direita, em uma altura Y aleatória
        var yAleatorio = Phaser.Math.Between(50, 550);
        var meteoro = meteoros.create(1100, yAleatorio, 'meteoro');
        meteoro.setScale(0.2); 

        // Movimento constante da direita para a esquerda
        // Velocidade negativa no eixo X faz ele ir para a esquerda
        var velocidadeX = Phaser.Math.Between(-200, -400);
        meteoro.setVelocityX(velocidadeX);

        // Adiciona uma rotação aleatória para parecer uma pedra no espaço
        meteoro.setAngularVelocity(Phaser.Math.Between(-150, 150));
    }

```

### Interação com o Cenário

O jogo também contará com interação dinâmica com o cenário, reforçando a proposta divertida e acessível. Ao direcionar o olhar para um planeta específico (atualmente simulado pelo movimento do mouse), o sistema reconhecerá o ponto de foco e ativará uma resposta visual imediata. O planeta observado será expandido suavemente na tela, destacando-se dos demais elementos do cenário.

<div align="center">
 Figura 10: Modal de boas-vindas com instrução: "Olhe para nosso planeta Terra e aprenda todas as maravilhas do Universo.<br><br>
 <img src="../assets/tela_mercurio_destacado.png" width="500" alt="Título"><br>
 <sub>Fonte: Material produzido pelos autores (2026)</sub><br><br>
</div>

### Design dos Minigames

Dentre os minigames implementados utilizamos a mecânica da navegação, com o foguete sendo guiado pela movimentação do olho com o Eye Tracker entre os asteroides, e caso ocorra uma colisão, aparecerá um pop-up com um quiz baseado na experiência do jogador até agora.

<div align="center">
 Figura 11: Minigame de navegação entre asteroides.<br><br>
 <img src="../assets/tela_mini_tutorial.png" width="500" alt="Título"><br>
 <sub>Fonte: Material produzido pelos autores (2026)</sub><br><br>
</div>

A seguir, a Figura 12 ilustra a tela que apresentará a pergunta que deverá ser respondida com a seleção de uma das alternativas.

<div align="center">
 Figura 12: Exemplo de quiz que aparecerá após colisão.<br><br>
 <img src="../assets/tela_pergunta.png" width="500" alt="Título"><br>
 <sub>Fonte: Material produzido pelos autores (2026)</sub><br><br>
</div>

### Dificuldades e Próximos Passos

**Dificuldades encontradas:**
- Definição adequada de cores e contrastes para acessibilidade
- Integração da tecnologia Eye Tracker com a mecânica do jogo
- Balanceamento da dificuldade do minigame de desvio de asteroides

**Próximos passos:**
- Refinamento da calibração do Eye Tracker
- Expansão do conteúdo educativo com mais quizzes
- Desenvolvimento de novos cenários além do Sistema Solar
- Testes de usabilidade com o público-alvo

## 4.2. Desenvolvimento básico do jogo (sprint 2)

A segunda sprint teve como foco principal evoluir e aperfeiçoar os elementos desenvolvidos na etapa anterior. Entre as principais melhorias, destacam-se a criação da tela com quizes, o desenvolvimento de um novo cenário e a otimização dos cenários já existentes, além da implementação de uma nova narração e do aprimoramento das mecânicas do jogo. As atualizações realizadas estão descritas a seguir:

#### Narrativa  

Na primeira sprint, a narrativa principal foi definida: “O jogo se inicia com a visualização do Sistema Solar, destacando o Sol e os planetas mais próximos. O jogador assume o papel de um explorador espacial que deve viajar entre diferentes corpos celestes para expandir seus conhecimentos em astronomia. Durante as viagens, ele enfrenta desafios no espaço, como chuvas de meteoros, que testam seus conhecimentos por meio de perguntas acadêmicas. Ao chegar aos planetas, novas atividades educativas são desbloqueadas, permitindo aprofundar o aprendizado sobre cada objeto astronômico.” Com essa premissa, a mecânica do jogo foi estruturada em ciclos de exploração e desafio, nos quais cada interação contribui para a consolidação dos conteúdos estudados em sala de aula.

Com a narrativa estabelecida, a equipe voltou seu foco, na segunda sprint, para a experiência inicial do jogador, desenvolvendo uma introdução interativa ao Sistema Solar. O objetivo era criar uma transição mais fluida entre a apresentação dos conteúdos e a jogabilidade, tornando a progressão mais natural e intuitiva.

A cena inicial apresenta a visão do Sistema Solar, permitindo que o jogador foque em planetas como Mercúrio, Vênus e Terra para visualizar informações como distância em unidades astronômicas (UA), composição atmosférica e características principais. Ao selecionar a Terra, inicia-se um tutorial em formato de viagem espacial. Nesse momento, o jogador aprende a controlar a nave por meio do movimento dos olhos, com auxílio do eyetracker, enquanto enfrenta uma chuva de asteroides. As colisões ativam perguntas relacionadas aos conteúdos de astronomia, integrando desafio e aprendizado desde o início.

Ao chegar à Terra, a transição visual se torna um elemento importante da experiência. O pouso do foguete é apresentado em terceira pessoa, permitindo que o jogador visualize o personagem saindo da nave e caminhando em direção ao astronauta, ampliando a percepção do ambiente e reforçando a sensação de conquista após a viagem espacial. No momento da interação com o astronauta, a câmera muda para a primeira pessoa, aumentando a imersão e colocando o jogador como protagonista direto do diálogo e das atividades propostas.

Dentro desse ambiente inspirado em instalações espaciais, são introduzidas atividades como a construção de uma linha do tempo estelar, o uso de um simulador de telescópio e a exploração de escalas astronômicas. Concluída essa introdução, o ciclo principal do jogo é estabelecido: após cada exploração, o jogador parte em direção ao próximo corpo celeste, enfrentando novos desafios no trajeto e reforçando o conhecimento adquirido anteriormente.

Esse refinamento no início do jogo tornou a experiência mais envolvente e organizada, garantindo que o jogador compreenda tanto a proposta educativa quanto a mecânica antes de avançar para desafios mais complexos.


#### Tela Inicial

Considerando que o jogo é destinado a alunos do primeiro ano do ensino médio, a interface da tela inicial foi pensada com foco em minimalismo e acessibilidade. Essa escolha não se deu apenas por questões estéticas, mas principalmente para atender pessoas com baixa visão e adolescentes com deficiências motoras, que utilizarão o eyetracker como principal forma de interação.

O uso de poucos elementos na tela reduz a poluição visual e facilita a identificação das informações principais. O fundo em tom escuro cria um ambiente visualmente confortável, enquanto o alto contraste com elementos claros — como o card central e o botão em amarelo — garante melhor legibilidade. As fontes são grandes, objetivas e centralizadas, favorecendo a leitura rápida e precisa.

O botão foi mantido em destaque no centro da tela, com tamanho ampliado e bordas arredondadas, facilitando sua visualização e identificação. Além disso, a organização centralizada dos elementos contribui para uma navegação mais intuitiva e confortável, especialmente para usuários que utilizam tecnologias assistivas.

<div align="center">
 Figura 13: Tela inicial<br><br>
 <img src="../assets/tela_inicial.png" width="500" alt="Título"><br>
 <sub>Fonte: Material produzido pelos autores (2026)</sub><br><br>
</div>

#### Funcionamento dos botões da tela inicial 

O botão foi centralizado na tela, acompanhando o layout minimalista da interface. Para reforçar sua interatividade, foi aplicado um leve efeito de aumento ao passar o cursor sobre ele, criando um pequeno “zoom” que destaca o elemento de forma sutil e intuitiva.

Ao ser acionado, o botão direciona o jogador para a fase de mini tutorial do jogo, onde se inicia a primeira etapa da experiência e a ambientação inicial.

#### Design e Cenário

O cenário apresentado representa o Sistema Solar em um ambiente digital minimalista, desenvolvido com formas simples e cores sólidas para facilitar a visualização. Optou-se por um estilo limpo e moderno, com fundo azul-escuro simulando o espaço, criando contraste e conforto visual.

Os planetas foram ilustrados com cores bem definidas e traços marcantes: o Sol, em amarelo intenso, ocupa posição de destaque à esquerda, enquanto os demais planetas estão distribuídos de forma equilibrada pelo cenário, incluindo a Terra em evidência. As texturas foram simplificadas, utilizando padrões suaves que diferenciam cada planeta sem sobrecarregar a tela.

No canto superior, foi inserido um balão de orientação com instruções iniciais, guiando o estudante na interação com o conteúdo. Já no canto inferior esquerdo, foram adicionados ícones de controle de som, mantendo a organização e a clareza visual.

A escolha pelo design minimalista garante melhor legibilidade, alto contraste e menor poluição visual, tornando o cenário mais acessível para pessoas com baixa visão e adequado para interação por eyetracker. O resultado é um ambiente educativo, organizado e visualmente equilibrado, alinhado à proposta pedagógica.

<div align="center">
 Figura 14: Tela inicial<br><br>
 <img src="../assets/tela_inicial.png" width="500" alt="Título"><br>
 <sub>Fonte: Material produzido pelos autores (2026)</sub><br><br>
</div>

<div align="center">
Figura 15: Tela do sistema solar<br><br>
 <img src="../assets/tela_mercurio_destacado.png" width="500" alt="Título"><br>
 <sub>Fonte: Material produzido pelos autores (2026)</sub><br><br>
</div>

<div align="center">
Figura 16: Tela dos Asteroides<br><br>
 <img src="../assets/tela_mini_tutorial.png" width="500" alt="Título"><br>
 <sub>Fonte: Material produzido pelos autores (2026)</sub><br><br>
</div>

<div align="center">
Figura 17: Tela de perguntas<br><br>
 <img src="../assets/tela_pergunta.png" width="500" alt="Título"><br>
 <sub>Fonte: Material produzido pelos autores (2026)</sub><br><br>
</div>

#### Trilha Sonora

Na sprint anterior, já havia sido cogitada a inclusão de recursos sonoros que ampliassem a imersão do jogador. Neste sprint, a ideia foi concretizada com a definição de uma ambientação sonora baseada em narração opcional e efeitos sonoros interativos, pensados para reforçar a experiência espacial do jogo.

A narração foi planejada como um recurso ativável pelo jogador, com o objetivo de explicar conceitos astronômicos, orientar durante as viagens entre os corpos celestes e auxiliar na realização das atividades educativas. Dessa forma, o áudio atua como suporte pedagógico sem se tornar obrigatório, garantindo acessibilidade e personalização da experiência.

Também iniciamos a produção de efeitos sonoros ambientais, como o som do foguete durante a decolagem e deslocamento, ruídos sutis do espaço, alertas durante a chuva de meteoros e sons interativos nas atividades exploratórias. Esses elementos são fundamentais para reforçar a atmosfera imersiva e tornar a progressão mais dinâmica e envolvente, contribuindo tanto para a ambientação quanto para o engajamento do jogador.

## 4.3. Desenvolvimento intermediário do jogo (sprint 3)

#### O que foi desenvolvido (código e jogo):

A terceira sprint teve como objetivo implementar algumas melhorias no jogo para deixar a experiência do jogador melhor e organizar o funcionamento das fases. Nessa etapa, o foco principal foi melhorar algumas telas do jogo, ajustar as transições entre cenas e criar novos jogadores com elementos do cenário. Também foram feitos alguns ajustes no código para melhorar o funcionamento do jogo e facilitar a criação das próximas fases.

#### Interface e Navegação do Jogo:

Para deixar o jogo mais fácil de entender, foram feitos ajustes em algumas telas e nas transições entre as cenas. Essas mudanças ajudam o jogador a entender melhor como o jogo avança entre as fases e deixam a navegação mais simples. Além disso, foram feitas adições de novos personagens e de forma como eles interagem com alguns elementos do cenário. Durante esse processo também foram feitos ajustes na organização do código, o que ajuda a controlar melhor as cenas e as mecânicas do jogo nas próximas etapas do desenvolvimento.


## 4.4. Desenvolvimento final do MVP (sprint 4)

*Descreva e ilustre aqui o desenvolvimento da versão final do jogo, explicando brevemente o que foi entregue em termos de MVP. Utilize prints de tela para ilustrar. Indique as eventuais dificuldades e planos futuros.*

## 4.5. Revisão do MVP (sprint 5)

*Descreva e ilustre aqui o desenvolvimento dos refinamentos e revisões da versão final do jogo, explicando brevemente o que foi entregue em termos de MVP. Utilize prints de tela para ilustrar.*

# <a name="c5"></a>5. Testes

## 5.1. Casos de Teste (sprints 2 a 4)

Nesta seção, são apresentados os testes realizados até o presente momento, referentes ao desenvolvimento do jogo Astra. Essas verificações foram fundamentais para validar as funcionalidades implementadas, garantindo a continuidade do projeto e reduzindo a ocorrência de retrabalhos e incertezas futuras.
<br><br>
A Tabela 1 apresenta a pré-condição, que define o estado inicial ou cenário necessário para a execução do teste. A descrição detalha as ações ou o passo a passo a ser realizado pelo jogador. Além da pós-condição corresponder ao resultado esperado ou à resposta do sistema após a interação.

<div align="center">
 Tabela 1: Caso de Teste Astra<br><br>
</div>

| Telas | Pré-condição | Descrição do teste | Pós-condição | Data | Responsável |
|-------|-------------|-------------------|--------------|------|-------------|
| 1 | Jogador acessou a URL inicial do jogo. | Clicar no botão "Vamos começar". | O jogo redireciona o jogador para à próxima tela "Sistema Solar". | 26/02 | Julia Khristina |
| 2 | O jogador está na tela "Sistema Solar". | Passar o mouse sobre cada um dos planetas. | O planeta focado aumenta de tamanho proporcionalmente. | 26/02 | Julia Khristina |
| 2 | O jogador está na tela "Sistema Solar". | Clicar no planeta Terra. | O sistema redireciona para a tela "PrimeiroTutorial". | 26/02 | Julia Khristina |
| 3 | O jogador está na tela "PrimeiroTutorial". | Clicar no botão "Vamos começar". | O jogo redireciona o jogador para à próxima tela "Tutorial". | 26/02 | Julia Khristina |
| 4 | O jogador está na tela "Tutorial". | Mover o cursor do mouse para diferentes direções na tela. | A nave segue a posição do cursor, alterando seu deslocamento conforme a direção desejada pelo jogador. | 26/02 | Julia Khristina |
| 4 | O jogador está na tela "Tutorial" com a nave em movimento. | Direcionar a nave contra um meteoro. | O jogo pausa e exibe o modal de aviso "Cuidado!". | 26/02 | Julia Khristina |
| 4 | Modal de aviso aberto | Clicar no botão "Entendi". | O modal será fechado. | 26/02 | Julia Khristina |
| 4 | O jogador está na tela "Tutorial". | Após 30 segundos o jogo direcionará o jogador a tela "chegada_terra". | O jogo redireciona o jogador para à próxima tela "chegada_terra". | 26/02 | Julia Khristina |
| 5 | O jogador está na tela "chegada_terra". | Espera-se a nave realizar a manobra de rotação e concluir a aterrissagem no planeta Terra. | O jogo redireciona o jogador para à próxima tela "Terra_Marte". | 26/02 | Julia Khristina |
| 6 | O jogador está na tela "Descida_Terra". | Espera-se que a nave realize um movimento de "aterrissagem" vertical ao planeta Terra. | O jogo redireciona o jogador para à próxima tela "Aterrissagem_Terra". | 12/03 | Julia Khristina |
| 7 | O jogador está na tela "Aterrissagem_Terra". | Espera-se que a nave aterrisse em território do planeta Terra. | O jogo redireciona o jogador para à próxima tela "GuiaAstronauta". | 12/03 | Julia Khristina |
| 8 | O jogador está na tela "GuiaAstronauta". | Clicar na figura da astrofísica. | O astronauta será levado para perto da guia. | 12/03 | Julia Khristina |
| 8 | O jogador está na tela "GuiaAstronauta". | Espera-se que quando o jogador clicar na figura da Astrofísica, o astronauta andará até perto dela. | O modal de boas vindas é aberto com o texto sendo colocado a tela através do aparecimento parcial das letras. | 12/03 | Julia Khristina |
| 8 | Modal de boas vindas aberto. | Clicar no botão "X". | O modal será fechado. | 12/03 | Julia Khristina |
| 8 | Astronauta ao lado da astrofísica. | Clicar na figura da base da Nasa. | O astronauta será levado para perto da base da Nasa. O jogo redirecionará o jogador para à próxima tela "Lousa". | 12/03 | Julia Khristina |
| 9 | O jogador está na tela "Lousa". | Clicar no botão "Começar". | As informações do modal serão alteradas para o conteúdo referente a linha cosmológica. | 12/03 | Julia Khristina |
| 9 | "Lousa" com o conteúdo relacionado ao Big Bang. | Clicar na seta a direita. | As informações do modal serão alteradas para o próximo conteúdo referente a linha cosmológica. | 12/03 | Julia Khristina |
| 9 | "Lousa" com o conteúdo relacionado as primeiras estrelas. | Clicar na seta a direita. | As informações do modal serão alteradas para o próximo conteúdo referente a linha cosmológica. | 12/03 | Julia Khristina |
| 9 | "Lousa" com o conteúdo relacionado as primeiras estrelas. | Clicar na seta a esquerda. | As informações do modal serão alteradas para o conteúdo anterior referente a linha cosmológica. | 12/03 | Julia Khristina |
| 9 | "Lousa" com o conteúdo relacionado a "Origem da Vida". | Clicar na seta a direita. | O jogador será direcionado à próxima tela "cena_linha_tempo". | 12/03 | Julia Khristina |
| 10 | O jogador está na tela "cena_linha_tempo". | Clicar na carta escolhida, em seguida, selecionar o espaço demarcado para a linha do tempo. | A carta ficará fixa a posição em que o jogador colocar a carta. | 12/03 | Julia Khristina |
| 10 | Todas as cartas já distribuídas nas regiões de demarcação. | Clicar no botão "Continuar". | Aparecerá um modal de feedback com a mensagem de acerto ou erro. | 12/03 | Julia Khristina |
| 10 | Modal de feedback com mensagem de acerto ativo. | Clicar no botão "Continuar" | O jogador será direcionado à próxima tela "Telescópio". | 12/03 | Julia Khristina |
| 10 | Modal de feedback com mensagem de erro ativo. | Clicar no botão "Tente novamente" | As cartas serão recolocadas na posição inicial da fase, permitindo que o jogador refaça a sequência novamente. | 12/03 | Julia Khristina |
| 11 | O jogador está na tela "Telescopio". | Clicar no botão "Continuar". | Fechará o modal de orientação. | 12/03 | Julia Khristina |
| 11 | O jogador está na tela "Telescopio". | Clicar na figura da astrofísica. | Aparecerá um modal de explicação, em formato de "slides" para a explicação do tema "Telescópio Hubble". | 12/03 | Julia Khristina |
| 11 | Modal com o conteúdo relacionado ao Telescópio Hubble ativo. | Clicar na seta a direita. | As informações do modal serão alteradas para o próximo conteúdo referente ao tema. | 12/03 | Julia Khristina |
| 11 | Modal com o conteúdo relacionado ao Telescópio Hubble ativo. | Clicar na seta a esquerda. | As informações do modal serão alteradas para o conteúdo anterior ao dado apresentado. | 12/03 | Julia Khristina |
| 11 | Modal com o título "Uma revolução para a ciência" ativo. | Clicar na seta a direita. | Fechará o modal de instrução sobre o telescópio Hubble. | 12/03 | Julia Khristina |
| 11 | O jogador está na tela "Telescopio". | Clicar na figura do telescópio. | O jogador será redirecionado para à próxima tela "cena_telescopio" | 12/03 | Julia Khristina |
| 12 | O jogador está na tela "cena_telescopio". | Clicar na figura de um dos corpos celestes, seja ele o Buraco Negro, Nebulosa de Órion e Galáxia de Andrômeda. | A figura estará ampliada com a presença de um modal explicativo sobre o corpo celeste. | 12/03 | Julia Khristina |
| 12 | Modal explicativo ativo. | Clicar no botão "Explorar". | Fechará o modal, retornando a tela principal da fase com a adição do objeto colecionável relacionado a exploração à "prateleira". | 12/03 | Julia Khristina |
| 12 | Jogador encontrou todos os elementos coletáveis. | Clicar no botão "Continuar" do modal de comemoração. | O jogador será redirecionado para à próxima tela "cena_telescopio". | 12/03 | Julia Khristina |
| 13 | O jogador está na tela "Anos-luz". | Clicar no botão "Continuar". | As informações do modal serão alteradas para o conteúdo referente a Unidade Astronômica e Anos-Luz. | 12/03 | Julia Khristina |
| 14 | "Lousa" com o conteúdo relacionado a Unidade Astronômica e Anos-Luz. | Clicar na seta a direita. | As informações do modal serão alteradas para o próximo conteúdo referente a UA e Anos-Luz. | 12/03 | Julia Khristina |
| 14 | Após a "Lousa" sobre a definição de Unidade Astronômica. | Clicar na seta a direita. | As informações do modal serão alteradas para o próximo conteúdo. | 12/03 | Julia Khristina |
| 14 | Após a "Lousa" sobre a definição de Unidade Astronômica. | Clicar na seta a esquerda. | As informações do modal serão alteradas para o conteúdo anterior. | 12/03 | Julia Khristina |
| 14 | "Lousa" com o conteúdo relacionado a "Aplicação de Ano-Luz". | Clicar na seta a direita. | O jogador será direcionado à próxima tela "SistemaSolarModal". | 12/03 | Julia Khristina |
| 15 | O jogador está na tela "SistemaSolarModal". | Clicar no botão "Continuar". | O conteúdo do modal de instrução será alterado para a apresentação da primeira pergunta de validação do conhecimento. | 12/03 | Julia Khristina |
| 15 | Modal de pergunta aberto. | Clicar na alternativa. | Aparecerá o botão de envio. | 12/03 | Julia Khristina |
| 15 | Modal de pergunta aberto. | Clicar no botão de envio. | Exibição de feedback visual (verde para corretas, vermelho para incorretas). | 12/03 | Julia Khristina |
| 15 | Modal de pergunta aberto. | Feedback da alternativa visível ao jogador. | O botão "Enviar" foi desativado, não havendo o elemento na tela. | 13/03 | Julia Khristina |
| 15 | Modal de pergunta aberto. | Feedback da alternativa visível ao jogador. | Após 2 segundos, o modal será fechado, direcionando uma nova pergunta. | 13/03 | Julia Khristina |
| 15 | Modal com a última pergunta aberto. | Feedback da alternativa visível ao jogador. | Após 2 segundos, o modal será fechado, direcionando o jogador para à próxima tela "Terra_Marte". | 13/03 | Julia Khristina |
| 16 | O jogador está na tela "Terra_Marte". | Mover o cursor do mouse para diferentes direções. | A nave segue a posição do cursor conforme a direção desejada. | 13/03 | Julia Khristina |
| 16 | O jogador está na tela "Terra_Marte" com a nave em movimento. | Direcionar a nave contra um meteoro. | O jogo pausa e exibe o modal de pergunta. | 13/03 | Julia Khristina |
| 16 | Modal de pergunta aberto. | Clicar na alternativa. | Aparecerá o botão de envio. | 13/03 | Julia Khristina |
| 16 | Modal de pergunta aberto. | Clicar no botão de envio. | Exibição de feedback visual (verde para corretas, vermelho para incorretas). | 13/03 | Julia Khristina |
| 16 | Modal de pergunta aberto. | Feedback da alternativa visível ao jogador. | O botão "Enviar" foi desativado/removido da tela. | 13/03 | Julia Khristina |
| 16 | Modal de pergunta aberto. | Feedback da alternativa visível ao jogador. | Após 2 segundos, o modal será fechado, voltando a chuva de meteoros. | 13/03 | Julia Khristina |
| 16 | O jogador está na tela "Terra_Marte". | Todas as alternativas já foram respondidas. | O jogo redireciona o jogador para à próxima tela. | 13/03 | Julia Khristina |

<div align="center">
 <sub>Fonte: Material produzido pelos autores (2026)</sub><br><br>
</div>

## 5.2. Testes de jogabilidade (playtests) (sprint 5)

### 5.2.1 Registros de testes

*Descreva nesta seção as sessões de teste/entrevista com diferentes jogadores. Registre cada teste conforme o template a seguir.*

Nome | João Jonas (use nomes fictícios)
--- | ---
Já possuía experiência prévia com games? | sim, é um jogador casual
Conseguiu iniciar o jogo? | sim
Entendeu as regras e mecânicas do jogo? | entendeu as regras, mas sobre as mecânicas, apenas as essenciais, não explorou os comandos complexos
Conseguiu progredir no jogo? | sim, sem dificuldades  
Apresentou dificuldades? | Não, conseguiu jogar com facilidade e afirmou ser fácil
Que nota deu ao jogo? | 9.0
O que gostou no jogo? | Gostou  de como o jogo vai ficando mais difícil ao longo do tempo sem deixar de ser divertido
O que poderia melhorar no jogo? | A responsividade do personagem aos controles, disse que havia um pouco de atraso desde o momento do comando até a resposta do personagem

### 5.2.2 Melhorias

*Descreva nesta seção um plano de melhorias sobre o jogo, com base nos resultados dos testes de jogabilidade*

# <a name="c6"></a>6. Conclusões e trabalhos futuros (sprint 5)

*Escreva de que formas a solução do jogo atingiu os objetivos descritos na seção 1 deste documento. Indique pontos fortes e pontos a melhorar de maneira geral.*

*Relacione os pontos de melhorias evidenciados nos testes com plano de ações para serem implementadas no jogo. O grupo não precisa implementá-las, pode deixar registrado aqui o plano para futuros desenvolvimentos.*

*Relacione também quaisquer ideias que o grupo tenha para melhorias futuras*

# <a name="c7"></a>7. Referências (sprint 5)

_Incluir as principais referências de seu projeto, para que seu parceiro possa consultar caso ele se interessar em aprofundar. Um exemplo de referência de livro e de site:_<br>

1.1.1.1: 5 Forças de Porter: https://www.santander.pt/salto/5-forcas-de-porter

3.2.3: (1): https://g1.globo.com/saude/noticia/2025/05/15/pesquisa-analisa-dna-do-brasileiro-e-descobre-que-pais-tem-a-maior-diversidade-genetica-do-mundo-veja-na-sua-regiao.ghtml
(2):https://sinesp.org.br/images/2024/novembro/Brasil_e_regi%C3%B5es_2024_-_Popula%C3%A7%C3%A3o_negra1.pdf
(3):https://www.nintendo.com/pt-br/store/products/drag-x-drive-switch-2/?srsltid=AfmBOooL8isAP-PVDFtfKkuz_HFlLPG1T3pGeatmRZTv5f0pUTODgEJ9
(4):https://www.adorocinema.com/filmes/filme-219070/

SINESP. Brasil e regiões 2024 – População negra. Brasília: SINESP, 2024.
Disponível em: https://sinesp.org.br/images/2024/novembro/Brasil_e_regi%C3%B5es_2024_-_Popula%C3%A7%C3%A3o_negra1.pdf.
Acesso em: 27 fev. 2026.

DEUTSCHE WELLE (DW). Brasil tem a maior diversidade genética do mundo, diz estudo.
[S.l.]: DW Brasil, 2024. Disponível em:
https://www.dw.com/pt-br/brasil-tem-a-maior-diversidade-gen%C3%A9tica-do-mundo-diz-estudo/a-72561021.
Acesso em: 27 fev. 2026.

NINTENDO. Drag x Drive – Nintendo Switch 2. [S.l.]: Nintendo, [2025].
Disponível em: https://www.nintendo.com/pt-br/store/products/drag-x-drive-switch-2/.
Acesso em: 27 fev. 2026.


LUCK, Heloisa. Liderança em gestão escolar. 4. ed. Petrópolis: Vozes, 2010. <br>
SOBRENOME, Nome. Título do livro: subtítulo do livro. Edição. Cidade de publicação: Nome da editora, Ano de publicação. <br>

INTELI. Adalove. Disponível em: https://adalove.inteli.edu.br/feed. Acesso em: 1 out. 2023 <br>
SOBRENOME, Nome. Título do site. Disponível em: link do site. Acesso em: Dia Mês Ano

# <a name="c8"></a>Anexos

*Inclua aqui quaisquer complementos para seu projeto, como diagramas, imagens, tabelas etc. Organize em sub-tópicos utilizando headings menores (use ## ou ### para isso)*
