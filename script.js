
const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");

if (menuToggle && nav) {
  menuToggle.addEventListener("click", () => {
    nav.classList.toggle("active");

    const menuAberto = nav.classList.contains("active");

    menuToggle.textContent = menuAberto ? "✕" : "☰";
    menuToggle.setAttribute("aria-label", menuAberto ? "Fechar menu" : "Abrir menu");
  });

  document.querySelectorAll(".nav a").forEach(link => {
    link.addEventListener("click", () => {
      nav.classList.remove("active");
      menuToggle.textContent = "☰";
      menuToggle.setAttribute("aria-label", "Abrir menu");
    });
  });
}
