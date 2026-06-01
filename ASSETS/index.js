document.addEventListener("DOMContentLoaded", () => {
    
    // --- Mobile Navigation Controller ---
    const hamburger = document.getElementById("hamburger");
    const navLinks = document.getElementById("nav-links");
    const navItems = document.querySelectorAll(".nav-item");

    hamburger.addEventListener("click", () => {
        navLinks.classList.toggle("open");
        const icon = hamburger.querySelector("i");
        if (navLinks.classList.contains("open")) {
            icon.classList.remove("fa-bars");
            icon.classList.add("fa-times");
        } else {
            icon.classList.remove("fa-times");
            icon.classList.add("fa-bars");
        }
    });

    // Close menu when links are executed
    navItems.forEach(item => {
        item.addEventListener("click", () => {
            navLinks.classList.remove("open");
            const icon = hamburger.querySelector("i");
            icon.classList.remove("fa-times");
            icon.classList.add("fa-bars");
        });
    });

    // --- Dynamic Scroll Synchronization (Intersection Observer) ---
    const sections = document.querySelectorAll("section");
    const observerOptions = {
        root: null,
        rootMargin: "-20% 0px -60% 0px", // Focus targets execution near upper-mid viewpoint
        threshold: 0
    };

    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const activeId = entry.target.getAttribute("id");
                navItems.forEach(item => {
                    if (item.getAttribute("href") === `#${activeId}`) {
                        item.classList.add("active");
                    } else {
                        item.classList.remove("active");
                    }
                });
            }
        });
    }, observerOptions);

    sections.forEach(section => sectionObserver.observe(section));


    // --- High Fidelity Carousel Engine ---
    const track = document.getElementById("carousel-track");
    const slides = Array.from(track.children);
    const nextButton = document.getElementById("nextBtn");
    const prevButton = document.getElementById("prevBtn");
    const dotContainer = document.getElementById("carousel-dots");
    
    let currentIndex = 0;

    // Generate Dot indicators based on layout volume
    slides.forEach((_, idx) => {
        const dot = document.createElement("div");
        dot.classList.add("dot");
        if (idx === 0) dot.classList.add("active");
        dot.setAttribute("data-index", idx);
        dotContainer.appendChild(dot);
    });

    const dots = Array.from(dotContainer.children);

    const updateCarouselPosition = (index) => {
        // Shift track position based on matrix index offset width
        track.style.transform = `translateX(-${index * 50}%)`;
        
        slides.forEach((slide, idx) => {
            if (idx === index) {
                slide.classList.add("active");
            } else {
                slide.classList.remove("active");
            }
        });

        dots.forEach((dot, idx) => {
            if (idx === index) {
                dot.classList.add("active");
            } else {
                dot.classList.remove("active");
            }
        });
        
        currentIndex = index;
    };

    nextButton.addEventListener("click", () => {
        let nextIndex = currentIndex + 1;
        if (nextIndex >= slides.length) nextIndex = 0; // Wrap around to index start
        updateCarouselPosition(nextIndex);
    });

    prevButton.addEventListener("click", () => {
        let prevIndex = currentIndex - 1;
        if (prevIndex < 0) prevIndex = slides.length - 1; // Wrap around to tail node
        updateCarouselPosition(prevIndex);
    });

    dots.forEach(dot => {
        dot.addEventListener("click", (e) => {
            const targetIndex = parseInt(e.target.getAttribute("data-index"));
            updateCarouselPosition(targetIndex);
        });
    });

    // Auto transformation cycle for reviews (8-second iteration rate)
    setInterval(() => {
        let nextIndex = currentIndex + 1;
        if (nextIndex >= slides.length) nextIndex = 0;
        updateCarouselPosition(nextIndex);
    }, 8000);
});