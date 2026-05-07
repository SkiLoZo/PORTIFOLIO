/* ============================================================
   script.js — Portfólio Fernando Ott Wolinger Marcondes
   Funcionalidades: tema claro/escuro, menu mobile, validação
   de formulário, simulação de envio com modal.
   ============================================================ */

// ── Espera o DOM estar pronto ──────────────────────────────────
document.addEventListener('DOMContentLoaded', function () {

  // ==============================================================
  // 1. ALTERNÂNCIA DE TEMA CLARO / ESCURO
  // ==============================================================
  const body         = document.body;
  const themeToggle  = document.getElementById('theme-toggle');
  const themeIcon    = document.getElementById('theme-icon');

  // Verifica preferência salva ou preferência do sistema
  const savedTheme = localStorage.getItem('portfolio-theme');
  if (savedTheme === 'dark' || (!savedTheme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
    body.classList.remove('light-theme');
    body.classList.add('dark-theme');
    themeIcon.textContent = '☀️';
  }

  themeToggle.addEventListener('click', function () {
    const isDark = body.classList.contains('dark-theme');

    if (isDark) {
      // Muda para tema claro
      body.classList.remove('dark-theme');
      body.classList.add('light-theme');
      themeIcon.textContent = '🌙';
      localStorage.setItem('portfolio-theme', 'light');
    } else {
      // Muda para tema escuro
      body.classList.remove('light-theme');
      body.classList.add('dark-theme');
      themeIcon.textContent = '☀️';
      localStorage.setItem('portfolio-theme', 'dark');
    }
  });


  // ==============================================================
  // 2. MENU MOBILE — HAMBÚRGUER
  // ==============================================================
  const hamburger  = document.getElementById('hamburger');
  const mobileNav  = document.getElementById('mobile-nav');
  const mobileLinks = document.querySelectorAll('.nav-link-mobile');

  // Abre/fecha menu ao clicar no botão
  hamburger.addEventListener('click', function () {
    const isOpen = mobileNav.classList.toggle('open');
    hamburger.setAttribute('aria-expanded', isOpen.toString());
    mobileNav.setAttribute('aria-hidden', (!isOpen).toString());

    // Anima as barras do hambúrguer (transformação em X)
    const spans = hamburger.querySelectorAll('span');
    if (isOpen) {
      spans[0].style.transform = 'translateY(7.5px) rotate(45deg)';
      spans[1].style.opacity   = '0';
      spans[2].style.transform = 'translateY(-7.5px) rotate(-45deg)';
    } else {
      spans[0].style.transform = '';
      spans[1].style.opacity   = '';
      spans[2].style.transform = '';
    }
  });

  // Fecha o menu mobile ao clicar em qualquer link
  mobileLinks.forEach(function (link) {
    link.addEventListener('click', function () {
      mobileNav.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
      mobileNav.setAttribute('aria-hidden', 'true');
      const spans = hamburger.querySelectorAll('span');
      spans[0].style.transform = '';
      spans[1].style.opacity   = '';
      spans[2].style.transform = '';
    });
  });


  // ==============================================================
  // 3. DESTAQUE DO LINK ATIVO NA NAVEGAÇÃO (Scroll Spy)
  // ==============================================================
  const sections   = document.querySelectorAll('section[id]');
  const navLinks   = document.querySelectorAll('.nav-link');

  function updateActiveLink () {
    let current = '';
    sections.forEach(function (section) {
      // Considera a seção ativa se o topo já passou de 80px do viewport
      if (window.scrollY >= section.offsetTop - 80) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(function (link) {
      link.classList.remove('active');
      if (link.getAttribute('href') === '#' + current) {
        link.classList.add('active');
      }
    });
  }

  window.addEventListener('scroll', updateActiveLink);
  updateActiveLink(); // Executa na carga


  // ==============================================================
  // 4. VALIDAÇÃO E ENVIO DO FORMULÁRIO DE CONTATO
  // ==============================================================
  const btnEnviar    = document.getElementById('btn-enviar');
  const campoNome    = document.getElementById('nome');
  const campoEmail   = document.getElementById('email');
  const campoMsg     = document.getElementById('mensagem');
  const erroNome     = document.getElementById('erro-nome');
  const erroEmail    = document.getElementById('erro-email');
  const erroMsg      = document.getElementById('erro-mensagem');
  const modal        = document.getElementById('modal-sucesso');
  const modalNome    = document.getElementById('modal-nome');
  const btnFecharMod = document.getElementById('btn-fechar-modal');

  // Regex para validação de e-mail
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  // Limpa o erro de um campo ao focar nele
  [campoNome, campoEmail, campoMsg].forEach(function (campo) {
    campo.addEventListener('focus', function () {
      campo.classList.remove('error');
    });
  });

  // Função que valida todos os campos e retorna true se tudo ok
  function validarFormulario () {
    let valido = true;

    // Reseta mensagens de erro anteriores
    erroNome.textContent  = '';
    erroEmail.textContent = '';
    erroMsg.textContent   = '';
    campoNome.classList.remove('error');
    campoEmail.classList.remove('error');
    campoMsg.classList.remove('error');

    // Valida nome (obrigatório, mínimo 3 caracteres)
    const nome = campoNome.value.trim();
    if (nome === '') {
      erroNome.textContent = 'O nome é obrigatório.';
      campoNome.classList.add('error');
      valido = false;
    } else if (nome.length < 3) {
      erroNome.textContent = 'O nome deve ter ao menos 3 caracteres.';
      campoNome.classList.add('error');
      valido = false;
    }

    // Valida e-mail (obrigatório e formato válido)
    const email = campoEmail.value.trim();
    if (email === '') {
      erroEmail.textContent = 'O e-mail é obrigatório.';
      campoEmail.classList.add('error');
      valido = false;
    } else if (!emailRegex.test(email)) {
      erroEmail.textContent = 'Informe um e-mail válido (ex: usuario@dominio.com).';
      campoEmail.classList.add('error');
      valido = false;
    }

    // Valida mensagem (obrigatória, mínimo 10 caracteres)
    const mensagem = campoMsg.value.trim();
    if (mensagem === '') {
      erroMsg.textContent = 'A mensagem é obrigatória.';
      campoMsg.classList.add('error');
      valido = false;
    } else if (mensagem.length < 10) {
      erroMsg.textContent = 'A mensagem deve ter ao menos 10 caracteres.';
      campoMsg.classList.add('error');
      valido = false;
    }

    return valido;
  }

  // Clique no botão de envio
  btnEnviar.addEventListener('click', function () {
    if (validarFormulario()) {
      // Guarda o nome para exibir no modal
      const nomeUsuario = campoNome.value.trim();
      modalNome.textContent = nomeUsuario;

      // Limpa o formulário após validação bem-sucedida (simula envio)
      campoNome.value  = '';
      campoEmail.value = '';
      campoMsg.value   = '';

      // Exibe o modal de confirmação
      modal.classList.add('show');
      modal.setAttribute('aria-hidden', 'false');
      btnFecharMod.focus(); // Acessibilidade: foca no botão de fechar
    }
  });

  // Fecha o modal ao clicar no botão "Fechar"
  btnFecharMod.addEventListener('click', function () {
    modal.classList.remove('show');
    modal.setAttribute('aria-hidden', 'true');
    btnEnviar.focus();
  });

  // Fecha o modal ao clicar fora da caixa (no overlay escuro)
  modal.addEventListener('click', function (e) {
    if (e.target === modal) {
      modal.classList.remove('show');
      modal.setAttribute('aria-hidden', 'true');
    }
  });

  // Fecha o modal com a tecla Escape
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && modal.classList.contains('show')) {
      modal.classList.remove('show');
      modal.setAttribute('aria-hidden', 'true');
    }
  });


  // ==============================================================
  // 5. ANIMAÇÃO DE ENTRADA DAS SEÇÕES (Intersection Observer)
  // ==============================================================
  // Adiciona classe "visible" quando o elemento entra na tela
  const observerOptions = { threshold: 0.12 };

  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target); // Anima só uma vez
      }
    });
  }, observerOptions);

  // Observa cards, blocos e itens de timeline
  document.querySelectorAll(
    '.portfolio-card, .formation-block, .hobby-card, .timeline-item, .course-item, .lang-item'
  ).forEach(function (el) {
    el.classList.add('fade-item');
    observer.observe(el);
  });

});

// Estilos de animação injetados via JS para não poluir o CSS principal
(function () {
  const style = document.createElement('style');
  style.textContent = `
    .fade-item {
      opacity: 0;
      transform: translateY(22px);
      transition: opacity 0.55s ease, transform 0.55s ease;
    }
    .fade-item.visible {
      opacity: 1;
      transform: translateY(0);
    }
  `;
  document.head.appendChild(style);
})();
