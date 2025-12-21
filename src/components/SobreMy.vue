<template>
    <section class="sobre">
    <div class="interface">
        <div class="flex">
            <div class="img">
                <img src="/img/2.jpg" alt="">
            </div><!--img-sobre-->

            <div class="txt-sobre">
                <h2>Muito Prazer,<span>SOU JOÃO PEDRO GABRIEL.</span></h2>
                <p>Sou Analista de Dados, com formação técnica em Análise e Desenvolvimento de Sistemas e atualmente curso Ciência da Computação. Minha atuação é orientada à análise, modelagem e interpretação de dados, com foco em gerar insights estratégicos e apoiar a tomada de decisão.</p>

                <p>Atuo também como <strong>Analista de Dados voluntário</strong>, contribuindo com a organização, tratamento e análise de informações para apoiar iniciativas sociais e processos internos, desenvolvendo indicadores, relatórios e dashboards voltados à eficiência e ao impacto.</p>

                <p>Minha experiência consolidou competências como raciocínio analítico, visão sistêmica e comunicação de dados, com atuação focada em <strong>Data Analytics e Business Intelligence</strong>, aprendizado contínuo e geração de valor por meio de dados.</p>

                <div class="btn-social">
                    <a href="https://github.com/joaojp900"><button><i class="bi bi-github"></i></button></a>
                    <a href="https://www.linkedin.com/in/joao-pedro-gabriel/"><button><i class="bi bi-linkedin"></i></button></a>
                </div>
            </div><!--img-Sobre-->

        </div><!--flex-->
    </div><!--interface-->
    </section><!--Sobre-->
</template>
 
<style scoped>
section.sobre{
    padding: 40px 4%;
    background-color:#333 ;
}
section.sobre .flex{
    align-items: center;
    gap: 60px;
}
.sobre .txt-sobre{
   color: #fff; 
}
.sobre .txt-sobre h2{
    font-size: 40px;
    line-height: 40px;
    margin-bottom: 30px;
}
.sobre .txt-sobre h2 span{
    color: #00ff08;
    display: block;
}
.sobre .txt-sobre p{
    margin: 20px 0;
    text-align: justify;
}
.sobre .txt-sobre .btn-social button{
    width: 60px;
    height: 60px;
    border-radius: 50%;
    border: none;
    background-color: #00ff08;
    font-size: 22px;
    cursor: pointer;
    margin: 0 5px;
    transition: .2s;
}
button:hover{
    box-shadow: 0px 0px 8px #00ff08;
    transform: scale(1.05);
}
img{
 width:680px;          /* controla o tamanho */
  max-width: 100%;
  height: auto;
  border-radius: 12px;  
}

</style>