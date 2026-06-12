// =========================
// BARRA DE PROGRESO
// =========================

const progressBar = document.querySelector(".progress-bar");

window.addEventListener("scroll", () => {

    const totalHeight =
        document.documentElement.scrollHeight -
        window.innerHeight;

    const progress =
        (window.scrollY / totalHeight) * 100;

    progressBar.style.width = progress + "%";

});


// =========================
// CONTADOR ANIMADO
// =========================

const counters = document.querySelectorAll(".stat-card h3");

const animateCounter = (counter) => {

    const target = counter.innerText;

    if (target.includes("%")) {

        let count = 0;

        const interval = setInterval(() => {

            if (count >= 100) {

                counter.innerText = "100%";

                clearInterval(interval);

            } else {

                count++;

                counter.innerText = count + "%";

            }

        }, 15);

    }

};

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            animateCounter(
                entry.target.querySelector("h3")
            );

        }

    });

});

document.querySelectorAll(".stat-card")
.forEach(card => observer.observe(card));


// =========================
// EFECTO HOVER TARJETAS
// =========================

const cards =
document.querySelectorAll(".modulo-card");

cards.forEach(card => {

    card.addEventListener("mousemove", e => {

        const rect =
        card.getBoundingClientRect();

        const x =
        e.clientX - rect.left;

        const y =
        e.clientY - rect.top;

        card.style.transform = `
        perspective(1000px)
        rotateX(${(y - rect.height/2)/30}deg)
        rotateY(${-(x - rect.width/2)/30}deg)
        translateY(-10px)
        `;

    });

    card.addEventListener("mouseleave", () => {

        card.style.transform =
        "translateY(0)";

    });

});


// =========================
// MENSAJE BIENVENIDA
// =========================

window.addEventListener("load", () => {

    console.log(
        "Inducción SST cargada correctamente."
    );

});


// =========================
// BOTÓN VOLVER ARRIBA
// =========================

const btnTop =
document.createElement("button");

btnTop.innerHTML =
'<i class="fa-solid fa-arrow-up"></i>';

btnTop.classList.add("btn-top");

document.body.appendChild(btnTop);

window.addEventListener("scroll", () => {

    if(window.scrollY > 500){

        btnTop.classList.add("show-top");

    }else{

        btnTop.classList.remove("show-top");

    }

});

btnTop.addEventListener("click", () => {

    window.scrollTo({

        top:0,
        behavior:"smooth"

    });

});


// =========================
// GUARDAR MÓDULOS VISITADOS
// =========================

const moduleCards =
document.querySelectorAll(".modulo-card");  

    moduleCards.forEach(card => {
    
    card.addEventListener("click", () => {

        const moduleName =
        card.querySelector("h3")
        .innerText
        .trim();

        let completed =
        JSON.parse(
            localStorage.getItem("sstModules")
        ) || [];

        if(!completed.includes(moduleName)){

            completed.push(moduleName);

            localStorage.setItem(
                "sstModules",
                JSON.stringify(completed)
            );
        
        }

    });
    
});


// =========================
// MARCAR MÓDULOS VISITADOS
// =========================

window.addEventListener("load", () => {

    let completed =
    JSON.parse(
        localStorage.getItem("sstModules")
    ) || [];

    moduleCards.forEach(card => {

        const moduleName =
        card.querySelector("h3").innerText;

        if(completed.includes(moduleName)){

            const check =
            document.createElement("span");

            check.innerHTML =
            " ✔";

            check.style.color =
            "#22c55e";

            card.querySelector("h3")
            .appendChild(check);

        }

    });

});


