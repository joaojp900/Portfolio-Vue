<template>
    <main>
        <section class="topo-do-site">
                <div class="flex">
                    <div class="txt-topo-site">
                        <h1>Transformo dados em decisões.Atuo conectando tecnologia, 
                            análise e negócio para resolver problemas reais e gerar impacto mensurável<span>.</span></h1>
                            <br>
                            <p>Sou formado em Técnico em Análise e Desenvolvimento de Sistemas e atualmente curso Ciência da Computação. 
                                Minha atuação acontece na interseção entre backend, bancos de dados e análise de dados, entregando soluções que organizam informações, estruturam indicadores e apoiam decisões estratégicas..</p>
                                 
                         <p>Tenho experiência com SQL e MySQL, modelagem de dados, otimização de consultas e construção de dashboards estratégicos em Power BI e Excel avançado. Utilizo Python para tratamento, análise e automação de dados, aumentando eficiência e confiabilidade dos processos analíticos. Também atuo com desenvolvimento web (Laravel, React e Vue.js), integrações via APIs RESTful e testes com Postman,
                             garantindo fluxos de dados consistentes, escaláveis e prontos para análise.
                        </p>
                        <p>Meu foco é Data Analytics e Business Intelligence aplicados à tomada de decisão, com forte orientação a métricas, eficiência operacional e geração de valor para o negócio. Busco desafios que exijam análise crítica, visão estratégica e execução com impacto real.
                            <br>
                            <br> Se você procura alguém que una capacidade técnica, leitura de negócio e entrega consistente, vale a conversa.</p>

                    </div>
            </div><!--Interface-->
        </section><!--topo do site-->

        <section class="especialidades">
            <div class="interface">
                <h2 class="titulo">CERTIFICAÇÕES &<span> CAPACITAÇÃO.</span></h2>
                <div class="flex">
                    <div class="especialidades-box">
                        <i class="bi bi-file-earmark-bar-graph"></i>
                        <h3>BUSINESS INTELLIGENCE, BIG DATA E ANALYTICS - CIÊNCIA DE DADOS |Anhanguera </h3>
                        <p>Capacitação abrangente sobre BI e Analytics, abordando conceitos estratégicos de dados, indicadores, 
                            análise e suporte à decisão. Visão integrada entre tecnologia, informação e valor para o negócio.</p>
                          
                    </div><!--Especialidades-box-->

                    <div class="especialidades-box">
                      <i class="bi bi-database-fill"></i>
                        <h3>Power BI | SENAI</h3>
                        <p>Treinamento prático na construção de dashboards analíticos e executivos, com foco em visualização clara, métricas relevantes e
                        apoio à tomada de decisão. Aplicação direta em cenários corporativos e análise de desempenho.</p>
                    </div><!--Especialidades-box-->

                    <div class="especialidades-box">
                        <i class="bi bi-bar-chart-line"></i>
                        <h3>Excel para Análise de Dados | Preditiva Analytics</h3>
                        <p>Capacitação em Excel avançado aplicada à análise de dados, incluindo organização de bases, criação de indicadores e
                             suporte analítico. Foco em produtividade, clareza e apoio a decisões operacionais e estratégicas.</p>
                    </div><!--Especialidades-box-->

                    <div class="especialidades-box">
                        <i class="bi bi-bar-chart-line"></i>
                        <h3>Minicurso de Power BI | Xperiun Data Analytics</h3>
                        <p>Curso voltado à aplicação prática do Power BI no contexto de negócios, reforçando conceitos de modelagem,
                             visualização e storytelling com dados para comunicação eficiente de resultados.</p>
                    </div><!--Especialidades-box-->
                         
                    <div class="especialidades-box segunda-posicao">
                        <i class="bi bi-bar-chart-line"></i>
                        <h3>Introdução à Análise de Dados – Microsoft Power BI | Fundação Bradesco</h3>
                        <p>Capacitação focada nos fundamentos da análise de dados, abordando coleta, organização e interpretação da informação com apoio do Power BI.
                             Base sólida para transformar dados brutos em análises estruturadas e insights relevantes para o negócio.</p>
                    </div><!--Especialidades-box-->
                    
                    <div class="especialidades-box segunda-posicao">
                        <i class="bi bi-bar-chart-line"></i>
                        <h3>Preparando Dados para Análise – Microsoft Power BI | Fundação Bradesco</h3>
                        <p>Formação voltada ao tratamento, limpeza e organização de dados, garantindo consistência e confiabilidade antes da análise. Ênfase em
                             boas práticas de qualidade de dados e preparação de bases para relatórios e dashboards eficazes.</p>
                    </div><!--Especialidades-box-->

                    <div class="especialidades-box segunda-posicao">
                        <i class="bi bi-bar-chart-line"></i>
                        <h3>Modelagem de Dados | Fundação Bradesco</h3>
                        <p>Formação focada na estruturação lógica e conceitual de dados, garantindo bases bem organizadas, escaláveis e alinhadas às necessidades do negócio. 
                            Essencial para análises consistentes e sistemas confiáveis.</p>
                    </div><!--Especialidades-box-->

                     <div class="especialidades-box segunda-posicao">
                        <i class="bi bi-bar-chart-line"></i>
                        <h3>Implementando Banco de Dados | Fundação Bradesco</h3>
                        <p>Curso direcionado à criação e manutenção de bancos de dados, com ênfase em integridade, organização e boas práticas.
                             Apoia o desenvolvimento de soluções robustas e preparadas para análise e integração.</p>
                    </div><!--Especialidades-box-->
                </div><!--Flex-->
            </div><!--Interface---->

        </section><!--Especialidades-->

    </main>
