document.addEventListener("DOMContentLoaded", () => {
  const sections = document.querySelectorAll("section");
  const links = document.querySelectorAll(".menu a");
  let current = document.querySelector("section.active");

  // =============================
  // Função para animar Skills
  // =============================
  function animateSkills() {
    const skillsSection = document.getElementById("skills");
    if (skillsSection.classList.contains("active")) {
      const progressBars = skillsSection.querySelectorAll(".progress-bar");
      progressBars.forEach(bar => {
        const width = bar.getAttribute("data-width");
        bar.style.transition = "width 1.5s ease-in-out";
        bar.style.width = width;
      });
    }
  }

  // =============================
  // Função para animar cards do Sobre
  // =============================
  function animateAboutCards() {
    const aboutSection = document.getElementById("about");
    if (aboutSection.classList.contains("active")) {
      const cards = aboutSection.querySelectorAll(".card");
      cards.forEach((card, index) => {
        setTimeout(() => {
          card.classList.add("active");
        }, index * 200);
      });
    }
  }

  // =============================
  // Função para trocar seções
  // =============================
  function changeSection(targetId) {
    const targetSection = document.getElementById(targetId);

    if (targetSection && targetSection !== current) {
      current.classList.remove("active");
      current.classList.add("exit-left");

      targetSection.classList.remove("exit-left");
      targetSection.classList.add("active");

      current = targetSection;

      animateSkills();
      animateAboutCards();
    }
  }

  // =============================
  // Navegação do menu
  // =============================
  links.forEach(link => {
    link.addEventListener("click", e => {
      e.preventDefault();
      const targetId = link.getAttribute("data-target");
      changeSection(targetId);
    });
  });

  // =============================
  // Sticky Navbar + Scroll Button
  // =============================
  let nav = document.querySelector("nav");
  let scrollBtn = document.querySelector(".scroll-button a");

  window.onscroll = function () {
    if (document.documentElement.scrollTop > 20) {
      nav.classList.add("sticky");
      if (scrollBtn) scrollBtn.style.display = "block";
    } else {
      nav.classList.remove("sticky");
      if (scrollBtn) scrollBtn.style.display = "none";
    }
  };

  // =============================
  // Side Navigation Menu
  // =============================
  let body = document.querySelector("body");
  let navBar = document.querySelector(".navbar");
  let menuBtn = document.querySelector(".menu-btn");
  let cancelBtn = document.querySelector(".cancel-btn");

  function hideNavMenu() {
    navBar.classList.remove("active");
    if (menuBtn) {
      menuBtn.style.opacity = "1";
      menuBtn.style.pointerEvents = "auto";
    }
    body.style.overflow = "auto";
    if (scrollBtn) scrollBtn.style.pointerEvents = "auto";
  }

  if (menuBtn) {
    menuBtn.onclick = function () {
      navBar.classList.add("active");
      menuBtn.style.opacity = "0";
      menuBtn.style.pointerEvents = "none";
      body.style.overflow = "hidden";
      if (scrollBtn) scrollBtn.style.pointerEvents = "none";
    };
  }

  if (cancelBtn) {
    cancelBtn.onclick = hideNavMenu;
  }

  let navLinks = document.querySelectorAll(".menu li a");
  navLinks.forEach(link => {
    link.addEventListener("click", hideNavMenu);
  });

  // Executa animações se já ativos
  animateSkills();
  animateAboutCards();
});

// =============================
// Animação dos projetos ao rolar
// =============================
document.addEventListener("DOMContentLoaded", () => {
  const projectBoxes = document.querySelectorAll(".projects .box");

  function animateProjects() {
    const triggerBottom = window.innerHeight * 0.85;
    projectBoxes.forEach(box => {
      const boxTop = box.getBoundingClientRect().top;
      if (boxTop < triggerBottom) {
        box.classList.add("active");
      }
    });
  }

  window.addEventListener("scroll", animateProjects);
  animateProjects();
});

