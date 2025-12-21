<template>
  <section class="contato">
    <div class="container">
  <div class="contato-grid">
    <div class="contato-texto">
      <h2>Contato</h2>
      <p class="subtitle">
        Vamos alinhar expectativas e gerar valor.<br />
        Preencha o formulário abaixo.
      </p>
    </div>

    <form class="contato-form" @submit.prevent="enviarFormulario">
      <div class="input-group">
        <input type="text" v-model="form.nome" placeholder=" " required />
        <label>Nome</label>
      </div>

      <div class="input-group">
        <input type="email" v-model="form.email" placeholder=" " required />
        <label>Email</label>
      </div>

      <div class="input-group">
        <textarea rows="5" v-model="form.mensagem" placeholder=" " required></textarea>
        <label>Mensagem</label>
      </div>

      <button type="submit">Enviar mensagem</button>
    </form>
  </div>
</div>

  </section>
</template>

<script>
export default {
  name: "ContatoForm",
  data() {
    return {
      form: {
        nome: "",
        email: "",
        mensagem: ""
      }
    };
  },
  methods: {
    enviarFormulario() {
      // Placeholder estratégico para API / Email Service
     const telefone = "5511991882559"; // Ex: 5511999999999

          const mensagem = `
        Olá! Gostaria de entrar em contato.
        Nome: ${this.form.nome}
        Email: ${this.form.email}
        Mensagem: ${this.form.mensagem}`;

    const mensagemEncoded = encodeURIComponent(mensagem.trim());

    const url = `https://wa.me/${telefone}?text=${mensagemEncoded}`;

    window.open(url, "_blank");
    }
  }
};
</script>

<style scoped>
.contato {
  padding: 120px 20px;
  background: #0f0f0f;
  color: #fff;
}

/* container mais largo para desktop */
.container {
  max-width: 1100px;
  margin: 0 auto;
}

/* GRID PRINCIPAL */
.contato-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 80px;
  align-items: center;
}

/* TEXTO */
.contato-texto  {
  font-size: 2.6rem;
  margin-bottom: 12px;
  font-weight: 600;
  text-align: left;
}
h2{
   font-size: 2.6rem;
  margin-bottom: 12px;
  font-weight: 600;
  text-align: center;
}

.subtitle {
  color: #9b9b9b;
  font-size: 1rem;
  line-height: 1.6;
  max-width: 420px;
}

/* FORM */
.contato-form {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

/* INPUTS */
.input-group {
  position: relative;
}

.input-group input,
.input-group textarea {
  width: 100%;
  padding: 18px 16px;
  background: transparent;
  border: 1px solid #2e2e2e;
  border-radius: 14px;
  color: #fff;
  font-size: 0.95rem;
  outline: none;
}

.input-group textarea {
  resize: none;
  min-height: 140px;
}

.input-group input:focus,
.input-group textarea:focus {
  border-color: #00ff99;
}

/* LABEL FLUTUANTE */
.input-group label {
  position: absolute;
  left: 16px;
  top: 50%;
  transform: translateY(-50%);
  color: #7d7d7d;
  font-size: 0.8rem;
  pointer-events: none;
  transition: 0.25s ease;
  background: #0f0f0f;
  padding: 0 6px;
}

.input-group input:focus + label,
.input-group input:not(:placeholder-shown) + label,
.input-group textarea:focus + label,
.input-group textarea:not(:placeholder-shown) + label {
  top: -8px;
  font-size: 0.7rem;
  color: #00ff99;
}

/* BOTÃO */
button {
  margin-top: 8px;
  padding: 18px;
  border-radius: 16px;
  border: none;
  background: #00ff99;
  color: #000;
  font-weight: 600;
  cursor: pointer;
  transition: 0.25s;
}

button:hover {
  background: #00cc7a;
  transform: translateY(-1px);
}

/* RESPONSIVO */
@media (max-width: 900px) {
  .contato-grid {
    grid-template-columns: 1fr;
    gap: 50px;
  }

  .contato-texto h2,
  .subtitle {
    text-align: center;
    max-width: 100%;
  }
}



</style>
