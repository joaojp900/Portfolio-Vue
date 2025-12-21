<template>
    <main>
        <section class="topo-do-site">
            <div class="intercae">
                <div class="flex">
                    <div class="txt-topo-site">
                        <h1>Desenvolvo soluções inteligentes e
                            escaláveis para impulsionar negócios. Se busca um parceiro para
                            transformar tecnologia em resultados, estou pronto para o desafio!<span>.</span></h1>
                            <br>
                            <p>Tenho atuação orientada a resolver problemas complexos por meio de soluções tecnológicas eficientes e <br> escaláveis. Minha trajetória começou com a curiosidade em compreender o funcionamento dos sistemas e <br> evoluiu para um
                                 compromisso consistente com qualidade, desempenho e confiabilidade das soluções <br> entregues.
                                 Hoje, aplico esse mindset de forma estratégica, priorizando impacto, eficiência operacional e <br> valor para o negócio.</p>

                        </div> <!--Txt-topo-site-->
                     
                </div>
            </div><!--Interface-->
        </section><!--topo do site-->

        <section class="especialidades">
            <div class="interface">
                <h2 class="titulo">MINHAS <span>ESPECIALIDADES.</span></h2>
                <div class="flex">
                    <div class="especialidades-box">
                        <i class="bi bi-file-earmark-bar-graph"></i>
                        <h3>Análise de Dados & BI</h3>
                        <p>Coleta, tratamento e análise de dados para construção de dashboards
                         analíticos e executivos, identificação de padrões e suporte à tomada de decisão.</p>
                         <p>Ferramentas:
                        Power BI,  Excel Avançado, KPIs e Storytelling com Dados</p>
                    </div><!--Especialidades-box-->

                    <div class="especialidades-box">
                      <i class="bi bi-database-fill"></i>
                        <h3>SQL & Modelagem de Dados</h3>
                        <p>Modelagem relacional, limpeza e otimização de consultas SQL, 
                            garantindo dados confiáveis, consistentes e prontos para análise.</p>
                            <p>Ferramentas:
                            SQL, MySQL, PostgreSQL,  Modelagem de Dados</p>
                    </div><!--Especialidades-box-->

                    <div class="especialidades-box">
                        <i class="bi bi-bar-chart-line"></i>
                        <h3>Indicadores & Performance</h3>
                        <p>Definição e acompanhamento de KPIs, métricas operacionais e indicadores
                             estratégicos para monitorar desempenho e orientar ações.</p>
                             <p>Foco:
                        Tomada de decisão, Eficiência operacional, Visão executiva</p>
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

p{
 text-align: center;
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
    gap: 40px;
}

.especialidades-box {
    flex: 1;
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