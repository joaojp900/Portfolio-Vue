<template>
  <nav class="navbar">
    <div class="container">
     <div class="logo-footer">
          <a href="/"><img src="/img/Gemini_Generated_Image_g5y13gg5y13gg5y1-removebg-preview.png" alt="Logo do site" /></a>
        </div>
      <button @click="toggleMenu" class="menu-button">
        ☰
      </button>
      <ul :class="['menu', menuOpen ? 'open' : '']">
        <li><a href="/">Home</a></li>
        <li>
            <router-link to="/sobre" class="nav-link">
              Sobre
            </router-link>
          </li>
            <li>
            <router-link to="/contato" class="nav-link">
              Contato
            </router-link>
          </li>
      </ul>
    </div>
  </nav>
</template>

<script setup>
import { ref } from 'vue';

const menuOpen = ref(false);

const toggleMenu = () => {
  menuOpen.value = !menuOpen.value;
};
</script>

<style>

  .logo-footer img {
  max-height: 50px;
}

.navbar {
  background-color: #333;
  color: white;
  padding: 1rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: -8px;
}

.container {
  display: flex;
  justify-content: space-between;
  width: 100%;
  max-width: 1200px;
  margin: auto;
}

.logo {
  font-size: 1.5rem;
  font-weight: bold;
}

.menu-button {
  background: none;
  border: none;
  color: white;
  font-size: 1.5rem;
  cursor: pointer;
  display: none;
}

.menu {
  list-style: none;
  display: flex;
  gap: 1rem;
}

.menu li a {
  color: white;
  text-decoration: none;
  transition: color 0.3s;
}

.menu li a:hover {
  color: #ddd;
}

@media (max-width: 768px) {
  .menu-button {
    display: block;
  }
  
  .menu {
    display: none;
    flex-direction: column;
    position: absolute;
    top: 60px;
    left: 0;
    background-color: #333;
    width: 100%;
    padding: 1rem;
  }
  
  .menu.open {
    display: flex;
  }
}
</style>