</template>


<style >
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

main {
    width: 100%;
}

.flex {
    display: flex;
}

/* =========================
   TOPO DO SITE
========================= */
section.topo-do-site {
    padding: 40px 4%;
    background-color: #333;
}

.topo-do-site .flex {
    align-items: center;
    justify-content: space-between;
    gap: 60px;
}

.topo-do-site h1 {
    color: white;
    font-size: 42px;
    line-height: 48px;
}

.topo-do-site h1 span {
    color: #00ff08;
}

.topo-do-site p {
    color: #fff;
    font-size: 16px;
    line-height: 24px;
}

.img-topo-site img {
    max-width: 420px;
    width: 100%;
    border-radius: 25px;
    animation: flutuar 2s ease-in-out infinite alternate;
}

@keyframes flutuar {
    from { transform: translateY(0); }
    to { transform: translateY(20px); }
}

/* =========================
   ESPECIALIDADES
========================= */
.especialidades {
    background-color: #333;
    padding: 40px 4%;
}
 
h2.titulo {
    color: #fff;
    font-size: 38px;
    text-align: center;
    margin-bottom: 40px;
}

h2.titulo span {
    color: #00ff08;
}

.especialidades .flex {
      display: flex;
    flex-wrap: wrap;
    gap: 20px;
}

.especialidades-box {
   flex: 0 0 calc(33.333% - 20px);
    color: #fff;
    padding: 35px;
    border-radius: 20px;
    transition: 0.3s;
    background-color: #2a2a2a;
}

.especialidades-box:hover {
    transform: scale(1.05);
    box-shadow: 0 0 10px #000;
}

.especialidades-box i {
    font-size: 60px;
    color: #00ff08;
}

.especialidades-box h3 {
    margin: 20px 0 10px;
    font-size: 22px;
}

.especialidades-box p {
    font-size: 15px;
    line-height: 22px;
}

/* =========================
   RESPONSIVO MOBILE
========================= */
@media (max-width: 768px) {

    .flex {
        flex-direction: column;
    }

    section.topo-do-site {
        text-align: center;
        padding: 30px 6%;
    }

    .topo-do-site h1 {
        font-size: 26px;
        line-height: 32px;
    }

    .topo-do-site p {
        font-size: 14px;
    }

    .img-topo-site img {
        max-width: 90%;
        animation: none;
        margin: 0 auto;
    }

    h2.titulo {
        font-size: 26px;
    }

    .especialidades {
        padding: 30px 6%;
    }

    .especialidades-box {
        padding: 25px;
        text-align: center;
    }

    .especialidades-box i {
        font-size: 48px;
    }

    .especialidades-box h3 {
        font-size: 20px;
    }

    .especialidades-box p {
        font-size: 14px;
    }
}
</style>