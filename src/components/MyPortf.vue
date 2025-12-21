<template>

    <section class="portfolio">
        <div class="interface">
            <h2 class="titulo">MEUS <span>PROJETOS</span></h2>
            <div class="flex">
              <div class="img-port">
                    <img src="/img/Calopstore.PNG" alt="">
                 <div class="legenda">
                    <h3>People Analytics Dashboard – Indicadores Estratégicos de RH</h3>
                    <p>Apresento um Dashboard de RH desenvolvido para análise estratégica da força de trabalho da CalopStore, transformando dados operacionais em insights gerenciais para suporte à tomada de decisão.
                            -  Principais insights do painel:

                            206 contratações, 155 colaboradores ativos e 51 desligamentos, oferecendo visibilidade clara sobre a dinâmica de headcount;

                            R$ 1,72 milhão em despesas de RH, possibilitando controle e acompanhamento centralizado de custos;

                            Distribuição por área, com concentração nos setores Administrativo e Comercial, evidenciando a estrutura organizacional;

                            Evolução anual de contratações, destacando o crescimento da empresa e o pico de admissões em 2022;

                            Análise de gênero, indicando equilíbrio entre homens e mulheres;

                            Mapa geográfico de colaboradores, com maior concentração na região de São Paulo.</p>
                 </div>
              </div>
                 
                <div class="img-port">
                    <img src="/img/RH SQL.PNG" alt="">
                  <div class="legenda">
                    <h3>People Analytics Dashboard – Indicadores Estratégicos de RH</h3>
                    <p>SQL Azure | Power BI | DAX Avançado
                    Apresento um projeto de People Analytics desenvolvido para monitoramento e análise estratégica de indicadores de Recursos Humanos. Os dados foram estruturados e consumidos a partir do SQL Azure, com modelagem eficiente e integração direta ao Power BI.

                    O dashboard foi construído com DAX avançado, permitindo métricas dinâmicas, comparativos temporais e análises de performance, suportando decisões relacionadas a gestão de pessoas, eficiência operacional e alocação de recursos.

                    O projeto reforça minha capacidade de conectar engenharia de dados, modelagem analítica e visualização executiva, entregando insights acionáveis para líderes de RH.</p>
                  </div>
                </div>

                <div class="img-port">
                    <img src="/img/Vendas 2.PNG" alt="">
                        <div class="legenda">
                            <h3>Sales Performance Dashboard – Análise Estratégica de Vendas</h3>
                            <p>Desenvolvi um dashboard de performance comercial com foco em visibilidade executiva e suporte à tomada de decisão.

                            O painel consolida KPIs críticos do negócio, incluindo:

                            Receita Total, Volume de Pedidos e Itens Vendidos;

                            Evolução mensal da receita, evidenciando tendências e sazonalidade;

                            Receita por produto, destacando itens de maior impacto financeiro;

                            Receita por cliente e representante, permitindo identificar os principais geradores de resultado.

                            O dashboard conta com filtros interativos por Estado, possibilitando análises regionais comparativas e leitura aprofundada do desempenho por mercado.</p>
                        </div>
                 </div>
            </div><br>
            <h2 class="titulo">Os projetos acima refletem minha abordagem em dados <span>métricas e tomada de decisão. Outros cases e análises estão disponíveis no meu LinkedIn.</span></h2>
        </div>
    </section>

</template>
<script>

export default {

name: 'MyPortf',

}

</script>
<style scoped>
/* ===== TÍTULO ===== */
h2.titulo {
    font-size: 38px;
    text-align: center;
    color:white;
    margin-bottom: 60px;
}

h2.titulo span {
    color: #00ff08;
}

/* ===== SECTION ===== */
section.portfolio {
    padding: 80px 4%;
    background-color: #333;
}

/* ===== CONTAINER DOS CARDS ===== */
section.portfolio .flex {
    display: flex;
    justify-content: center;
    gap: 32px;
    flex-wrap: wrap;
}

/* ===== CARD ===== */
.img-port {
    width: 1000px;
    height: 430px;               /* proporção ajustada p/ 16:9 */
    position: relative;
    overflow: hidden;
    border-radius: 24px;
    background: #000;
     display: flex;
    justify-content: center;
    align-items: center;
}

/* ===== IMAGEM ===== */
.img-port img {
    
    width: 900px;
    height: 399px;
    transition: transform 0.4s ease;
}

/* ===== EFEITO HOVER (IMAGEM) ===== */
.img-port:hover img {
    transform: scale(1.05);
}

/* ===== LEGENDA ===== */
.legenda {
    position: absolute;
    bottom: 0;
    width: 100%;
    padding: 24px;

    background: linear-gradient(
        to top,
        rgba(0, 0, 0, 0.9),
        rgba(0, 0, 0, 0)
    );

    color: #fff;
    transform: translateY(100%);
    transition: transform 0.4s ease;
}

/* ===== HOVER LEGENDA ===== */
.img-port:hover .legenda {
    transform: translateY(0);
}

/* ===== TEXTO ===== */
.legenda h3 {
    margin: 0;
    font-size: 20px;
    font-weight: 600;
}

.legenda p {
    margin-top: 8px;
    font-size: 14px;
    line-height: 1.5;
    opacity: 0.9;
}

/* ===== RESPONSIVO ===== */
@media (max-width: 768px) {
    .img-port {
        width: 100%;
        height: 480px;
    }
}


</style>