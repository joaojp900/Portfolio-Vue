<template>
  <footer class="footer">
    <div class="interface">

      <!-- Linha superior -->
      <div class="line-footer top">
        <div class="logo-footer">
          <img src="/img/Gemini_Generated_Image_g5y13gg5y13gg5y1.png" alt="Logo do site" />
        </div>

        <div class="btn-social">
          <a
            href="https://github.com/joaojp900"
            target="_blank"
            rel="noopener"
            aria-label="GitHub"
          >
            <i class="bi bi-github"></i>
          </a>

          <a
            href="https://www.linkedin.com/in/joao-pedro-gabriel/"
            target="_blank"
            rel="noopener"
            aria-label="LinkedIn"
          >
            <i class="bi bi-linkedin"></i>
          </a>
        </div>
      </div>

      <!-- Linha inferior -->
      <div class="line-footer bottom">
        <p>
          <i class="bi bi-envelope"></i>
          <a href="mailto:joaojpwa@gmail.com">joaojpwa@gmail.com</a>
        </p>
      </div>

    </div>
  </footer>
</template>


<style scoped>
.footer {
  padding: 40px;
  background-color: #0d0d0d;
}

.interface {
  max-width: 1200px;
  margin: 0 auto;
}

.line-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 20px 0;
}

.line-footer.top {
  border-bottom: 1px solid #2a2a2a;
}

.line-footer.bottom {
  border-top: 2px solid #00ff08;
  justify-content: center;
}

.logo-footer img {
  max-height: 50px;
}

.btn-social {
  display: flex;
  gap: 10px;
}

.btn-social a {
  width: 55px;
  height: 55px;
  border-radius: 50%;
  background-color: #00ff08;
  color: #000;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.btn-social a:hover {
  transform: scale(1.08);
  box-shadow: 0 0 12px rgba(0, 255, 8, 0.6);
}

.line-footer.bottom p {
  color: #fff;
  font-size: 16px;
}

.line-footer.bottom i {
  color: #00ff08;
  font-size: 20px;
  margin-right: 8px;
}

.line-footer.bottom a {
  color: #fff;
  text-decoration: none;
}

.line-footer.bottom a:hover {
  text-decoration: underline;
}
</style>
