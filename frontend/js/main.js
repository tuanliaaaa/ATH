document.addEventListener('DOMContentLoaded', () => {
  // Theme Toggler
  const themeToggleBtn = document.getElementById('theme-toggle');
  const themeToggleMobileBtn = document.getElementById('theme-toggle-mobile');
  
  const setupThemeToggle = (btn) => {
    if(!btn) return;
    btn.addEventListener('click', () => {
      // Toggle body class and save to localStorage
      if (document.body.classList.contains('dark')) {
        document.body.classList.remove('dark');
        localStorage.setItem('color-theme', 'light');
        updateIcons(false);
      } else {
        document.body.classList.add('dark');
        localStorage.setItem('color-theme', 'dark');
        updateIcons(true);
      }
    });
  }

  const updateIcons = (isDark) => {
    document.querySelectorAll('.fa-moon').forEach(i => isDark ? i.classList.add('hidden') : i.classList.remove('hidden'));
    document.querySelectorAll('.fa-sun').forEach(i => isDark ? i.classList.remove('hidden') : i.classList.add('hidden'));
  }

  // Check initial theme from localStorage or system preference
  const isDarkInitial = localStorage.getItem('color-theme') === 'dark' || 
    (!('color-theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches);
  
  if (isDarkInitial) {
    document.body.classList.add('dark');
    updateIcons(true);
  } else {
    document.body.classList.remove('dark');
    updateIcons(false);
  }

  setupThemeToggle(themeToggleBtn);
  setupThemeToggle(themeToggleMobileBtn);

  // Sticky Navbar background change on scroll
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('shadow-md');
      navbar.classList.add('bg-white/90');
      navbar.classList.add('dark:bg-gray-900/90');
      navbar.style.backdropFilter = "blur(16px)";
    } else {
      navbar.classList.remove('shadow-md');
      navbar.classList.remove('bg-white/90');
      navbar.classList.remove('dark:bg-gray-900/90');
      navbar.style.backdropFilter = "blur(12px)";
    }
  });

  // Init AOS (Animate on Scroll)
  if (typeof AOS !== 'undefined') {
    AOS.init({
      duration: 800,
      once: true,
      offset: 100,
      easing: 'ease-out-cubic'
    });
  }

  // Setup GSAP Animations
  if (typeof gsap !== 'undefined') {
    // Hero Text Stagger
    gsap.from('.hero-anim', {
      y: 50,
      opacity: 0,
      duration: 1,
      stagger: 0.2,
      ease: 'power3.out',
      delay: 0.2
    });

    // Floating Abstract Elements in Hero
    const float1 = document.querySelector('.hero-float-1');
    const float2 = document.querySelector('.hero-float-2');
    if (float1) {
      gsap.to(float1, { y: -20, rotation: 5, duration: 3, repeat: -1, yoyo: true, ease: 'sine.inOut' });
    }
    if (float2) {
      gsap.to(float2, { y: 15, x: -15, rotation: -10, duration: 4, repeat: -1, yoyo: true, ease: 'sine.inOut', delay: 1 });
    }

    // Number Counter Animation
    const counters = document.querySelectorAll('.stat-counter');
    
    // Create an intersection observer for the counters
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.5
    };

    const counterObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = entry.target;
                const endVal = parseInt(target.getAttribute('data-target'));
                
                // Animate to target value
                gsap.to(target, {
                    innerHTML: endVal,
                    duration: 2,
                    snap: { innerHTML: 1 },
                    ease: "power2.out",
                    onUpdate: function() {
                      target.innerHTML = Math.ceil(this.targets()[0].innerHTML);
                    }
                });
                
                // Unobserve after animating once
                observer.unobserve(target);
            }
        });
    }, observerOptions);

    counters.forEach(counter => {
        counterObserver.observe(counter);
    });
  }

  // Testimonial Swiper Initialization
  try {
    if(document.querySelector('.testimonial-swiper') && typeof Swiper !== 'undefined') {
      new Swiper('.testimonial-swiper', {
        slidesPerView: 1,
        spaceBetween: 30,
        loop: true,
        autoplay: {
          delay: 5000,
          disableOnInteraction: false,
        },
        pagination: {
          el: '.swiper-pagination',
          clickable: true,
        },
        breakpoints: {
          768: { slidesPerView: 2 },
          1024: { slidesPerView: 3 }
        }
      });
    }
  } catch(e) {
    console.log('Swiper initialization error', e);
  }

  // Mobile menu toggle
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  
  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', () => {
      mobileMenu.classList.toggle('hidden');
    });
  }

  // Init VanillaTilt for 3D card effects
  if (typeof VanillaTilt !== 'undefined') {
    VanillaTilt.init(document.querySelectorAll("section .glass-card"), {
      max: 5,
      speed: 400,
      glare: true,
      "max-glare": 0.15,
      scale: 1.02
    });
  }
});
