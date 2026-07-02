document.addEventListener('DOMContentLoaded', () => {
  // ==========================================================================
  // 1. Inicialização do AOS (Animate On Scroll)
  // ==========================================================================
  if (typeof AOS !== 'undefined') {
    AOS.init({
      duration: 1000,    // Duração da animação em milissegundos
      once: true,        // Executar animação apenas uma vez ao rolar
      offset: 80,       // Distância do trigger a partir do fundo da tela
      easing: 'ease-out-quad' // Tipo de transição
    });
  }

  // ==========================================================================
  // 2. Controle do Menu Superior (Header Scrolled)
  // ==========================================================================
  const header = document.querySelector('header');
  const checkScroll = () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };
  
  window.addEventListener('scroll', checkScroll);
  checkScroll(); // Executar na inicialização caso a página recarregue com scroll ativo

  // ==========================================================================
  // 3. Menu Mobile (Hambúrguer)
  // ==========================================================================
  const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
  const navMenu = document.querySelector('.nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  const toggleMenu = () => {
    mobileMenuBtn.classList.toggle('active');
    navMenu.classList.toggle('active');
    // Prevenir scroll do body quando o menu estiver aberto
    document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
  };

  mobileMenuBtn.addEventListener('click', toggleMenu);

  // Fechar menu mobile ao clicar em um link
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (navMenu.classList.contains('active')) {
        toggleMenu();
      }
    });
  });

  // ==========================================================================
  // 4. Scroll Spy (Realce Ativo de Links na Rolagem)
  // ==========================================================================
  const sections = document.querySelectorAll('section, header');
  const scrollSpyOptions = {
    root: null,
    rootMargin: '-20% 0px -60% 0px', // Aciona quando a seção está cobrindo a parte central da tela
    threshold: 0
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        if (!id) return;
        
        navLinks.forEach(link => {
          const href = link.getAttribute('href');
          if (href === `#${id}`) {
            link.classList.add('active');
          } else {
            link.classList.remove('active');
          }
        });
      }
    });
  }, scrollSpyOptions);

  sections.forEach(section => {
    if (section.getAttribute('id')) {
      observer.observe(section);
    }
  });

  // ==========================================================================
  // 5. Simulação de Envio de Formulário de Contato
  // ==========================================================================
  const contactForm = document.getElementById('studio-contact-form');
  const formNotification = document.getElementById('form-notification');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const submitBtn = contactForm.querySelector('button[type="submit"]');
      const originalText = submitBtn.textContent;
      
      // Estado de carregamento poético
      submitBtn.textContent = 'ENVIANDO SUA MENSAGEM...';
      submitBtn.disabled = true;
      
      // Simulação de chamada de API (1.5 segundos)
      setTimeout(() => {
        const nameInput = document.getElementById('form-name');
        const name = nameInput ? nameInput.value.trim() : 'Bailarino(a)';
        
        // Mensagem de sucesso acolhedora e sensível
        formNotification.innerHTML = `
          <strong>Querido(a) ${name}, sua mensagem voou até nós!</strong><br>
          Com o mesmo carinho com que você escreveu, nós iremos te responder em breve. 
          Aguarde nosso toque no WhatsApp ou e-mail para darmos os primeiros passos juntos.
        `;
        formNotification.className = 'form-notification success';
        
        // Reset do formulário e reabilitação do botão
        contactForm.reset();
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
        
        // Rolar suavemente até o aviso de notificação
        formNotification.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        
        // Esconder notificação após 10 segundos
        setTimeout(() => {
          formNotification.className = 'form-notification';
          formNotification.innerHTML = '';
        }, 10000);
        
      }, 1500);
    });
  }
});
