const links = document.querySelectorAll("header .container nav ul li a");

links.forEach(link => {
    link.addEventListener("click", function () {
        // نشيل active من الكل
        links.forEach(l => l.classList.remove("active"));

        // نحط active للرابط اللي انضغط
        this.classList.add("active");
    });
});



function switchVideo(src, title, element) {
    // تغيير مصدر الفيديو
    const video = document.getElementById('activeVideo');
    const titleDisplay = document.getElementById('activeTitle');

    video.src = src;
    titleDisplay.innerText = title;

    // تحديث الشكل النشط في القائمة
    document.querySelectorAll('.video-item').forEach(item => {
        item.classList.remove('active');
    });
    element.classList.add('active');

    // تشغيل الفيديو تلقائياً
    video.play();
}
// تأثير بسيط عند ظهور العناصر

const steps = document.querySelectorAll(".step");

window.addEventListener("scroll", () => {
    steps.forEach(step => {
        const position = step.getBoundingClientRect().top;
        const screen = window.innerHeight;

        if (position < screen - 100) {
            step.style.opacity = "1";
            step.style.transform = "translateY(0)";
        }
    });
});
document.addEventListener("DOMContentLoaded", () => {
    const cards = document.querySelectorAll(".example-card");

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("is-visible"); // سنستخدم Class بدلاً من تعديل الستايل مباشرة
            }
        });
    }, { threshold: 0.2 });

    cards.forEach(card => {
        observer.observe(card);
    });
});

const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

menuToggle.addEventListener("click", function () {
    mainNav.classList.toggle("active");
});
function switchVideo(videoSrc, title, description, element) {
    const video = document.getElementById("activeVideo");
    const source = document.getElementById("activeVideoSource");
    const activeTitle = document.getElementById("activeTitle");
    const activeDescription = document.getElementById("activeDescription");

    source.src = videoSrc;
    video.load();

    activeTitle.textContent = title;
    activeDescription.textContent = description;

    document.querySelectorAll(".video-item").forEach(item => {
        item.classList.remove("active");
    });

    element.classList.add("active");
}