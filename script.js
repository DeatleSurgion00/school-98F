document.addEventListener('DOMContentLoaded', () => {
    
    const menu = document.querySelector('.menu');
    const hamburger = document.querySelector('.hamburger');
    const menuLinksContainer = document.querySelector('.menu-links');
    const links = document.querySelectorAll('a[href^="#"]');

   
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            menu.classList.add('scrolled');
        } else {
            menu.classList.remove('scrolled');
        }
    });

   
    if (hamburger) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            menuLinksContainer.classList.toggle('active');
        });
    }

   
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                const offset = menu.offsetHeight;
                const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - offset;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });

               
                hamburger.classList.remove('active');
                menuLinksContainer.classList.remove('active');
            }
        });
    });


    const modal = document.getElementById('feedbackModal');
    const openBtns = [
        document.getElementById('openModalBtn'),
        document.getElementById('heroFeedbackBtn')
    ];
    const closeBtn = document.getElementById('closeModalBtn');
    const feedbackForm = document.getElementById('feedbackForm');

    const openModal = () => {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden'; // Prevent scroll
    };

    const closeModal = () => {
        modal.classList.remove('active');
        document.body.style.overflow = ''; // Restore scroll
    };

    openBtns.forEach(btn => {
        if (btn) btn.addEventListener('click', openModal);
    });

    if (closeBtn) closeBtn.addEventListener('click', closeModal);

    
    if (modal) {
        modal.querySelector('.modal-overlay').addEventListener('click', closeModal);
    }

   
    if (feedbackForm) {
        feedbackForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const formData = new FormData(feedbackForm);
            const data = Object.fromEntries(formData.entries());
            
            console.log('Form Submitted:', data);
            
          
            alert(`Спасибо, ${data.name}! Мы получили ваше сообщение и свяжемся с вами по адресу ${data.email}.`);
            
            feedbackForm.reset();
            closeModal();
        });
    }

   
    const gallery = document.querySelector('.gallery');
    const prevBtn = document.getElementById('prevButton');
    const nextBtn = document.getElementById('nextButton');

    if (gallery && prevBtn && nextBtn) {
        const scrollAmount = 350;

        prevBtn.addEventListener('click', () => {
            gallery.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
        });

        nextBtn.addEventListener('click', () => {
            gallery.scrollBy({ left: scrollAmount, behavior: 'smooth' });
        });
    }

    
    const revealElements = [
        ...document.querySelectorAll('.section-title'),
        ...document.querySelectorAll('.feature-card'),
        ...document.querySelectorAll('.gallery-item'),
        ...document.querySelectorAll('.about-content'),
        ...document.querySelectorAll('.map-container')
    ];

    const observerOptions = {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    };

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                revealObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);

    revealElements.forEach(el => {
        el.classList.add('reveal');
        revealObserver.observe(el);
    });


    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const video = document.querySelector('.preview-container video');
        if (video) {
            video.style.transform = `translateY(${scrolled * 0.2}px)`;
        }
    });
});