// =============================
// Observer para cards e serviços
// =============================
document.addEventListener("DOMContentLoaded", () => {
  const projectBoxes = document.querySelectorAll(".projects .box");
  const serviceCards = document.querySelectorAll(".service-card");

  const observerOptions = { root: null, threshold: 0.15 };
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if(entry.isIntersecting){
        entry.target.classList.add("active");
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  projectBoxes.forEach(box => observer.observe(box));
  serviceCards.forEach(card => observer.observe(card));
});

// =============================
// Fundo Estrelado
// =============================
document.addEventListener('DOMContentLoaded', () => {
  const starsContainers = document.querySelectorAll('.stars');
  starsContainers.forEach(container => {
    for (let i = 0; i < 50; i++) {
      const star = document.createElement('div');
      star.className = 'star';
      container.appendChild(star);
    }
  });
});

class BackgroundStar {
  constructor(canvasWidth, canvasHeight) {
    this.canvasWidth = canvasWidth;
    this.canvasHeight = canvasHeight;
    this.reset();
  }
  reset() {
    this.x = Math.random() * this.canvasWidth;
    this.y = Math.random() * this.canvasHeight;
    this.size = Math.random() * 2 + 1;
    this.speed = Math.random() * 0.15 + 0.05;
    this.alpha = Math.random() * 0.5 + 0.6;
  }
  update() {
    this.x -= this.speed;
    if (this.x < 0) this.x = this.canvasWidth;
  }
  draw(ctx) {
    ctx.save();
    ctx.globalAlpha = this.alpha;
    const gradient = ctx.createRadialGradient(this.x, this.y, 0, this.x, this.y, this.size * 2.2);
    gradient.addColorStop(0, "#5bb0f5");
    gradient.addColorStop(1, "transparent");
    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size * 2.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
}

class ShootingStar {
  constructor(canvasWidth, canvasHeight) {
    this.canvasWidth = canvasWidth;
    this.canvasHeight = canvasHeight;
    this.reset();
  }
  reset() {
    this.x = Math.random() * this.canvasWidth;
    this.y = Math.random() * (this.canvasHeight / 2);
    this.length = Math.random() * 60 + 40;
    this.speed = Math.random() * 8 + 8;
    this.angle = Math.PI / 4;
    this.opacity = Math.random() * 0.5 + 0.7;
    this.active = Math.random() > 0.97;
    this.tailHeight = 2;
    this.blinkPhase = Math.random() * Math.PI * 2;
  }
  update() {
    if (!this.active) {
      if (Math.random() > 0.995) this.active = true;
      return;
    }
    this.x += this.speed * Math.cos(this.angle);
    this.y += this.speed * Math.sin(this.angle);
    this.blinkPhase += 0.05;
    if (this.x > this.canvasWidth || this.y > this.canvasHeight) {
      this.reset();
      this.active = false;
    }
  }
  draw(ctx) {
    if (!this.active) return;
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    ctx.translate(this.x, this.y);
    ctx.rotate(this.angle);
    const gradient = ctx.createLinearGradient(0, 0, -this.length, 0);
    gradient.addColorStop(0, `rgba(137, 205, 245, ${this.opacity})`);
    gradient.addColorStop(1, "transparent");
    ctx.strokeStyle = gradient;
    ctx.lineWidth = this.tailHeight;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(-this.length, 0);
    ctx.stroke();
    ctx.fillStyle = `rgba(137, 205, 245, ${this.opacity})`;
    ctx.beginPath();
    ctx.arc(0, 0, 2.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
}

function initStars(canvas) {
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  let width = canvas.clientWidth;
  let height = canvas.clientHeight;
  canvas.width = width;
  canvas.height = height;

  const stars = [];
  const shootingStars = [];

  for (let i = 0; i < 150; i++) stars.push(new BackgroundStar(width, height));
  for (let i = 0; i < 8; i++) shootingStars.push(new ShootingStar(width, height));

  let frame = 0;
  function animate() {
    frame++;
    if (frame % 2 === 0) {
      ctx.clearRect(0, 0, width, height);
      stars.forEach(star => { star.update(); star.draw(ctx); });
      shootingStars.forEach(star => { star.update(); star.draw(ctx); });
    }
    requestAnimationFrame(animate);
  }
  animate();

  window.addEventListener("resize", () => {
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    canvas.width = width;
    canvas.height = height;
    stars.forEach(star => star.reset());
    shootingStars.forEach(star => star.reset());
  });
}

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll(".stars-canvas").forEach(canvas => initStars(canvas));
});

// =============================
// Mindmap com ramificações
// =============================
function renderMindmap() {
  const mindmap = document.querySelector('.mindmap');
  if (!mindmap) return;

  const svg = document.querySelector('.connections');
  const centerImg = document.querySelector('.center img');
  const branches = document.querySelectorAll('.branch');
  if (!centerImg || branches.length === 0) return;

  const rect = mindmap.getBoundingClientRect();
  const centerRect = centerImg.getBoundingClientRect();

  // Ponto central do mapa
  const centerX = centerRect.left + centerRect.width / 2 - rect.left;
  const centerY = centerRect.top + centerRect.height / 2 - rect.top;

  // Raio ajustado para manter separação
  const radius = 450;

  // Ângulo base e ajuste vertical para 3 cards por lado
  const baseAngle = Math.PI / 4;
  const angleOffset = Math.PI / 6;

  svg.innerHTML = "";

  branches.forEach((card, i) => {
    // Divisão em 3 cards à esquerda e 3 à direita
    const side = i < 3 ? -1 : 1; // -1 para esquerda, 1 para direita
    const index = i % 3; // Índice dentro do grupo de 3

    // Ângulo ajustado para simetria perfeita
    const angle = baseAngle * (index - 1); // Mesmo ângulo para ambos os lados, apenas o side inverte

    // Posição em círculo com simetria
    const x = centerX + (radius * side * Math.cos(angle));
    const y = centerY + (radius * 0.7 * Math.sin(angle));

    // Posiciona o card dinamicamente
    card.style.position = "absolute";
    card.style.left = `${x - card.offsetWidth / 2}px`;
    card.style.top = `${y - card.offsetHeight / 2}px`;

    // Linha com simetria no ponto de controle
    const controlOffset = 100;
    const controlX = centerX + (radius / 2 * side) * Math.cos(angle); // Simetria no eixo X
    const controlY = centerY; // Ponto de controle no mesmo nível vertical do centro para simetria

    const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
    const d = `M ${centerX},${centerY} Q ${controlX},${controlY} ${x},${y}`;
    path.setAttribute("d", d);

    // Cores das linhas correspondentes aos cards
    const lineColors = ['#3b82f6', '#3b82f6', '#3b82f6', '#1e3a8a', '#1e3a8a','#1e3a8a'];
    path.setAttribute("stroke", lineColors[i % lineColors.length]);
    path.setAttribute("stroke-width", "4");
    path.setAttribute("fill", "none");
    path.setAttribute("stroke-linecap", "round");

    // Cores dos cards (tons de azul)
    const cardColors = ['#60a5fa', '#3b82f6', '#2563eb', '#1e40af', '#1e3a8a', '#1e40af'];
    card.style.background = cardColors[i % cardColors.length];

    svg.appendChild(path);
  });
}

// Redesenha no redimensionamento
window.addEventListener("resize", () => {
  requestAnimationFrame(renderMindmap);
});

// Redesenha após carregar
window.addEventListener("load", () => {
  setTimeout(renderMindmap, 200);
});


