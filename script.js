onload = () => {
    const c = setTimeout(() => {
      document.body.classList.remove("not-loaded");
      clearTimeout(c);
    }, 1000);

    // Animação da carta saindo do envelope
    setTimeout(() => {
      const letter = document.querySelector('.letter');
      if (letter) {
        letter.style.transform = 'translateX(-25vmin) translateY(-5vmin)';
        letter.style.zIndex = '1';
        letter.style.opacity = '1';
      }
    }, 10000); // Após 10 segundos

    // Animação das partículas do fundo
    setInterval(() => {
      const particles = document.querySelectorAll('.bg-particle');
      particles.forEach(particle => {
        let currentLeft = parseFloat(particle.style.left.replace('%', '')) || Math.random() * 100;
        let currentTop = parseFloat(particle.style.top.replace('%', '')) || Math.random() * 100;
        
        // Movimento suave: adicionar deslocamento pequeno aleatório
        currentLeft += (Math.random() - 0.5) * 10; // -5% a +5%
        currentTop += (Math.random() - 0.5) * 10;
        
        // Limitar para não sair da tela
        currentLeft = Math.max(0, Math.min(100, currentLeft));
        currentTop = Math.max(0, Math.min(100, currentTop));
        
        particle.style.left = currentLeft + '%';
        particle.style.top = currentTop + '%';
      });
    }, 2000); // A cada 2 segundos
  };