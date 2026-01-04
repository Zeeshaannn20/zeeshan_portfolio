document.addEventListener("DOMContentLoaded", (event) => {
    
    // 1. PRELOADER
    const counter = document.querySelector('.counter');
    let count = 0;
    
    const interval = setInterval(() => {
        count += Math.floor(Math.random() * 10) + 1;
        if (count > 100) count = 100;
        counter.innerText = count + '%';
        
        if (count === 100) {
            clearInterval(interval);
            gsap.to('.preloader', {
                yPercent: -100,
                duration: 1,
                ease: 'power4.inOut',
                onComplete: startSite
            });
        }
    }, 30);

    // 2. LIBRARY SETUP
    gsap.registerPlugin(ScrollTrigger);

    const lenis = new Lenis({
        smooth: true,
        lerp: 0.05
    });

    function raf(time) {
        lenis.raf(time);
        requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    // 3. MOUSE FOLLOWER
    const follower = document.querySelector('.mouse-follower');
    const hoverables = document.querySelectorAll('.hoverable');

    window.addEventListener('mousemove', (e) => {
        gsap.to(follower, {
            x: e.clientX,
            y: e.clientY,
            duration: 0.1
        });
    });

    hoverables.forEach(el => {
        el.addEventListener('mouseenter', () => {
            gsap.to(follower, { scale: 3, backgroundColor: 'white', mixBlendMode: 'difference' });
        });
        el.addEventListener('mouseleave', () => {
            gsap.to(follower, { scale: 1, backgroundColor: 'transparent' });
        });
    });

    // 4. ANIMATIONS
    function startSite() {
        const tl = gsap.timeline();
        
        tl.from('.hero-text', {
            y: 150, opacity: 0, stagger: 0.1, duration: 1.2, ease: 'power4.out'
        })
        .to('.hero-img-container', {
            scale: 1, opacity: 1, duration: 1, ease: 'power2.out'
        }, "-=1")
        .to('.hero-sub', {
            y: 0, opacity: 1, duration: 1
        }, "-=0.5");

        gsap.to('.marquee-content', {
            xPercent: -50, repeat: -1, duration: 25, ease: 'linear'
        });

        gsap.to('.parallax-img', {
            scale: 1.2, yPercent: 10,
            scrollTrigger: {
                trigger: '.hero-img-container', start: 'top center', scrub: true
            }
        });

        // Horizontal Scroll: Adjusted for 6 Slides
        let sections = gsap.utils.toArray(".h-section");
        gsap.to(sections, {
            xPercent: -100 * (sections.length - 1),
            ease: "none",
            scrollTrigger: {
                trigger: ".horizontal-wrapper",
                pin: true,
                scrub: 1,
                end: "+=5000" // Longer scroll for more content
            }
        });

        gsap.from('.glass-card', {
            y: 50, opacity: 0, stagger: 0.2,
            scrollTrigger: { trigger: '#education', start: 'top 75%' }
        });

        gsap.utils.toArray('.exp-item').forEach(item => {
            gsap.from(item, {
                y: 30, opacity: 0,
                scrollTrigger: { trigger: item, start: 'top 85%' }
            });
        });
    }
});