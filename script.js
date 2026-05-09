// 1. Wait for the DOM to fully load
document.addEventListener('DOMContentLoaded', () => {

    // 2. Dynamic Greeting (Updates the Nav Text)
    const navText = document.querySelector('.nav-text');
    const hour = new Date().getHours();
    let greeting = "SHAPE<br>THE FUTURE";

    if (hour < 12) greeting = "GOOD MORNING<br>DESIGNER";
    else if (hour < 18) greeting = "GOOD AFTERNOON<br>CREATING...";
    else greeting = "GOOD EVENING<br>RELOADING...";

    // Uncomment the line below if you want the greeting to change dynamically
    // navText.innerHTML = greeting;

    // 3. Reveal Animation on Scroll
    const observerOptions = {
        threshold: 0.5 
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = "1";
                entry.target.style.transform = "translateY(0)";
            }
        });
    }, observerOptions);

    // Apply reveal effect to headings and images
    const scrollElements = document.querySelectorAll('.main-heading, .gallery img, #b2');
    scrollElements.forEach(el => {
        el.style.opacity = "0";
        el.style.transform = "translateY(30px)";
        el.style.transition = "all 0.8s ease-out";
        observer.observe(el);
    });

    // 4. Button Alert Support
    const contactBtn = document.getElementById('aboutb');
    contactBtn.addEventListener('click', () => {
        alert("Thanks for reaching out! We'll redefine your brand soon.");
    });
});