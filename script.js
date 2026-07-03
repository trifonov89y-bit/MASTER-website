/* =========================
   LOAD HEADER / FOOTER
========================= */

fetch("components/header.html")
    .then(response => response.text())
    .then(data => {

        const header = document.getElementById("header");

        if(header){

            header.innerHTML = data;

            const page =
                document.body.dataset.page;

            if(page){

                const activeLink =
                    document.querySelector(
                        ".nav-" + page
                    );

                if(activeLink){

                    activeLink.classList.add("active");

                }

            }

        }

    });



fetch("components/footer.html")
    .then(response => response.text())
    .then(data => {

        const footer = document.getElementById("footer");

        if(footer){

            footer.innerHTML = data;

        }

    });



console.log("MASTER WEBSITE LOADED");

const modal = document.getElementById("imageModal");

const modalImage = document.getElementById("modalImage");

const closeModal = document.getElementById("closeModal");




/* =========================
   REMEMBER SCROLL POSITION
========================= */

window.addEventListener("beforeunload", () => {

    sessionStorage.setItem(
        "masterScrollY",
        window.scrollY
    );

    sessionStorage.setItem(
        "masterPage",
        document.body.dataset.page || ""
    );

});



/* ALL NEWS IMAGES */

const newsImages = document.querySelectorAll(".news-image, .side-image");



/* OPEN MODAL */

newsImages.forEach(image => {

    image.addEventListener("click", () => {

        modal.classList.add("active");

        modalImage.src = image.src;

    });

});



/* CLOSE BUTTON */

if(closeModal){

    closeModal.addEventListener("click", () => {

        modal.classList.remove("active");

    });

}

/* CLICK OUTSIDE */

if(modal){

    modal.addEventListener("click", (e) => {

        if(e.target === modal){

            modal.classList.remove("active");

        }

    });

}


/* =========================
   HERO SLIDESHOW
========================= */

const slides = document.querySelectorAll(".hero-slide");

const dots = document.querySelectorAll(".hero-dot");

let currentSlide = 0;


const prevBtn =
    document.querySelector(".hero-prev");

const nextBtn =
    document.querySelector(".hero-next");



function showSlide(index){

    if(
        !slides[index] ||
        !dots[index]
    ){
        return;
    }

    slides.forEach(slide => {

        slide.classList.remove("active");

    });

    dots.forEach(dot => {

        dot.classList.remove("active");

    });

    slides[index].classList.add("active");

    dots[index].classList.add("active");

    currentSlide = index;

}

if(prevBtn){

    prevBtn.addEventListener("click", () => {

        currentSlide--;

        if(currentSlide < 0){

            currentSlide =
                slides.length - 1;

        }

        showSlide(currentSlide);

    });

}

if(nextBtn){

    nextBtn.addEventListener("click", () => {

        currentSlide++;

        if(currentSlide >= slides.length){

            currentSlide = 0;

        }

        showSlide(currentSlide);

    });

}



/* AUTO CHANGE */

function autoSlide(){

    currentSlide++;



    if(currentSlide >= slides.length){

        currentSlide = 0;
    }



    showSlide(currentSlide);
}



/* CLICK DOTS */

dots.forEach((dot, index) => {

    dot.addEventListener("click", () => {

        showSlide(index);

    });

});



/* START */

if(slides.length && dots.length){

    showSlide(0);

    setInterval(autoSlide, 8000);

}


/* =========================
   CATEGORY SLIDER
========================= */

const categories =
    document.querySelector(".categories");

const categoriesViewport =
    document.querySelector(".categories-viewport");

const categoryNextBtn =
    document.querySelector(".cat-arrow.next");

const categoryPrevBtn =
    document.querySelector(".cat-arrow.prev");



if(
    categories &&
    categoriesViewport &&
    categoryNextBtn &&
    categoryPrevBtn
){

    const cards =
        Array.from(
            categories.querySelectorAll(":scope > .card")
        );

    function createCompactCategoryCard(
        title,
        url
    ){

        const card =
            document.createElement("a");

        card.href = url;

        card.className =
            "card category-extra";

        card.innerHTML = `
            <div class="overlay">
                <h3>${title}</h3>
            </div>
        `;

        return card;

    }

    if(
        cards.length &&
        !categories.querySelector(".categories-page")
    ){

        const productsPage =
            document.createElement("div");

        productsPage.className =
            "categories-page categories-page-products";

        const machinesPage =
            document.createElement("div");

        machinesPage.className =
            "categories-page categories-page-machines";

        cards.slice(0, 7).forEach(card => {

            productsPage.appendChild(card);

        });

        productsPage.appendChild(
            createCompactCategoryCard(
                "Инженерни продукти",
                "products.html?cat=engineering"
            )
        );

        cards.slice(7, 14).forEach(card => {

            machinesPage.appendChild(card);

        });

        machinesPage.appendChild(
            createCompactCategoryCard(
                "Сервиз и поддръжка",
                "machines.html?cat=service"
            )
        );

        categories.appendChild(productsPage);

        categories.appendChild(machinesPage);

    }

    function showCategoryPage(page){

        const showMachines =
            page === "machines";

        categories.classList.toggle(
            "show-machines",
            showMachines
        );

        categoryPrevBtn.classList.toggle(
            "hidden",
            !showMachines
        );

        categoryNextBtn.classList.toggle(
            "hidden",
            showMachines
        );

        categoriesViewport.dataset.categoryPage =
            showMachines
                ? "machines"
                : "products";

    }

    showCategoryPage("products");



    categoryNextBtn.addEventListener("click", () => {

        showCategoryPage("machines");

    });



    categoryPrevBtn.addEventListener("click", () => {

        showCategoryPage("products");

    });

}


const productsData = {

    pneumatics: [

        {
            title: "Пневматични цилиндри",
            image: "assets/categories/pneumatics/cylinders.webp",
            url: "products.html?cat=pneumatics&sub=cylinders"
        },

        {
            title: "Разпределители",
            image: "assets/categories/pneumatics/valves.webp",
            url: "products.html?cat=pneumatics&sub=valves"
        },

        {
            title: "Пневмо-подготовка",
            image: "assets/categories/pneumatics/air-preparation.webp",
            url: "products.html?cat=pneumatics&sub=air-preparation"
        },

        {
            title: "Фитинги и свързващи елементи",
            image: "assets/categories/pneumatics/fittings.webp",
            url: "products.html?cat=pneumatics&sub=fittings"
        }

    ],

    cylinders: [

    {
        title: "Стандартни цилиндри",
        image: "assets/categories/pneumatics/cylinders/standard-cylinders.webp",
        url: "products.html?cat=pneumatics&sub=cylinders&item=standard-cylinders"
    },

    {
        title: "Компактни цилиндри",
        image: "assets/categories/pneumatics/cylinders/compact-cylinders.webp",
        url: "products.html?cat=pneumatics&sub=cylinders&item=compact-cylinders"
    },

    {
        title: "Цилиндри с направляващи",
        image: "assets/categories/pneumatics/cylinders/guided-cylinders.webp",
        url: "products.html?cat=pneumatics&sub=cylinders&item=guided-cylinders"
    },

    {
        title: "Грипери",
        image: "assets/categories/pneumatics/cylinders/grippers.webp",
        url: "products.html?cat=pneumatics&sub=cylinders&item=grippers"
    },

    {
        title: "Кръгли цилиндри",
        image: "assets/categories/pneumatics/cylinders/round-cylinders.webp",
        url: "products.html?cat=pneumatics&sub=cylinders&item=round-cylinders"
    },

    {
        title: "Плъзгащи цилиндри",
        image: "assets/categories/pneumatics/cylinders/slide-cylinders.webp",
        url: "products.html?cat=pneumatics&sub=cylinders&item=slide-cylinders"
    },

    {
        title: "Ротационни цилиндри",
        image: "assets/categories/pneumatics/cylinders/rotary-cylinders.webp",
        url: "products.html?cat=pneumatics&sub=cylinders&item=rotary-cylinders"
    },

    {
        title: "Безпрътови цилиндри",
        image: "assets/categories/pneumatics/cylinders/rodless-cylinders.webp",
        url: "products.html?cat=pneumatics&sub=cylinders&item=rodless-cylinders"
    }

],

   valves: [

    {
        title: "Ръчно управлявани",
        image: "assets/categories/pneumatics/valves/manual-valves.webp",
        url: "products.html?cat=pneumatics&sub=valves&item=manual-valves"
    },

    {
        title: "Пневматично и механично управлявани",
        image: "assets/categories/pneumatics/valves/mechanical-pneumatic-valves.webp",
        url: "products.html?cat=pneumatics&sub=valves&item=pneumatic-mechanical-valves"
    },

    {
        title: "Електромагнитни",
        image: "assets/categories/pneumatics/valves/solenoid-valves.webp",
        url: "products.html?cat=pneumatics&sub=valves&item=solenoid-valves"
    },

    {
        title: "Вентилни острови",
        image: "assets/categories/pneumatics/valves/valve-islands.webp",
        url: "products.html?cat=pneumatics&sub=valves&item=valve-islands"
    },

    {
        title: "Специализирани вентили",
        image: "assets/categories/pneumatics/valves/specialized-valves.webp",
        url: "products.html?cat=pneumatics&sub=valves&item=special-valves"
    },

    {
        title: "Логически и интегрирани елементи",
        image: "assets/categories/pneumatics/valves/logic-integrated-elements.webp",
        url: "products.html?cat=pneumatics&sub=valves&item=logic-elements"
    }

],

airPreparation: [

    {
        title: "Пневмо-подготвящи групи",
        image: "assets/categories/pneumatics/air-preparation/air-treatment-units.webp",
        url: "products.html?cat=pneumatics&sub=air-preparation&item=air-treatment-units"
    },

    {
        title: "Филтър-регулаторни групи",
        image: "assets/categories/pneumatics/air-preparation/filter-regulator-units.webp",
        url: "products.html?cat=pneumatics&sub=air-preparation&item=filter-regulators"
    },

    {
        title: "Филтри",
        image: "assets/categories/pneumatics/air-preparation/filters.webp",
        url: "products.html?cat=pneumatics&sub=air-preparation&item=filters"
    },

    {
        title: "Плавен пуск",
        image: "assets/categories/pneumatics/air-preparation/soft-start-valves.webp",
        url: "products.html?cat=pneumatics&sub=air-preparation&item=soft-start"
    },

    {
        title: "Регулатори на налягане",
        image: "assets/categories/pneumatics/air-preparation/pressure-regulators.webp",
        url: "products.html?cat=pneumatics&sub=air-preparation&item=pressure-regulators"
    },

    {
        title: "Омаслители",
        image: "assets/categories/pneumatics/air-preparation/lubricators.webp",
        url: "products.html?cat=pneumatics&sub=air-preparation&item=lubricators"
    }

],

fittings: [

    {
        title: "Пневматични фитинги за шлаух",
        image: "assets/categories/pneumatics/fittings/push-in-fittings.webp",
        url: "products.html?cat=pneumatics&sub=fittings&item=tube-fittings"
    },

    {
        title: "Бързи връзки и съединения",
        image: "assets/categories/pneumatics/fittings/quick-couplings.webp",
        url: "products.html?cat=pneumatics&sub=fittings&item=quick-couplings"
    },

    {
        title: "Шумозаглушители",
        image: "assets/categories/pneumatics/fittings/silencers.webp",
        url: "products.html?cat=pneumatics&sub=fittings&item=silencers"
    },

    {
        title: "Шлаухи и маркучи",
        image: "assets/categories/pneumatics/fittings/tubing-hoses.webp",
        url: "products.html?cat=pneumatics&sub=fittings&item=tubes-hoses"
    }

],


vacuum: [

    {
        title: "Вакуум генератори и помпи",
        image: "assets/categories/vacuum/vacuum-generators.webp",
        url: "products.html?cat=vacuum&sub=generators"
    },

    {
        title: "Вакуумни вендузи",
        image: "assets/categories/vacuum/vacuum-cups.webp",
        url: "products.html?cat=vacuum&sub=cups"
    },

    {
        title: "Вакуумни хващачи",
        image: "assets/categories/vacuum/vacuum-grippers.webp",
        url: "products.html?cat=vacuum&sub=grippers"
    },

    {
        title: "Монтажни елементи",
        image: "assets/categories/vacuum/mounting-parts.webp",
        url: "products.html?cat=vacuum&sub=mounting"
    },

    {
        title: "Въздуходувки",
        image: "assets/categories/vacuum/blowers.webp",
        url: "products.html?cat=vacuum&sub=blowers"
    },

    {
        title: "Вакуумни аксесоари",
        image: "assets/categories/vacuum/vacuum-accessories.webp",
        url: "products.html?cat=vacuum&sub=accessories"
    }

],

generators: [

    {
        title: "Стандартни генератори",
        image: "assets/categories/vacuum/generators/standard-generators.webp",
        url: "products.html?cat=vacuum&sub=generators&item=standard-generators"
    },

    {
        title: "Многостепенни генератори",
        image: "assets/categories/vacuum/generators/multistage-generators.webp",
        url: "products.html?cat=vacuum&sub=generators&item=multistage-generators"
    },

    {
        title: "Интегрирани генератори",
        image: "assets/categories/vacuum/generators/integrated-generators.webp",
        url: "products.html?cat=vacuum&sub=generators&item=integrated-generators"
    },

    {
        title: "Специализирани генератори",
        image: "assets/categories/vacuum/generators/specialized-generators.webp",
        url: "products.html?cat=vacuum&sub=generators&item=special-generators"
    }

],

cups: [

    {
        title: "Плоски вендузи",
        image: "assets/categories/vacuum/cups/flat-cups.webp",
        url: "products.html?cat=vacuum&sub=cups&item=flat-cups"
    },

    {
        title: "Гофрирани вендузи",
        image: "assets/categories/vacuum/cups/bellows-cups.webp",
        url: "products.html?cat=vacuum&sub=cups&item=bellows-cups"
    },

    {
        title: "Овални вендузи",
        image: "assets/categories/vacuum/cups/oval-cups.webp",
        url: "products.html?cat=vacuum&sub=cups&item=oval-cups"
    },

    {
        title: "Специализирани вендузи",
        image: "assets/categories/vacuum/cups/specialized-cups.webp",
        url: "products.html?cat=vacuum&sub=cups&item=special-cups"
    }

],

linear: [

    {
        title: "Линейни компоненти",
        image: "assets/categories/linear/linear-components.webp",
        url: "products.html?cat=linear&sub=components"
    },

    {
        title: "Индустриални алуминиеви профилни системи",
        image: "assets/categories/linear/aluminum-profiles.webp",
        url: "products.html?cat=linear&sub=profiles"
    },

    {
        title: "Линейни модули",
        image: "assets/categories/linear/linear-modules.webp",
        url: "products.html?cat=linear&sub=modules"
    },

    {
        title: "Електрически актуатори",
        image: "assets/categories/linear/electric-actuators.webp",
        url: "products.html?cat=linear&sub=actuators"
    }

],

components: [

    {
        title: "Линейни направляващи",
        image: "assets/categories/linear/components/linear-guides.webp",
        url: "products.html?cat=linear&sub=components&item=linear-guides"
    },

    {
        title: "Сачмени втулки",
        image: "assets/categories/linear/components/linear-bearings.webp",
        url: "products.html?cat=linear&sub=components&item=ball-bushings"
    },

    {
        title: "Кръстосани ролкови лагери",
        image: "assets/categories/linear/components/cross-roller-bearings.webp",
        url: "products.html?cat=linear&sub=components&item=cross-roller-bearings"
    },

    {
        title: "Сачмено-винтови двойки (СВД)",
        image: "assets/categories/linear/components/ball-screws.webp",
        url: "products.html?cat=linear&sub=components&item=ball-screws"
    },

    {
        title: "Рейки и зъбни колела",
        image: "assets/categories/linear/components/rack-and-pinion.webp",
        url: "products.html?cat=linear&sub=components&item=racks-pinion"
    },

    {
        title: "Аксесоари",
        image: "assets/categories/linear/components/accessories.webp",
        url: "products.html?cat=linear&sub=components&item=linear-accessories"
    }

],

profiles: [

    {
        title: "Профили серия 30",
        image: "assets/categories/linear/profiles/series-30.webp",
        url: "products.html?cat=linear&sub=profiles&item=profile-series-30"
    },

    {
        title: "Профили серия 45",
        image: "assets/categories/linear/profiles/series-45.webp",
        url: "products.html?cat=linear&sub=profiles&item=profile-series-45"
    },

    {
        title: "Специални профили",
        image: "assets/categories/linear/profiles/special-profiles.webp",
        url: "products.html?cat=linear&sub=profiles&item=special-profiles"
    },

    {
        title: "Свързващи елементи и аксесоари",
        image: "assets/categories/linear/profiles/profile-accessories.webp",
        url: "products.html?cat=linear&sub=profiles&item=profile-accessories"
    }

],

drives: [

    {
        title: "Електрозадвижване",
        image: "assets/categories/drives/electric-drives.webp",
        url: "products.html?cat=drives&sub=electric-drives"
    },

    {
        title: "Серво системи и Motion Control",
        image: "assets/categories/drives/servo-systems.webp",
        url: "products.html?cat=drives&sub=servo"
    },

    {
        title: "PLC контролери",
        image: "assets/categories/drives/plc-controllers.webp",
        url: "products.html?cat=drives&sub=plc"
    },

    {
        title: "HMI панели",
        image: "assets/categories/drives/hmi-panels.webp",
        url: "products.html?cat=drives&sub=hmi"
    }

],

electricDrives: [

    {
        title: "Електромотори",
        image: "assets/categories/drives/electric-drives/electric-motors.webp",
        url: "products.html?cat=drives&sub=electric-drives&item=electric-motors"
    },

    {
        title: "Редуктори",
        image: "assets/categories/drives/electric-drives/gearboxes.webp",
        url: "products.html?cat=drives&sub=electric-drives&item=gearboxes"
    },

    {
        title: "Честотни преобразуватели (VFD)",
        image: "assets/categories/drives/electric-drives/vfd.webp",
        url: "products.html?cat=drives&sub=electric-drives&item=vfd"
    },

    {
        title: "Плавен пуск (Softstart)",
        image: "assets/categories/drives/electric-drives/softstart.webp",
        url: "products.html?cat=drives&sub=electric-drives&item=softstart"
    }

],

servo: [

    {
        title: "Серво мотори",
        image: "assets/categories/drives/servo/servo-motors.webp",
        url: "products.html?cat=drives&sub=servo&item=servo-motors"
    },

    {
        title: "Планетарни редуктори за серво",
        image: "assets/categories/drives/servo/planetary-gearboxes.webp",
        url: "products.html?cat=drives&sub=servo&item=planetary-gearboxes"
    },

    {
        title: "Motion контролери",
        image: "assets/categories/drives/servo/motion-controllers.webp",
        url: "products.html?cat=drives&sub=servo&item=motion-controllers"
    },

    {
        title: "Серво драйвери",
        image: "assets/categories/drives/servo/servo-drives.webp",
        url: "products.html?cat=drives&sub=servo&item=servo-drives"
    }

],

electrical: [

    {
        title: "Комутационна апаратура",
        image: "assets/categories/electrical/switching.webp",
        url: "products.html?cat=electrical&sub=switching"
    },

    {
        title: "Предпазна апаратура",
        image: "assets/categories/electrical/protection.webp",
        url: "products.html?cat=electrical&sub=protection"
    },

    {
        title: "Моторно управление и защита",
        image: "assets/categories/electrical/motor-control.webp",
        url: "products.html?cat=electrical&sub=motor-control"
    },

    {
        title: "Релета",
        image: "assets/categories/electrical/relays.webp",
        url: "products.html?cat=electrical&sub=relays"
    },

    {
        title: "Електроизмервателни уреди",
        image: "assets/categories/electrical/measuring-instruments.webp",
        url: "products.html?cat=electrical&sub=measuring"
    },

    {
        title: "Инсталационни компоненти",
        image: "assets/categories/electrical/installation-components.webp",
        url: "products.html?cat=electrical&sub=installation"
    }

],

switching: [

    {
        title: "Бутони и превключватели",
        image: "assets/categories/electrical/switching/pushbuttons-and-switches.webp",
        url: "products.html?cat=electrical&sub=switching&item=pushbuttons"
    },

    {
        title: "Станции за управление",
        image: "assets/categories/electrical/switching/control-stations.webp",
        url: "products.html?cat=electrical&sub=switching&item=control-stations"
    },

    {
        title: "Сигнални лампи",
        image: "assets/categories/electrical/switching/signal-lamps.webp",
        url: "products.html?cat=electrical&sub=switching&item=signal-lamps"
    }

],

protection: [

    {
        title: "Автоматични прекъсвачи",
        image: "assets/categories/electrical/protection/circuit-breakers.webp",
        url: "products.html?cat=electrical&sub=protection&item=mcb"
    },

    {
        title: "Дефектнотокови защити",
        image: "assets/categories/electrical/protection/residual-current-devices.webp",
        url: "products.html?cat=electrical&sub=protection&item=rcd"
    },

    {
        title: "Защити от пренапрежение (Арестори)",
        image: "assets/categories/electrical/protection/surge-protection.webp",
        url: "products.html?cat=electrical&sub=protection&item=surge-protection"
    },

    {
        title: "Силови прекъсвачи",
        image: "assets/categories/electrical/protection/power-circuit-breakers.webp",
        url: "products.html?cat=electrical&sub=protection&item=mccb"
    }

],

motorControl: [

    {
        title: "Контактори",
        image: "assets/categories/electrical/motor-control/contactors.webp",
        url: "products.html?cat=electrical&sub=motor-control&item=contactors"
    },

    {
        title: "Терморелета",
        image: "assets/categories/electrical/motor-control/thermal-overload-relays.webp",
        url: "products.html?cat=electrical&sub=motor-control&item=thermal-overloads"
    },

    {
        title: "Моторни защити",
        image: "assets/categories/electrical/motor-control/motor-protection-breakers.webp",
        url: "products.html?cat=electrical&sub=motor-control&item=motor-protection"
    }

],

relays: [

    {
        title: "Интерфейсни релета",
        image: "assets/categories/electrical/relays/interface-relays.webp",
        url: "products.html?cat=electrical&sub=relays&item=interface-relays"
    },

    {
        title: "Времерелета",
        image: "assets/categories/electrical/relays/timer-relays.webp",
        url: "products.html?cat=electrical&sub=relays&item=time-relays"
    },

    {
        title: "Контролни релета",
        image: "assets/categories/electrical/relays/monitoring-relays.webp",
        url: "products.html?cat=electrical&sub=relays&item=monitoring-relays"
    }

],

meters: [

    {
        title: "Механични и аналогови",
        image: "assets/categories/electrical/measuring/analog-instruments.webp",
        url: "products.html?cat=electrical&sub=measuring&item=analog-meters"
    },

    {
        title: "Дигитални уреди",
        image: "assets/categories/electrical/measuring/digital-instruments.webp",
        url: "products.html?cat=electrical&sub=measuring&item=digital-meters"
    }

],

installation: [

    {
        title: "Клеми",
        image: "assets/categories/electrical/installation/terminals.webp",
        url: "products.html?cat=electrical&sub=installation&item=terminals"
    },

    {
        title: "Шинен монтаж",
        image: "assets/categories/electrical/installation/din-rail.webp",
        url: "products.html?cat=electrical&sub=installation&item=din-rail"
    },

    {
        title: "Кабелни канали, вериги и др.",
        image: "assets/categories/electrical/installation/cable-management.webp",
        url: "products.html?cat=electrical&sub=installation&item=cable-management"
    },

    {
        title: "Електрически табла",
        image: "assets/categories/electrical/installation/electrical-enclosures.webp",
        url: "products.html?cat=electrical&sub=installation&item=enclosures"
    }

],

sensors: [

    {
        title: "Индуктивни датчици",
        image: "assets/categories/sensors/inductive-sensors.webp",
        url: "products.html?cat=sensors&sub=inductive"
    },

    {
        title: "Капацитивни датчици",
        image: "assets/categories/sensors/capacitive-sensors.webp",
        url: "products.html?cat=sensors&sub=capacitive"
    },

    {
        title: "Фотоелектрични датчици",
        image: "assets/categories/sensors/photoelectric-sensors.webp",
        url: "products.html?cat=sensors&sub=photoelectric"
    },

    {
        title: "Магнитни датчици",
        image: "assets/categories/sensors/magnetic-sensors.webp",
        url: "products.html?cat=sensors&sub=magnetic"
    },

    {
        title: "Крайни изключватели",
        image: "assets/categories/sensors/limit-switches.webp",
        url: "products.html?cat=sensors&sub=limit-switches"
    },

    {
        title: "Ултразвукови датчици",
        image: "assets/categories/sensors/ultrasonic-sensors.webp",
        url: "products.html?cat=sensors&sub=ultrasonic"
    },

    {
        title: "Интелигентни сензори и IO-Link",
        image: "assets/categories/sensors/smart-sensors-iolink.webp",
        url: "products.html?cat=sensors&sub=iolink"
    }

],

instrumentation: [

    {
        title: "Дебит",
        image: "assets/categories/instrumentation/flow.webp",
        url: "products.html?cat=instrumentation&sub=flow"
    },

    {
        title: "Налягане",
        image: "assets/categories/instrumentation/pressure.webp",
        url: "products.html?cat=instrumentation&sub=pressure"
    },

    {
        title: "Нивосигнализатори",
        image: "assets/categories/instrumentation/level-switches.webp",
        url: "products.html?cat=instrumentation&sub=level-switches"
    },

    {
        title: "Нивомери",
        image: "assets/categories/instrumentation/level-meters.webp",
        url: "products.html?cat=instrumentation&sub=level-meters"
    },

    {
        title: "Температура",
        image: "assets/categories/instrumentation/temperature.webp",
        url: "products.html?cat=instrumentation&sub=temperature"
    },

    {
        title: "Аксесоари",
        image: "assets/categories/instrumentation/accessories.webp",
        url: "products.html?cat=instrumentation&sub=accessories"
    }

],

engineering: [

    {
        title: "Механични компоненти",
        image: "assets/categories/engineering/mechanical-components.webp",
        url: "products.html?cat=engineering&sub=mechanical-components"
    },

    {
        title: "Машинни елементи",
        image: "assets/categories/engineering/machine-elements.webp",
        url: "products.html?cat=engineering&sub=machine-elements"
    },

    {
        title: "Инженерни лепила",
        image: "assets/categories/engineering/engineering-adhesives.webp",
        url: "products.html?cat=engineering&sub=engineering-adhesives"
    },

    {
        title: "Инженерни пластмаси",
        image: "assets/categories/engineering/engineering-plastics.webp",
        url: "products.html?cat=engineering&sub=engineering-plastics"
    },

    {
        title: "Неръждаема мрежа",
        image: "assets/categories/engineering/stainless-steel-mesh.webp",
        url: "products.html?cat=engineering&sub=stainless-steel-mesh"
    },

    {
        title: "Стяги",
        image: "assets/categories/engineering/clamps.webp",
        url: "products.html?cat=engineering&sub=clamps"
    }

],

mechanicalComponents: [

    {
        title: "Лагери",
        image: "assets/categories/engineering/mechanical-components/bearings.webp",
        url: "products.html?cat=engineering&sub=mechanical-components&item=bearings"
    },

    {
        title: "Лагерни тела",
        image: "assets/categories/engineering/mechanical-components/bearing-units.webp",
        url: "products.html?cat=engineering&sub=mechanical-components&item=bearing-housings"
    },

    {
        title: "Съединители",
        image: "assets/categories/engineering/mechanical-components/couplings.webp",
        url: "products.html?cat=engineering&sub=mechanical-components&item=couplings"
    },

    {
        title: "Механични предавки",
        image: "assets/categories/engineering/mechanical-components/power-transmission.webp",
        url: "products.html?cat=engineering&sub=mechanical-components&item=mechanical-drives"
    }

],



};


const machinesData = {

    custom: [

        {
            title: "Машини за асемблиране",
            image: "assets/categories/custom/assembly-machines.webp",
            url: "machines.html?cat=custom&sub=assembly"
        },

        {
            title: "Пакетиране и палетизация",
            image: "assets/categories/custom/palletizing-machines.webp",
            url: "machines.html?cat=custom&sub=packaging"
        },
   

        {
            title: "Производствени линии",
            image: "assets/categories/custom/production-lines.webp",
            url: "machines.html?cat=custom&sub=lines"
        },

        {
            title: "Грипери и хващачи",
            image: "assets/categories/custom/grippers.webp",
            url: "machines.html?cat=custom&sub=grippers"
        },

        {
            title: "Обработващи машини",
            image: "assets/categories/custom/processing-machines.webp",
            url: "machines.html?cat=custom&sub=processing"
        }

    ],

    industrial: [

        {
            title: "Пълначни машини",
            image: "assets/categories/industrial/filling-machines.webp",
            url: "machines.html?cat=industrial&sub=filling"
        },

        {
            title: "Опаковъчни машини",
            image: "assets/categories/industrial/packaging-machines.webp",
            url: "machines.html?cat=industrial&sub=packaging"
        },

        {
            title: "Етикетиращи машини",
            image: "assets/categories/industrial/labeling-machines.webp",
            url: "machines.html?cat=industrial&sub=labeling"
        },

        {
            title: "Компресори",
            image: "assets/categories/industrial/compressors.webp",
            url: "machines.html?cat=industrial&sub=compressors"
        },


    ],

    panels: [

        {
            title: "PLC табла",
            image: "assets/categories/panels/plc-panels.webp",
            url: "machines.html?cat=panels&sub=plc"
        },

        {
            title: "Табла за управление",
            image: "assets/categories/panels/control-panels.webp",
            url: "machines.html?cat=panels&sub=control"
        },

        {
            title: "MCC табла",
            image: "assets/categories/panels/mcc-panels.webp",
            url: "machines.html?cat=panels&sub=mcc"
        },

        {
            title: "Специализирани табла",
            image: "assets/categories/panels/special-panels.webp",
            url: "machines.html?cat=panels&sub=special"
        }

    ],

    cranes: [

    {
        title: "Колонни конзолни кранове",
        image: "assets/categories/cranes/column-jib.webp",
        url: "machines.html?cat=cranes&sub=column-jib"
    },

    {
        title: "Стенни конзолни кранове",
        image: "assets/categories/cranes/wall-jib.webp",
        url: "machines.html?cat=cranes&sub=wall-jib"
    },

    {
        title: "Монорелсови системи",
        image: "assets/categories/cranes/monorail.webp",
        url: "machines.html?cat=cranes&sub=monorail"
    },

    {
        title: "Едногредови кранове",
        image: "assets/categories/cranes/single-girder.webp",
        url: "machines.html?cat=cranes&sub=single-girder"
    },

    {
        title: "Двугредови кранове",
        image: "assets/categories/cranes/double-girder.webp",
        url: "machines.html?cat=cranes&sub=double-girder"
    },

    {
        title: "Телескопични системи",
        image: "assets/categories/cranes/telescopic.webp",
        url: "machines.html?cat=cranes&sub=telescopic"
    },

    {
        title: "Криволинейни системи",
        image: "assets/categories/cranes/curved.webp",
        url: "machines.html?cat=cranes&sub=curved"
    },

    {
        title: "Подемна техника",
        image: "assets/categories/cranes/lifting.webp",
        url: "machines.html?cat=cranes&sub=lifting"
    }

],

conveyors: [

    {
        title: "Ролкови конвейери",
        image: "assets/categories/conveyors/roller.webp",
        url: "machines.html?cat=conveyors&sub=roller"
    },

    {
        title: "Лентови конвейери",
        image: "assets/categories/conveyors/belt.webp",
        url: "machines.html?cat=conveyors&sub=belt"
    },

    {
        title: "Пластинчати конвейери",
        image: "assets/categories/conveyors/slat.webp",
        url: "machines.html?cat=conveyors&sub=slat"
    },

    {
        title: "Конвейери с модулна лента",
        image: "assets/categories/conveyors/modular.webp",
        url: "machines.html?cat=conveyors&sub=modular"
    },

    {
        title: "Елеватори",
        image: "assets/categories/conveyors/elevators.webp",
        url: "machines.html?cat=conveyors&sub=elevators"
    },

    {
        title: "Трансферни системи",
        image: "assets/categories/conveyors/transfer.webp",
        url: "machines.html?cat=conveyors&sub=transfer"
    }

],

    robots: [

        {
            title: "Индустриални роботи",
            image: "assets/categories/robots/industrial-robots.webp",
            url: "machines.html?cat=robots&sub=industrial"
        },

        {
            title: "Кооперативни роботи (Коботи)",
            image: "assets/categories/robots/cobots.webp",
            url: "machines.html?cat=robots&sub=cobots"
        }

    ],

    machining: [

        {
            title: "CNC фрезоване",
            image: "assets/categories/machining/cnc-machining.webp",
            url: "machines.html?cat=machining&sub=cnc"
        },

        {
            title: "Струговане",
            image: "assets/categories/machining/turning.webp",
            url: "machines.html?cat=machining&sub=turning"
        },

        {
            title: "Лазерно рязане",
            image: "assets/categories/machining/laser-cutting.webp",
            url: "machines.html?cat=machining&sub=laser"
        }

    ]

    

    };

const partnersData = {

    partnersPneumatics: [

        {
            title: "Festo",
            image: "assets/partners/pneumatics/festo.webp",
            url: "partners.html?cat=pneumatics&sub=festo"
        },

        {
            title: "Mindman",
            image: "assets/partners/pneumatics/mindman.webp",
            url: "partners.html?cat=pneumatics&sub=mindman"
        },

        {
            title: "AZ Pneumatica",
            image: "assets/partners/pneumatics/az.webp",
            url: "partners.html?cat=pneumatics&sub=az"
        },

        {
            title: "Parker",
            image: "assets/partners/pneumatics/parker.webp",
            url: "partners.html?cat=pneumatics&sub=parker"
        },

        {
            title: "Norgren",
            image: "assets/partners/pneumatics/norgren.webp",
            url: "partners.html?cat=pneumatics&sub=norgren"
        },

        {
            title: "Univer",
            image: "assets/partners/pneumatics/univer.webp",
            url: "partners.html?cat=pneumatics&sub=univer"
        },

        {
            title: "Pisco",
            image: "assets/partners/pneumatics/pisco.webp",
            url: "partners.html?cat=pneumatics&sub=pisco"
        },

        {
            title: "Clippard",
            image: "assets/partners/pneumatics/clippard.webp",
            url: "partners.html?cat=pneumatics&sub=clippard"
        }

    ],

    partnersVacuum: [

    {
        title: "Airbest",
        image: "assets/partners/vacuum/airbest.webp",
        url: "partners.html?cat=partners-vacuum&sub=airbest"
    },

    {
        title: "Gimatic",
        image: "assets/partners/vacuum/gimatic.webp",
        url: "partners.html?cat=partners-vacuum&sub=gimatic"
    },

    {
        title: "GEV",
        image: "assets/partners/vacuum/gev.webp",
        url: "partners.html?cat=partners-vacuum&sub=gev"
    }

],

partnersLinear: [

    {
        title: "Isel",
        image: "assets/partners/linear/isel.webp",
        url: "partners.html?cat=partners-linear&sub=isel"
    },

    {
        title: "Hiwin",
        image: "assets/partners/linear/hiwin.webp",
        url: "partners.html?cat=partners-linear&sub=hiwin"
    },

    {
        title: "THK",
        image: "assets/partners/linear/thk.webp",
        url: "partners.html?cat=partners-linear&sub=thk"
    },

    {
        title: "Minitec",
        image: "assets/partners/linear/minitec.webp",
        url: "partners.html?cat=partners-linear&sub=minitec"
    }

],

partnersDrives: [

    {
        title: "LS IS",
        image: "assets/partners/drives/lsis.webp",
        url: "partners.html?cat=partners-drives&sub=lsis"
    },

    {
        title: "CS Lab",
        image: "assets/partners/drives/cslab.webp",
        url: "partners.html?cat=partners-drives&sub=cslab"
    },

    {
        title: "Fastech",
        image: "assets/partners/drives/fastech.webp",
        url: "partners.html?cat=partners-drives&sub=fastech"
    }

],

partnersElectrical: [

    {
        title: "Schneider Electric",
        image: "assets/partners/electrical/schneider.webp",
        url: "partners.html?cat=partners-electrical&sub=schneider"
    },

    {
        title: "Siemens",
        image: "assets/partners/electrical/siemens.webp",
        url: "partners.html?cat=partners-electrical&sub=siemens"
    },

    {
        title: "ABB",
        image: "assets/partners/electrical/abb.webp",
        url: "partners.html?cat=partners-electrical&sub=abb"
    },

    {
        title: "Eaton",
        image: "assets/partners/electrical/eaton.webp",
        url: "partners.html?cat=partners-electrical&sub=eaton"
    },

    {
        title: "Chint",
        image: "assets/partners/electrical/chint.webp",
        url: "partners.html?cat=partners-electrical&sub=chint"
    },

    {
        title: "WAGO",
        image: "assets/partners/electrical/wago.webp",
        url: "partners.html?cat=partners-electrical&sub=wago"
    },

    {
        title: "Rittal",
        image: "assets/partners/electrical/rittal.webp",
        url: "partners.html?cat=partners-electrical&sub=rittal"
    },

    {
        title: "Schrack",
        image: "assets/partners/electrical/schrack.webp",
        url: "partners.html?cat=partners-electrical&sub=schrack"
    }

],

partnersSensors: [

    {
        title: "Keyence",
        image: "assets/partners/sensors/keyence.webp",
        url: "partners.html?cat=partners-sensors&sub=keyence"
    },

    {
        title: "SICK",
        image: "assets/partners/sensors/sick.webp",
        url: "partners.html?cat=partners-sensors&sub=sick"
    },

    {
        title: "Balluff",
        image: "assets/partners/sensors/balluff.webp",
        url: "partners.html?cat=partners-sensors&sub=balluff"
    },

    {
        title: "IFM",
        image: "assets/partners/sensors/ifm.webp",
        url: "partners.html?cat=partners-sensors&sub=ifm"
    },

    {
        title: "Omron",
        image: "assets/partners/sensors/omron.webp",
        url: "partners.html?cat=partners-sensors&sub=omron"
    },

    {
        title: "Carlo Gavazzi",
        image: "assets/partners/sensors/gavazzi.webp",
        url: "partners.html?cat=partners-sensors&sub=gavazzi"
    }

],

partnersInstrumentation: [

    {
        title: "Kobold Messring",
        image: "assets/partners/instrumentation/kobold.webp",
        url: "partners.html?cat=partners-instrumentation&sub=kobold"
    },

    {
        title: "FineTek",
        image: "assets/partners/instrumentation/finetek.webp",
        url: "partners.html?cat=partners-instrumentation&sub=finetek"
    }

],

partnersOther: [

    {
        title: "KUKA",
        image: "assets/partners/other/kuka.webp",
        url: "partners.html?cat=partners-other&sub=kuka"
    },

    {
        title: "TM Robot",
        image: "assets/partners/other/tmrobot.webp",
        url: "partners.html?cat=partners-other&sub=tmrobot"
    },

    {
        title: "eepos",
        image: "assets/partners/other/eepos.webp",
        url: "partners.html?cat=partners-other&sub=eepos"
    }

]

};





/* =========================
   PRODUCTS SIDEBAR
========================= */

const sidebar =
    document.querySelector(
        ".products-sidebar"
    );

if(sidebar){

    const navGroups =
        sidebar.querySelectorAll(
            ".nav-group"
        );

    navGroups.forEach(group => {

        const toggle =
            group.querySelector(
                ".nav-toggle"
            );

        if(!toggle) return;

        toggle.addEventListener(
            "click",
            (e) => {

                e.preventDefault();

                const isActive =
                    group.classList.contains(
                        "active"
                    );

                navGroups.forEach(item => {

                    item.classList.remove(
                        "active"
                    );

                });

                if(!isActive){

                    group.classList.add(
                        "active"
                    );

                }

            }
        );

    });

    /* AUTO OPEN CURRENT CATEGORY */

const params =
    new URLSearchParams(
        window.location.search
    );

const currentCat =
    params.get("cat");

if(currentCat){

    const activeLink =
        sidebar.querySelector(
            `.nav-link[href*="cat=${currentCat}"]`
        );

    if(activeLink){

        const activeGroup =
            activeLink.closest(
                ".nav-group"
            );

        if(activeGroup){

            activeGroup.classList.add(
                "active"
            );

        }

    }

}

    const subGroups =
        sidebar.querySelectorAll(
            ".nav-sub-group"
        );

    subGroups.forEach(group => {

        const toggle =
            group.querySelector(
                ".nav-sub-toggle"
            );

        if(!toggle) return;

        toggle.addEventListener(
            "click",
            (e) => {

                e.preventDefault();

                e.stopPropagation();

                const isActive =
                    group.classList.contains(
                        "active"
                    );

                subGroups.forEach(item => {

                    item.classList.remove(
                        "active"
                    );

                });

                if(!isActive){

                    group.classList.add(
                        "active"
                    );

                }

            }
        );

    });

}






/* ACTIVE CATEGORY */

        const params =
            new URLSearchParams(
                window.location.search
            );

        const currentCat =
            params.get("cat");

            const currentSub =
    params.get("sub");

    const currentItem =
    params.get("item");

    const currentProduct =
    params.get("product");

if(sidebar){

    /* MARK ACTIVE MAIN CATEGORY */

const activeMainLink =
    sidebar.querySelector(
        `.nav-link[href*="cat=${currentCat}"]`
    );

if(activeMainLink){

    const navMain =
        activeMainLink.closest(".nav-main");

    if(navMain){

        navMain.classList.add("active");
    }

}

/* MARK ACTIVE SUB CATEGORY */

if(currentSub){

    const activeSubLink =
    sidebar.querySelector(
        `.nav-sub-main[href*="cat=${currentCat}"][href*="sub=${currentSub}"]`
    );

    if(activeSubLink){

    const subHeader =
        activeSubLink.closest(
            ".nav-sub-header"
        );

    if(subHeader){

        subHeader.classList.add(
            "active"
        );
    }

    const subItem =
        activeSubLink.closest(
            ".nav-sub-item"
        );

    if(subItem){

        subItem.classList.add(
            "active"
        );
    }

    const subGroup =
        activeSubLink.closest(
            ".nav-sub-group"
        );

    if(subGroup){

        subGroup.classList.add(
            "active"
        );
    }

}

/* MARK ACTIVE THIRD LEVEL */

if(currentItem){

    const activeThirdLink =
        sidebar.querySelector(
            `[href*="cat=${currentCat}"][href*="sub=${currentSub}"][href*="item=${currentItem}"]`
        );

    if(activeThirdLink){

        const thirdItem =
            activeThirdLink.closest(
                ".nav-third-item"
            );

        if(thirdItem){

            thirdItem.classList.add(
                "active"
            );

        }

    }

}

}
           
}


            const grid =
    document.getElementById(
        "products-grid"
    );

            const heading =
    document.getElementById(
        "products-heading"
    );

if(heading){

    switch(currentCat){

        case "pneumatics":

            heading.textContent =
                "Пневматика";

            break;

        case "vacuum":

            heading.textContent =
                "Вакуум техника";

            break;

        case "linear":

            heading.textContent =
                "Линейна техника";

            break;

        case "drives":

            heading.textContent =
                "Задвижвания и управление";

            break;

        case "electrical":

            heading.textContent =
                "Електроапаратура";

            break;

        case "sensors":

            heading.textContent =
                "Сензорна техника";

            break;

        case "instrumentation":

            heading.textContent =
                "Измервателна техника (КИП и А)";

            break;

        case "engineering":

            heading.textContent =
                "Инженерни продукти";

            break;


            case "custom":

    heading.textContent =
        "Машини по проект";

    break;

case "industrial":

    heading.textContent =
        "Индустриални машини";

    break;

case "panels":

    heading.textContent =
        "Електрически табла";

    break;

case "robots":

    heading.textContent =
        "Интеграция на роботи";

    break;

case "machining":

    heading.textContent =
        "Изработка на детайли";

    break;

case "service":

    heading.textContent =
        "Сервиз и поддръжка";

    break;


    case "partners-pneumatics":

    heading.textContent =
        "Партньори Пневматика";

    break;

case "partners-vacuum":

    heading.textContent =
        "Партньори Вакуум техника";

    break;

case "partners-linear":

    heading.textContent =
        "Партньори Линейна техника";

    break;

case "partners-drives":

    heading.textContent =
        "Партньори Задвижвания";

    break;

case "partners-electrical":

    heading.textContent =
        "Партньори Електроапаратура";

    break;

case "partners-sensors":

    heading.textContent =
        "Партньори Сензорна техника";

    break;

case "partners-instrumentation":

    heading.textContent =
        "Партньори КИП и А";

    break;

case "partners-other":

    heading.textContent =
        "Други Партньори";

    break;

        default:

    if(
        document.body.dataset.page ===
        "machines"
    ){

        heading.textContent =
            "Категории производство";

    }else if(

        document.body.dataset.page ===
        "partners"

    ){

        heading.textContent =
            "Категории партньори";

    }else{

        heading.textContent =
            "Категории продукти";

    }

    break;

    }

/* =========================
   PNEUMATICS
========================= */

if(
    currentCat === "pneumatics" &&
    !currentSub &&
    grid
){

    grid.innerHTML = "";

    productsData.pneumatics.forEach(item => {

        grid.innerHTML += `

    <a href="${item.url}"
       class="products-card-link">

        <div class="products-card">

            <img src="${item.image}">

            <div class="products-card-body">

                <h3>${item.title}</h3>

                <p>Подкатегория продукти.</p>

            </div>

        </div>

    </a>

`;

    });

}

/* CYLINDERS */

if(
    currentCat === "pneumatics" &&
    currentSub === "cylinders" &&
    !currentItem &&
    grid
){

    heading.textContent =
        "Пневматични цилиндри";

    grid.innerHTML = "";

    productsData.cylinders.forEach(item => {

    grid.innerHTML += `

<a href="${item.url}"
   class="products-card-link">

    <div class="products-card">

        <img src="${item.image}">

        <div class="products-card-body">

            <h3>${item.title}</h3>

            <p>Категория продукти.</p>

        </div>

    </div>

</a>

`;
});

}

/* CYLINDER THIRD LEVEL */

if(
    currentCat === "pneumatics" &&
    currentSub === "cylinders" &&
    currentItem === "standard-cylinders" &&
    grid
){

    heading.textContent =
        "Стандартни цилиндри";

        if(currentProduct === "mcn"){

    heading.textContent =
        "MCN пневматичен цилиндър";

    grid.classList.add("product-mode");

grid.innerHTML = `

<div class="product-details-page">

    <div class="product-details-card">

        <div class="product-details-top">

            <div class="product-details-left">

    <div class="product-image-box">

        <img
            src="assets/products/MCN-Cylinder.webp"
            class="product-main-image"
        >

    </div>

    <div class="product-pdf-section">

        <div class="product-pdf-title">
            PDF
        </div>

        <div class="product-pdf-link">

    <img
        src="assets/icons/PDF-icon.svg"
        class="pdf-icon"
    >

    <span>
        MCN
    </span>

</div>

<div class="product-pdf-link">

    <img
        src="assets/icons/PDF-icon.svg"
        class="pdf-icon"
    >

    <span>
        Cylinder accessories
    </span>

</div>

<div class="product-pdf-link">

    <img
        src="assets/icons/PDF-icon.svg"
        class="pdf-icon"
    >

    <span>
        Special specification
    </span>

</div>

<div class="product-pdf-link">

    <img
        src="assets/icons/PDF-icon.svg"
        class="pdf-icon"
    >

    <span>
        Technical data
    </span>

</div>

    </div>

</div>

            <div class="product-details-right">

    <h3>
    Характеристики
</h3>

<ul class="product-features-list">

    <li>
        ISO цилиндрите се произвеждат съгласно европейския стандарт DIN/ISO 6431. Благодарение на висококачествените материали и доказаната конструкция, те осигуряват надеждна работа, дълъг експлоатационен живот и широка приложимост в индустриалната автоматизация.
    </li>

    <li>
        Широка гама от диаметри и ходове – от Ø32 mm до Ø100 mm.
    </li>

    <li>
        Предлага се в еднодействащо и двудействащо изпълнение.
    </li>

    <li>
        Конструкцията включва канал за монтаж на магнитни датчици, позволяващ дискретен и защитен монтаж без изпъкнали елементи.
    </li>

    <li>
        Пневматично демпфериране в краищата на хода.
    </li>

</ul>

<h3 class="product-spec-title">

    Спецификация

</h3>

<table class="product-spec-table">

    <tr>
        <th>Тип действие</th>
        <td>Двудействащ / Еднодействащ</td>
    </tr>

    <tr>
        <th>Диаметър на буталото (mm)</th>
        <td>Ø32, Ø40, Ø50, Ø63, Ø80, Ø100</td>
    </tr>

    <tr>
        <th>Ход (mm)</th>
        <td>50 - 250</td>
    </tr>

    <tr>
        <th>Размер на присъединителния отвор</th>
        <td>M5×0.8, Rc1/8, Rc1/4, Rc3/8</td>
    </tr>

    <tr>
        <th>Работно налягане</th>
        <td>Двудействащ: 0.02 ~ 1 MPa, Еднодействащ: 0.1 ~ 1 MPa</td>
    </tr>

    <tr>
        <th>Изпитвателно налягане</th>
        <td>1.5 MPa</td>
    </tr>

    <tr>
        <th>Температура на околната среда</th>
        <td>-5°C до +60°C (без замръзване)</td>
    </tr>

    <tr>
        <th>Диапазон на скоростта</th>
        <td>50 ~ 500 mm/s</td>
    </tr>

    <tr>
        <th>Съвместими магнитни датчици</th>
        <td>RCB, RCE, RCE1, RDEP</td>
    </tr>

</table>

</div>

</div>

        <div class="product-details-bottom">

    <div class="product-options">

        <select class="product-select">

            <option selected disabled>
                Тип
            </option>

            <option>
                Двудействащ
            </option>

            <option>
                Еднодействащ
            </option>

        </select>

        <select class="product-select">

            <option selected disabled>
                Диаметър
            </option>

            <option>Ø32</option>
            <option>Ø40</option>
            <option>Ø50</option>
            <option>Ø63</option>
            <option>Ø80</option>
            <option>Ø100</option>

        </select>

        <select class="product-select">

            <option selected disabled>
                Ход
            </option>

           <option>S50</option>
           <option>S60</option>
           <option>S70</option>
           <option>S80</option>
           <option>S90</option>
           <option>S100</option>
           <option>S110</option>
           <option>S120</option>
           <option>S130</option>
           <option>S140</option>
           <option>S150</option>
           <option>S160</option>
           <option>S170</option>
           <option>S180</option>
           <option>S190</option>
           <option>S200</option>
           <option>S220</option>
           <option>S250</option>

        </select>

        <div class="product-qty">

    <button type="button">−</button>

    <div class="qty-display">

        <input
            type="number"
            value="1"
            min="1"
        >

        <span>бр.</span>

    </div>

    <button type="button">+</button>

</div>

        <button class="product-order-btn">

            Поръчай

        </button>

    </div>

</div>

    </div>

</div>

`;

}else{

    grid.classList.remove("product-mode");

    grid.innerHTML = "";

    grid.innerHTML += `

<a href="
products.html?cat=pneumatics&sub=cylinders&item=standard-cylinders&product=mcn
"
   class="products-card-link">

    <div class="products-card">

        <img src="assets/products/MCN-Cylinder.webp">

        <div class="products-card-body">

            <h3>
                MCN пневматичен цилиндър
            </h3>

            <p>
                Серия MCN стандартни
                пневматични цилиндри ISO 15552
            </p>

        </div>

    </div>

</a>

`;

}

}

if(
    currentCat === "pneumatics" &&
    currentSub === "cylinders" &&
    currentItem === "compact-cylinders" &&
    grid
){

    heading.textContent =
        "Компактни цилиндри";

    grid.innerHTML = "";

}

if(
    currentCat === "pneumatics" &&
    currentSub === "cylinders" &&
    currentItem === "guided-cylinders" &&
    grid
){

    heading.textContent =
        "Цилиндри с направляващи";

    grid.innerHTML = "";

}

if(
    currentCat === "pneumatics" &&
    currentSub === "cylinders" &&
    currentItem === "grippers" &&
    grid
){

    heading.textContent =
        "Грипери";

    grid.innerHTML = "";

}

if(
    currentCat === "pneumatics" &&
    currentSub === "cylinders" &&
    currentItem === "round-cylinders" &&
    grid
){

    heading.textContent =
        "Кръгли цилиндри";

    grid.innerHTML = "";

}

if(
    currentCat === "pneumatics" &&
    currentSub === "cylinders" &&
    currentItem === "slide-cylinders" &&
    grid
){

    heading.textContent =
        "Плъзгащи цилиндри";

    grid.innerHTML = "";

}

if(
    currentCat === "pneumatics" &&
    currentSub === "cylinders" &&
    currentItem === "rotary-cylinders" &&
    grid
){

    heading.textContent =
        "Ротационни цилиндри";

    grid.innerHTML = "";

}

if(
    currentCat === "pneumatics" &&
    currentSub === "cylinders" &&
    currentItem === "rodless-cylinders" &&
    grid
){

    heading.textContent =
        "Безпрътови цилиндри";

    grid.innerHTML = "";

}

/* VALVES */

if(
    currentCat === "pneumatics" &&
    currentSub === "valves" &&
    !currentItem &&
    grid
){

    heading.textContent =
        "Разпределители";

    grid.innerHTML = "";

    productsData.valves.forEach(item => {

        grid.innerHTML += `

    <a href="${item.url}"
       class="products-card-link">

        <div class="products-card">

            <img src="${item.image}">

            <div class="products-card-body">

                <h3>${item.title}</h3>

                <p>Категория продукти.</p>

                </div>

        </div>

    </a>

`;

    });

}

/* AIR PREPARATION */

if(
    currentCat === "pneumatics" &&
    currentSub === "air-preparation" &&
    !currentItem &&
    grid
){

    heading.textContent =
        "Пневмо-подготовка";

    grid.innerHTML = "";

    productsData.airPreparation.forEach(item => {

        grid.innerHTML += `

    <a href="${item.url}"
       class="products-card-link">

        <div class="products-card">

            <img src="${item.image}">

            <div class="products-card-body">

                <h3>${item.title}</h3>

                <p>Категория продукти.</p>

                </div>

        </div>

    </a>

`;

    });

}

/* FITTINGS */

if(
    currentCat === "pneumatics" &&
    currentSub === "fittings" &&
    !currentItem &&
    grid
){

    heading.textContent =
        "Фитинги и свързващи елементи";

    grid.innerHTML = "";

    productsData.fittings.forEach(item => {

        grid.innerHTML += `

    <a href="${item.url}"
       class="products-card-link">

        <div class="products-card">

            <img src="${item.image}">

            <div class="products-card-body">

                <h3>${item.title}</h3>

                <p>Категория продукти.</p>

                </div>

        </div>

    </a>

`;

    });

}

/* VALVES THIRD LEVEL */

if(
    currentCat === "pneumatics" &&
    currentSub === "valves" &&
    currentItem === "manual-valves" &&
    grid
){
    heading.textContent = "Ръчно управлявани";
    grid.innerHTML = "";
}

if(
    currentCat === "pneumatics" &&
    currentSub === "valves" &&
    currentItem === "pneumatic-mechanical-valves" &&
    grid
){
    heading.textContent = "Пневматично и механично управлявани";
    grid.innerHTML = "";
}

if(
    currentCat === "pneumatics" &&
    currentSub === "valves" &&
    currentItem === "solenoid-valves" &&
    grid
){
    heading.textContent = "Електромагнитни";
    grid.innerHTML = "";
}

if(
    currentCat === "pneumatics" &&
    currentSub === "valves" &&
    currentItem === "valve-islands" &&
    grid
){
    heading.textContent = "Вентилни острови";
    grid.innerHTML = "";
}

if(
    currentCat === "pneumatics" &&
    currentSub === "valves" &&
    currentItem === "special-valves" &&
    grid
){
    heading.textContent = "Специализирани вентили";
    grid.innerHTML = "";
}

if(
    currentCat === "pneumatics" &&
    currentSub === "valves" &&
    currentItem === "logic-elements" &&
    grid
){
    heading.textContent = "Логически и интегрирани елементи";
    grid.innerHTML = "";
}

/* AIR PREPARATION THIRD LEVEL */

if(
    currentCat === "pneumatics" &&
    currentSub === "air-preparation" &&
    currentItem === "air-treatment-units" &&
    grid
){
    heading.textContent = "Пневмо-подготвящи групи";
    grid.innerHTML = "";
}

if(
    currentCat === "pneumatics" &&
    currentSub === "air-preparation" &&
    currentItem === "filter-regulators" &&
    grid
){
    heading.textContent = "Филтър-регулаторни групи";
    grid.innerHTML = "";
}

if(
    currentCat === "pneumatics" &&
    currentSub === "air-preparation" &&
    currentItem === "filters" &&
    grid
){
    heading.textContent = "Филтри";
    grid.innerHTML = "";
}

if(
    currentCat === "pneumatics" &&
    currentSub === "air-preparation" &&
    currentItem === "soft-start" &&
    grid
){
    heading.textContent = "Плавен пуск";
    grid.innerHTML = "";
}

if(
    currentCat === "pneumatics" &&
    currentSub === "air-preparation" &&
    currentItem === "pressure-regulators" &&
    grid
){
    heading.textContent = "Регулатори на налягане";
    grid.innerHTML = "";
}

if(
    currentCat === "pneumatics" &&
    currentSub === "air-preparation" &&
    currentItem === "lubricators" &&
    grid
){
    heading.textContent = "Омаслители";
    grid.innerHTML = "";
}

/* FITTINGS THIRD LEVEL */

if(
    currentCat === "pneumatics" &&
    currentSub === "fittings" &&
    currentItem === "tube-fittings" &&
    grid
){
    heading.textContent = "Пневматични фитинги за шлаух";
    grid.innerHTML = "";
}

if(
    currentCat === "pneumatics" &&
    currentSub === "fittings" &&
    currentItem === "quick-couplings" &&
    grid
){
    heading.textContent = "Бързи връзки и съединения";
    grid.innerHTML = "";
}

if(
    currentCat === "pneumatics" &&
    currentSub === "fittings" &&
    currentItem === "silencers" &&
    grid
){
    heading.textContent = "Шумозаглушители";
    grid.innerHTML = "";
}

if(
    currentCat === "pneumatics" &&
    currentSub === "fittings" &&
    currentItem === "tubes-hoses" &&
    grid
){
    heading.textContent = "Шлаухи и маркучи";
    grid.innerHTML = "";
}
    

/* =========================
   VACUUM
========================= */

if(
    currentCat === "vacuum" &&
    !currentSub &&
    grid
){

    grid.innerHTML = "";

    productsData.vacuum.forEach(item => {

        grid.innerHTML += `

    <a href="${item.url}"
       class="products-card-link">

        <div class="products-card">

            <img src="${item.image}">

            <div class="products-card-body">

                <h3>${item.title}</h3>

                <p>Категория продукти.</p>

                </div>

        </div>

    </a>

`;

    });

}

if(
    currentCat === "vacuum" &&
    currentSub === "generators" &&
     !currentItem &&
    grid
){

    heading.textContent =
        "Вакуум генератори и помпи";

    grid.innerHTML = "";

    productsData.generators.forEach(item => {

        grid.innerHTML += `

    <a href="${item.url}"
       class="products-card-link">

        <div class="products-card">

            <img src="${item.image}">

            <div class="products-card-body">

                <h3>${item.title}</h3>

                <p>Категория продукти.</p>

                </div>

        </div>

    </a>

`;

    });

}

/* GENERATORS THIRD LEVEL */

if(
    currentCat === "vacuum" &&
    currentSub === "generators" &&
    currentItem === "standard-generators" &&
    grid
){

    heading.textContent =
        "Стандартни генератори";

    grid.innerHTML = "";

}

if(
    currentCat === "vacuum" &&
    currentSub === "generators" &&
    currentItem === "multistage-generators" &&
    grid
){

    heading.textContent =
        "Многостепенни генератори";

    grid.innerHTML = "";

}

if(
    currentCat === "vacuum" &&
    currentSub === "generators" &&
    currentItem === "integrated-generators" &&
    grid
){

    heading.textContent =
        "Интегрирани генератори";

    grid.innerHTML = "";

}

if(
    currentCat === "vacuum" &&
    currentSub === "generators" &&
    currentItem === "special-generators" &&
    grid
){

    heading.textContent =
        "Специализирани генератори";

    grid.innerHTML = "";

}

if(
    currentCat === "vacuum" &&
    currentSub === "cups" &&
    grid
){

    heading.textContent =
        "Вакуумни вендузи";

    grid.innerHTML = "";

    productsData.cups.forEach(item => {

        grid.innerHTML += `

    <a href="${item.url}"
       class="products-card-link">

        <div class="products-card">

            <img src="${item.image}">

            <div class="products-card-body">

                <h3>${item.title}</h3>

                <p>Категория продукти.</p>

                </div>

        </div>

    </a>

`;

    });

}

/* CUPS THIRD LEVEL */

if(
    currentCat === "vacuum" &&
    currentSub === "cups" &&
    currentItem === "flat-cups" &&
    grid
){

    heading.textContent =
        "Плоски вендузи";

    grid.innerHTML = "";

}

if(
    currentCat === "vacuum" &&
    currentSub === "cups" &&
    currentItem === "bellows-cups" &&
    grid
){

    heading.textContent =
        "Гофрирани вендузи";

    grid.innerHTML = "";

}

if(
    currentCat === "vacuum" &&
    currentSub === "cups" &&
    currentItem === "oval-cups" &&
    grid
){

    heading.textContent =
        "Овални вендузи";

    grid.innerHTML = "";

}

if(
    currentCat === "vacuum" &&
    currentSub === "cups" &&
    currentItem === "special-cups" &&
    grid
){

    heading.textContent =
        "Специализирани вендузи";

    grid.innerHTML = "";

}

if(
    currentCat === "vacuum" &&
    currentSub === "grippers" &&
     !currentItem &&
    grid
){

    heading.textContent =
        "Вакуумни хващачи";

    grid.innerHTML = "";

}

if(
    currentCat === "vacuum" &&
    currentSub === "mounting" &&
     !currentItem &&
    grid
){

    heading.textContent =
        "Монтажни елементи";

    grid.innerHTML = "";

}

if(
    currentCat === "vacuum" &&
    currentSub === "blowers" &&
     !currentItem &&
    grid
){

    heading.textContent =
        "Въздуходувки";

    grid.innerHTML = "";

}

if(
    currentCat === "vacuum" &&
    currentSub === "accessories" &&
     !currentItem &&
    grid
){

    heading.textContent =
        "Вакуумни аксесоари";

    grid.innerHTML = "";

}

/* =========================
   LINEAR
========================= */

if(
    currentCat === "linear" &&
    !currentSub &&
    grid
){

    grid.innerHTML = "";

    productsData.linear.forEach(item => {

        grid.innerHTML += `

    <a href="${item.url}"
       class="products-card-link">

        <div class="products-card">

            <img src="${item.image}">

            <div class="products-card-body">

                <h3>${item.title}</h3>

                <p>Категория продукти.</p>

                </div>

        </div>

    </a>

`;

    });

}

if(
    currentCat === "linear" &&
    currentSub === "components" &&
     !currentItem &&
    grid
){

    heading.textContent =
        "Линейни компоненти";

    grid.innerHTML = "";

    productsData.components.forEach(item => {

        grid.innerHTML += `

    <a href="${item.url}"
       class="products-card-link">

        <div class="products-card">

            <img src="${item.image}">

            <div class="products-card-body">

                <h3>${item.title}</h3>

                <p>Категория продукти.</p>

                </div>

        </div>

    </a>

`;

    });

}

/* LINEAR COMPONENTS THIRD LEVEL */

if(
    currentCat === "linear" &&
    currentSub === "components" &&
    currentItem === "linear-guides" &&
    grid
){
    heading.textContent = "Линейни направляващи";
    grid.innerHTML = "";
}

if(
    currentCat === "linear" &&
    currentSub === "components" &&
    currentItem === "ball-bushings" &&
    grid
){
    heading.textContent = "Сачмени втулки";
    grid.innerHTML = "";
}

if(
    currentCat === "linear" &&
    currentSub === "components" &&
    currentItem === "cross-roller-bearings" &&
    grid
){
    heading.textContent = "Кръстосани ролкови лагери";
    grid.innerHTML = "";
}

if(
    currentCat === "linear" &&
    currentSub === "components" &&
    currentItem === "ball-screws" &&
    grid
){
    heading.textContent = "Сачмено-винтови двойки (СВД)";
    grid.innerHTML = "";
}

if(
    currentCat === "linear" &&
    currentSub === "components" &&
    currentItem === "racks-pinion" &&
    grid
){
    heading.textContent = "Рейки и зъбни колела";
    grid.innerHTML = "";
}

if(
    currentCat === "linear" &&
    currentSub === "components" &&
    currentItem === "linear-accessories" &&
    grid
){
    heading.textContent = "Аксесоари";
    grid.innerHTML = "";
}


if(
    currentCat === "linear" &&
    currentSub === "profiles" &&
     !currentItem &&
    grid
){

    heading.textContent =
        "Индустриални алуминиеви профилни системи";

    grid.innerHTML = "";

    productsData.profiles.forEach(item => {

        grid.innerHTML += `

    <a href="${item.url}"
       class="products-card-link">

        <div class="products-card">

            <img src="${item.image}">

            <div class="products-card-body">

                <h3>${item.title}</h3>

                <p>Категория продукти.</p>

                </div>

        </div>

    </a>

`;

    });

}

/* PROFILES THIRD LEVEL */

if(
    currentCat === "linear" &&
    currentSub === "profiles" &&
    currentItem === "profile-series-30" &&
    grid
){
    heading.textContent = "Профили серия 30";
    grid.innerHTML = "";
}

if(
    currentCat === "linear" &&
    currentSub === "profiles" &&
    currentItem === "profile-series-45" &&
    grid
){
    heading.textContent = "Профили серия 45";
    grid.innerHTML = "";
}

if(
    currentCat === "linear" &&
    currentSub === "profiles" &&
    currentItem === "special-profiles" &&
    grid
){
    heading.textContent = "Специални профили";
    grid.innerHTML = "";
}

if(
    currentCat === "linear" &&
    currentSub === "profiles" &&
    currentItem === "profile-accessories" &&
    grid
){
    heading.textContent = "Свързващи елементи и аксесоари";
    grid.innerHTML = "";
}

if(
    currentCat === "linear" &&
    currentSub === "modules" &&
    grid
){

    heading.textContent =
        "Линейни модули";

    grid.innerHTML = "";

}

if(
    currentCat === "linear" &&
    currentSub === "actuators" &&
    grid
){

    heading.textContent =
        "Електрически актуатори";

    grid.innerHTML = "";

}

/* =========================
   DRIVES
========================= */

if(
    currentCat === "drives" &&
    !currentSub &&
    grid
){

    grid.innerHTML = "";

    productsData.drives.forEach(item => {

        grid.innerHTML += `

    <a href="${item.url}"
       class="products-card-link">

        <div class="products-card">

            <img src="${item.image}">

            <div class="products-card-body">

                <h3>${item.title}</h3>

                <p>Категория продукти.</p>

                </div>

        </div>

    </a>

`;

    });

}

if(
    currentCat === "drives" &&
    currentSub === "electric-drives" &&
    !currentItem &&
    grid
){

    heading.textContent =
        "Електрозадвижване";

    grid.innerHTML = "";

    productsData.electricDrives.forEach(item => {

        grid.innerHTML += `

    <a href="${item.url}"
       class="products-card-link">

        <div class="products-card">

            <img src="${item.image}">

            <div class="products-card-body">

                <h3>${item.title}</h3>

                <p>Категория продукти.</p>

                </div>

        </div>

    </a>

`;

    });

}

/* ELECTRIC DRIVES THIRD LEVEL */

if(
    currentCat === "drives" &&
    currentSub === "electric-drives" &&
    currentItem === "electric-motors" &&
    grid
){

    heading.textContent =
        "Електромотори";

    grid.innerHTML = "";

}

if(
    currentCat === "drives" &&
    currentSub === "electric-drives" &&
    currentItem === "gearboxes" &&
    grid
){

    heading.textContent =
        "Редуктори";

    grid.innerHTML = "";

}

if(
    currentCat === "drives" &&
    currentSub === "electric-drives" &&
    currentItem === "vfd" &&
    grid
){

    heading.textContent =
        "Честотни преобразуватели (VFD)";

    grid.innerHTML = "";

}

if(
    currentCat === "drives" &&
    currentSub === "electric-drives" &&
    currentItem === "softstart" &&
    grid
){

    heading.textContent =
        "Плавен пуск (Softstart)";

    grid.innerHTML = "";

}

if(
    currentCat === "drives" &&
    currentSub === "servo" &&
    !currentItem &&
    grid
){

    heading.textContent =
        "Серво системи и Motion Control";

    grid.innerHTML = "";

    productsData.servo.forEach(item => {

        grid.innerHTML += `

    <a href="${item.url}"
       class="products-card-link">

        <div class="products-card">

            <img src="${item.image}">

            <div class="products-card-body">

                <h3>${item.title}</h3>

                <p>Категория продукти.</p>

                </div>

        </div>

    </a>

`;

    });

}

/* SERVO THIRD LEVEL */

if(
    currentCat === "drives" &&
    currentSub === "servo" &&
    currentItem === "servo-motors" &&
    grid
){

    heading.textContent =
        "Серво мотори";

    grid.innerHTML = "";

}

if(
    currentCat === "drives" &&
    currentSub === "servo" &&
    currentItem === "planetary-gearboxes" &&
    grid
){

    heading.textContent =
        "Планетарни редуктори за серво";

    grid.innerHTML = "";

}

if(
    currentCat === "drives" &&
    currentSub === "servo" &&
    currentItem === "motion-controllers" &&
    grid
){

    heading.textContent =
        "Motion контролери";

    grid.innerHTML = "";

}

if(
    currentCat === "drives" &&
    currentSub === "servo" &&
    currentItem === "servo-drives" &&
    grid
){

    heading.textContent =
        "Серво драйвери";

    grid.innerHTML = "";

}

if(
    currentCat === "drives" &&
    currentSub === "plc" &&
    grid
){

    heading.textContent =
        "PLC контролери";

    grid.innerHTML = "";

}

if(
    currentCat === "drives" &&
    currentSub === "hmi" &&
    grid
){

    heading.textContent =
        "HMI панели";

    grid.innerHTML = "";

}


/* =========================
   ELECTRICAL
========================= */

if(
    currentCat === "electrical" &&
    !currentSub &&
    grid
){

    grid.innerHTML = "";

    productsData.electrical.forEach(item => {

        grid.innerHTML += `

    <a href="${item.url}"
       class="products-card-link">

        <div class="products-card">

            <img src="${item.image}">

            <div class="products-card-body">

                <h3>${item.title}</h3>

                <p>Категория продукти.</p>

                </div>

        </div>

    </a>

`;

    });

}

if(
    currentCat === "electrical" &&
    currentSub === "switching" &&
    !currentItem &&
    grid
){

    heading.textContent =
        "Комутационна апаратура";

    grid.innerHTML = "";

    productsData.switching.forEach(item => {

        grid.innerHTML += `

    <a href="${item.url}"
       class="products-card-link">

        <div class="products-card">

            <img src="${item.image}">

            <div class="products-card-body">

                <h3>${item.title}</h3>

                <p>Категория продукти.</p>

                </div>

        </div>

    </a>

`;

    });

}

/* SWITCHING THIRD LEVEL */

if(
    currentCat === "electrical" &&
    currentSub === "switching" &&
    currentItem === "pushbuttons" &&
    grid
){

    heading.textContent =
        "Бутони и превключватели";

    grid.innerHTML = "";

}

if(
    currentCat === "electrical" &&
    currentSub === "switching" &&
    currentItem === "control-stations" &&
    grid
){

    heading.textContent =
        "Станции за управление";

    grid.innerHTML = "";

}

if(
    currentCat === "electrical" &&
    currentSub === "switching" &&
    currentItem === "signal-lamps" &&
    grid
){

    heading.textContent =
        "Сигнални лампи";

    grid.innerHTML = "";

}

if(
    currentCat === "electrical" &&
    currentSub === "protection" &&
    !currentItem &&
    grid
){

    heading.textContent =
        "Предпазна апаратура";

    grid.innerHTML = "";

    productsData.protection.forEach(item => {

        grid.innerHTML += `

    <a href="${item.url}"
       class="products-card-link">

        <div class="products-card">

            <img src="${item.image}">

            <div class="products-card-body">

                <h3>${item.title}</h3>

                <p>Категория продукти.</p>

                </div>

        </div>

    </a>

`;

    });

}

/* PROTECTION THIRD LEVEL */

if(
    currentCat === "electrical" &&
    currentSub === "protection" &&
    currentItem === "mcb" &&
    grid
){

    heading.textContent =
        "Автоматични прекъсвачи";

    grid.innerHTML = "";

}

if(
    currentCat === "electrical" &&
    currentSub === "protection" &&
    currentItem === "rcd" &&
    grid
){

    heading.textContent =
        "Дефектнотокови защити";

    grid.innerHTML = "";

}

if(
    currentCat === "electrical" &&
    currentSub === "protection" &&
    currentItem === "surge-protection" &&
    grid
){

    heading.textContent =
        "Защити от пренапрежение (Арестори)";

    grid.innerHTML = "";

}

if(
    currentCat === "electrical" &&
    currentSub === "protection" &&
    currentItem === "mccb" &&
    grid
){

    heading.textContent =
        "Силови прекъсвачи";

    grid.innerHTML = "";

}

if(
    currentCat === "electrical" &&
    currentSub === "motor-control" &&
    !currentItem &&
    grid
){

    heading.textContent =
        "Моторно управление и защита";

    grid.innerHTML = "";

    productsData.motorControl.forEach(item => {

        grid.innerHTML += `

    <a href="${item.url}"
       class="products-card-link">

        <div class="products-card">

            <img src="${item.image}">

            <div class="products-card-body">

                <h3>${item.title}</h3>

                <p>Категория продукти.</p>

                </div>

        </div>

    </a>

`;

    });

}

/* MOTOR CONTROL THIRD LEVEL */

if(
    currentCat === "electrical" &&
    currentSub === "motor-control" &&
    currentItem === "contactors" &&
    grid
){

    heading.textContent =
        "Контактори";

    grid.innerHTML = "";

}

if(
    currentCat === "electrical" &&
    currentSub === "motor-control" &&
    currentItem === "thermal-overloads" &&
    grid
){

    heading.textContent =
        "Терморелета";

    grid.innerHTML = "";

}

if(
    currentCat === "electrical" &&
    currentSub === "motor-control" &&
    currentItem === "motor-protection" &&
    grid
){

    heading.textContent =
        "Моторни защити";

    grid.innerHTML = "";

}

if(
    currentCat === "electrical" &&
    currentSub === "relays" &&
    !currentItem &&
    grid
){

    heading.textContent =
        "Релета";

    grid.innerHTML = "";

    productsData.relays.forEach(item => {

        grid.innerHTML += `

    <a href="${item.url}"
       class="products-card-link">

        <div class="products-card">

            <img src="${item.image}">

            <div class="products-card-body">

                <h3>${item.title}</h3>

                <p>Категория продукти.</p>

                </div>

        </div>

    </a>

`;

    });

}

/* RELAYS THIRD LEVEL */

if(
    currentCat === "electrical" &&
    currentSub === "relays" &&
    currentItem === "interface-relays" &&
    grid
){

    heading.textContent =
        "Интерфейсни релета";

    grid.innerHTML = "";

}

if(
    currentCat === "electrical" &&
    currentSub === "relays" &&
    currentItem === "time-relays" &&
    grid
){

    heading.textContent =
        "Времерелета";

    grid.innerHTML = "";

}

if(
    currentCat === "electrical" &&
    currentSub === "relays" &&
    currentItem === "monitoring-relays" &&
    grid
){

    heading.textContent =
        "Контролни релета";

    grid.innerHTML = "";

}

if(
    currentCat === "electrical" &&
    currentSub === "measuring" &&
    !currentItem &&
    grid
){

    heading.textContent =
        "Електроизмервателни уреди";

    grid.innerHTML = "";

    productsData.meters.forEach(item => {

        grid.innerHTML += `

    <a href="${item.url}"
       class="products-card-link">

        <div class="products-card">

            <img src="${item.image}">

            <div class="products-card-body">

                <h3>${item.title}</h3>

                <p>Категория продукти.</p>

                </div>

        </div>

    </a>

`;

    });

}

/* MEASURING THIRD LEVEL */

if(
    currentCat === "electrical" &&
    currentSub === "measuring" &&
    currentItem === "analog-meters" &&
    grid
){

    heading.textContent =
        "Механични и аналогови";

    grid.innerHTML = "";

}

if(
    currentCat === "electrical" &&
    currentSub === "measuring" &&
    currentItem === "digital-meters" &&
    grid
){

    heading.textContent =
        "Дигитални уреди";

    grid.innerHTML = "";

}

if(
    currentCat === "electrical" &&
    currentSub === "installation" &&
    !currentItem &&
    grid
){

    heading.textContent =
        "Инсталационни компоненти";

    grid.innerHTML = "";

    productsData.installation.forEach(item => {

        grid.innerHTML += `

    <a href="${item.url}"
       class="products-card-link">

        <div class="products-card">

            <img src="${item.image}">

            <div class="products-card-body">

                <h3>${item.title}</h3>

                <p>Категория продукти.</p>

                </div>

        </div>

    </a>

`;

    });

}

/* INSTALLATION THIRD LEVEL */

if(
    currentCat === "electrical" &&
    currentSub === "installation" &&
    currentItem === "terminals" &&
    grid
){

    heading.textContent =
        "Клеми";

    grid.innerHTML = "";

}

if(
    currentCat === "electrical" &&
    currentSub === "installation" &&
    currentItem === "din-rail" &&
    grid
){

    heading.textContent =
        "Шинен монтаж";

    grid.innerHTML = "";

}

if(
    currentCat === "electrical" &&
    currentSub === "installation" &&
    currentItem === "cable-management" &&
    grid
){

    heading.textContent =
        "Кабелни канали, вериги и др.";

    grid.innerHTML = "";

}

if(
    currentCat === "electrical" &&
    currentSub === "installation" &&
    currentItem === "enclosures" &&
    grid
){

    heading.textContent =
        "Електрически табла";

    grid.innerHTML = "";

}

/* =========================
   SENSORS
========================= */

if(
    currentCat === "sensors" &&
    !currentSub &&
    grid
){

    grid.innerHTML = "";

    productsData.sensors.forEach(item => {

        grid.innerHTML += `

    <a href="${item.url}"
       class="products-card-link">

        <div class="products-card">

            <img src="${item.image}">

            <div class="products-card-body">

                <h3>${item.title}</h3>

                <p>Категория продукти.</p>

                </div>

        </div>

    </a>

`;

    });

}

if(
    currentCat === "sensors" &&
    currentSub === "inductive" &&
    grid
){

    heading.textContent =
        "Индуктивни датчици";

    grid.innerHTML = "";

}

if(
    currentCat === "sensors" &&
    currentSub === "capacitive" &&
    grid
){

    heading.textContent =
        "Капацитивни датчици";

    grid.innerHTML = "";

}

if(
    currentCat === "sensors" &&
    currentSub === "photoelectric" &&
    grid
){

    heading.textContent =
        "Фотоелектрични датчици";

    grid.innerHTML = "";

}

if(
    currentCat === "sensors" &&
    currentSub === "magnetic" &&
    grid
){

    heading.textContent =
        "Магнитни датчици";

    grid.innerHTML = "";

}

if(
    currentCat === "sensors" &&
    currentSub === "limit-switches" &&
    grid
){

    heading.textContent =
        "Крайни изключватели";

    grid.innerHTML = "";

}

if(
    currentCat === "sensors" &&
    currentSub === "ultrasonic" &&
    grid
){

    heading.textContent =
        "Ултразвукови датчици";

    grid.innerHTML = "";

}

if(
    currentCat === "sensors" &&
    currentSub === "iolink" &&
    grid
){

    heading.textContent =
        "Интелигентни сензори и IO-Link";

    grid.innerHTML = "";

}


/* =========================
   INSTRUMENTATION
========================= */

if(
    currentCat === "instrumentation" &&
    !currentSub &&
    grid
){

    grid.innerHTML = "";

    productsData.instrumentation.forEach(item => {

        grid.innerHTML += `

    <a href="${item.url}"
       class="products-card-link">

        <div class="products-card">

            <img src="${item.image}">

            <div class="products-card-body">

                <h3>${item.title}</h3>

                <p>Категория продукти.</p>

                </div>

        </div>

    </a>

`;

    });

}

if(
    currentCat === "instrumentation" &&
    currentSub === "flow" &&
    grid
){

    heading.textContent =
        "Дебит";

    grid.innerHTML = "";

}

if(
    currentCat === "instrumentation" &&
    currentSub === "pressure" &&
    grid
){

    heading.textContent =
        "Налягане";

    grid.innerHTML = "";

}

if(
    currentCat === "instrumentation" &&
    currentSub === "level-switches" &&
    grid
){

    heading.textContent =
        "Нивосигнализатори";

    grid.innerHTML = "";

}

if(
    currentCat === "instrumentation" &&
    currentSub === "level-meters" &&
    grid
){

    heading.textContent =
        "Нивомери";

    grid.innerHTML = "";

}

if(
    currentCat === "instrumentation" &&
    currentSub === "temperature" &&
    grid
){

    heading.textContent =
        "Температура";

    grid.innerHTML = "";

}

if(
    currentCat === "instrumentation" &&
    currentSub === "accessories" &&
    grid
){

    heading.textContent =
        "Аксесоари";

    grid.innerHTML = "";

}

/* =========================
   ENGINEERING
========================= */

if(
    currentCat === "engineering" &&
    !currentSub &&
    grid
){

    grid.innerHTML = "";

    productsData.engineering.forEach(item => {

        grid.innerHTML += `

    <a href="${item.url}"
       class="products-card-link">

        <div class="products-card">

            <img src="${item.image}">

            <div class="products-card-body">

                <h3>${item.title}</h3>

                <p>Категория продукти.</p>

                </div>

        </div>

    </a>

`;

    });

}

if(
    currentCat === "engineering" &&
    currentSub === "mechanical-components" &&
    !currentItem &&
    grid
){

    heading.textContent =
        "Механични компоненти";

    grid.innerHTML = "";

    productsData.mechanicalComponents.forEach(item => {

        grid.innerHTML += `

    <a href="${item.url}"
       class="products-card-link">

        <div class="products-card">

            <img src="${item.image}">

            <div class="products-card-body">

                <h3>${item.title}</h3>

                <p>Категория продукти.</p>

                </div>

        </div>

    </a>

`;

    });

}

/* MECHANICAL COMPONENTS THIRD LEVEL */

if(
    currentCat === "engineering" &&
    currentSub === "mechanical-components" &&
    currentItem === "bearings" &&
    grid
){

    heading.textContent =
        "Лагери";

    grid.innerHTML = "";

}

if(
    currentCat === "engineering" &&
    currentSub === "mechanical-components" &&
    currentItem === "bearing-housings" &&
    grid
){

    heading.textContent =
        "Лагерни тела";

    grid.innerHTML = "";

}

if(
    currentCat === "engineering" &&
    currentSub === "mechanical-components" &&
    currentItem === "couplings" &&
    grid
){

    heading.textContent =
        "Съединители";

    grid.innerHTML = "";

}

if(
    currentCat === "engineering" &&
    currentSub === "mechanical-components" &&
    currentItem === "mechanical-drives" &&
    grid
){

    heading.textContent =
        "Механични предавки";

    grid.innerHTML = "";

}

if(
    currentCat === "engineering" &&
    currentSub === "machine-elements" &&
    grid
){

    heading.textContent =
        "Машинни елементи";

    grid.innerHTML = "";

}

if(
    currentCat === "engineering" &&
    currentSub === "engineering-adhesives" &&
    grid
){

    heading.textContent =
        "Инженерни лепила";

    grid.innerHTML = "";

}

if(
    currentCat === "engineering" &&
    currentSub === "engineering-plastics" &&
    grid
){

    heading.textContent =
        "Инженерни пластмаси";

    grid.innerHTML = "";

}

if(
    currentCat === "engineering" &&
    currentSub === "stainless-steel-mesh" &&
    grid
){

    heading.textContent =
        "Неръждаема мрежа";

    grid.innerHTML = "";

}

if(
    currentCat === "engineering" &&
    currentSub === "clamps" &&
    grid
){

    heading.textContent =
        "Стяги";

    grid.innerHTML = "";

}


/* =========================
   MANUFACTURING
========================= */

if(
    currentCat === "custom" &&
    !currentSub &&
    grid
){

    grid.innerHTML = "";

    machinesData.custom.forEach(item => {

        grid.innerHTML += `

    <a href="${item.url}"
       class="products-card-link">

        <div class="products-card">

            <img src="${item.image}">

            <div class="products-card-body">

                <h3>${item.title}</h3>

                <p>Категория продукти.</p>

                </div>

        </div>

    </a>

`;

    });

}

if(
    currentCat === "industrial" &&
    !currentSub &&
    grid
){

    grid.innerHTML = "";

    machinesData.industrial.forEach(item => {

        grid.innerHTML += `

    <a href="${item.url}"
       class="products-card-link">

        <div class="products-card">

            <img src="${item.image}">

            <div class="products-card-body">

                <h3>${item.title}</h3>

                <p>Категория продукти.</p>

                </div>

        </div>

    </a>

`;

    });

}

if(
    currentCat === "panels" &&
    !currentSub &&
    grid
){

    grid.innerHTML = "";

    machinesData.panels.forEach(item => {

        grid.innerHTML += `

    <a href="${item.url}"
       class="products-card-link">

        <div class="products-card">

            <img src="${item.image}">

            <div class="products-card-body">

                <h3>${item.title}</h3>

                <p>Категория продукти.</p>

                </div>

        </div>

    </a>

`;

    });

}

if(
    currentCat === "cranes" &&
    !currentSub &&
    grid
){

    grid.innerHTML = "";

    machinesData.cranes.forEach(item => {

        grid.innerHTML += `

    <a href="${item.url}"
       class="products-card-link">

        <div class="products-card">

            <img src="${item.image}">

            <div class="products-card-body">

                <h3>${item.title}</h3>

                <p>Категория продукти.</p>

            </div>

        </div>

    </a>

`;

    });

}

if(
    currentCat === "conveyors" &&
    !currentSub &&
    grid
){

    grid.innerHTML = "";

    machinesData.conveyors.forEach(item => {

        grid.innerHTML += `

    <a href="${item.url}"
       class="products-card-link">

        <div class="products-card">

            <img src="${item.image}">

            <div class="products-card-body">

                <h3>${item.title}</h3>

                <p>Категория продукти.</p>

            </div>

        </div>

    </a>

`;

    });

}

if(
    currentCat === "robots" &&
    !currentSub &&
    grid
){

    grid.innerHTML = "";

    machinesData.robots.forEach(item => {

        grid.innerHTML += `

    <a href="${item.url}"
       class="products-card-link">

        <div class="products-card">

            <img src="${item.image}">

            <div class="products-card-body">

                <h3>${item.title}</h3>

                <p>Категория продукти.</p>

                </div>

        </div>

    </a>

`;

    });

}

if(
    currentCat === "machining" &&
    !currentSub &&
    grid
){

    grid.innerHTML = "";

    machinesData.machining.forEach(item => {

        grid.innerHTML += `

    <a href="${item.url}"
       class="products-card-link">

        <div class="products-card">

            <img src="${item.image}">

            <div class="products-card-body">

                <h3>${item.title}</h3>

                <p>Категория продукти.</p>

                </div>

        </div>

    </a>

`;

    });

}

if(
    currentCat === "service" &&
    grid
){

    heading.textContent =
        "Сервиз и поддръжка";

    grid.innerHTML = "";

}


/* =========================
   CRANES SUBCATEGORIES
========================= */

if(currentCat === "cranes" && currentSub === "column-jib" && grid){

    heading.textContent =
        "Колонни конзолни кранове";

    grid.innerHTML = "";

}

if(currentCat === "cranes" && currentSub === "wall-jib" && grid){

    heading.textContent =
        "Стенни конзолни кранове";

    grid.innerHTML = "";

}

if(currentCat === "cranes" && currentSub === "monorail" && grid){

    heading.textContent =
        "Монорелсови системи";

    grid.innerHTML = "";

}

if(currentCat === "cranes" && currentSub === "single-girder" && grid){

    heading.textContent =
        "Едногредови кранове";

    grid.innerHTML = "";

}

if(currentCat === "cranes" && currentSub === "double-girder" && grid){

    heading.textContent =
        "Двугредови кранове";

    grid.innerHTML = "";

}

if(currentCat === "cranes" && currentSub === "telescopic" && grid){

    heading.textContent =
        "Телескопични системи";

    grid.innerHTML = "";

}

if(currentCat === "cranes" && currentSub === "curved" && grid){

    heading.textContent =
        "Криволинейни системи";

    grid.innerHTML = "";

}

if(currentCat === "cranes" && currentSub === "lifting" && grid){

    heading.textContent =
        "Подемна техника";

    grid.innerHTML = "";

}

/* =========================
   CONVEYORS SUBCATEGORIES
========================= */

if(currentCat === "conveyors" && currentSub === "roller" && grid){

    heading.textContent =
        "Ролкови конвейери";

    grid.innerHTML = "";

}

if(currentCat === "conveyors" && currentSub === "belt" && grid){

    heading.textContent =
        "Лентови конвейери";

    grid.innerHTML = "";

}

if(currentCat === "conveyors" && currentSub === "slat" && grid){

    heading.textContent =
        "Пластинчати конвейери";

    grid.innerHTML = "";

}

if(currentCat === "conveyors" && currentSub === "modular" && grid){

    heading.textContent =
        "Конвейери с модулна лента";

    grid.innerHTML = "";

}

if(currentCat === "conveyors" && currentSub === "elevators" && grid){

    heading.textContent =
        "Елеватори";

    grid.innerHTML = "";

}

if(currentCat === "conveyors" && currentSub === "transfer" && grid){

    heading.textContent =
        "Трансферни системи";

    grid.innerHTML = "";

}



if(
    currentCat === "partners-pneumatics" &&
    !currentSub &&
    grid
){

    grid.innerHTML = "";

    partnersData.partnersPneumatics.forEach(item => {

        grid.innerHTML += `

    <a href="${item.url}"
       class="products-card-link">

        <div class="products-card">

            <img src="${item.image}">

            <div class="products-card-body">

                <h3>${item.title}</h3>

                <p>Категория продукти.</p>

                </div>

        </div>

    </a>

`;

    });

}

if(
    currentCat === "partners-vacuum" &&
    !currentSub &&
    grid
){

    grid.innerHTML = "";

    partnersData.partnersVacuum.forEach(item => {

        grid.innerHTML += `

    <a href="${item.url}"
       class="products-card-link">

        <div class="products-card">

            <img src="${item.image}">

            <div class="products-card-body">

                <h3>${item.title}</h3>

                <p>Категория продукти.</p>

                </div>

        </div>

    </a>

`;

    });

}

if(
    currentCat === "partners-linear" &&
    !currentSub &&
    grid
){

    grid.innerHTML = "";

    partnersData.partnersLinear.forEach(item => {

        grid.innerHTML += `

    <a href="${item.url}"
       class="products-card-link">

        <div class="products-card">

            <img src="${item.image}">

            <div class="products-card-body">

                <h3>${item.title}</h3>

                <p>Категория продукти.</p>

                </div>

        </div>

    </a>

`;

    });

}

if(
    currentCat === "partners-drives" &&
    !currentSub &&
    grid
){

    grid.innerHTML = "";

    partnersData.partnersDrives.forEach(item => {

        grid.innerHTML += `

    <a href="${item.url}"
       class="products-card-link">

        <div class="products-card">

            <img src="${item.image}">

            <div class="products-card-body">

                <h3>${item.title}</h3>

                <p>Категория продукти.</p>

                </div>

        </div>

    </a>

`;

    });

}

if(
    currentCat === "partners-electrical" &&
    !currentSub &&
    grid
){

    grid.innerHTML = "";

    partnersData.partnersElectrical.forEach(item => {

        grid.innerHTML += `

    <a href="${item.url}"
       class="products-card-link">

        <div class="products-card">

            <img src="${item.image}">

            <div class="products-card-body">

                <h3>${item.title}</h3>

                <p>Категория продукти.</p>

                </div>

        </div>

    </a>

`;

    });

}

if(
    currentCat === "partners-sensors" &&
    !currentSub &&
    grid
){

    grid.innerHTML = "";

    partnersData.partnersSensors.forEach(item => {

        grid.innerHTML += `

    <a href="${item.url}"
       class="products-card-link">

        <div class="products-card">

            <img src="${item.image}">

            <div class="products-card-body">

                <h3>${item.title}</h3>

                <p>Категория продукти.</p>

                </div>

        </div>

    </a>

`;

    });

}

if(
    currentCat === "partners-instrumentation" &&
    !currentSub &&
    grid
){

    grid.innerHTML = "";

    partnersData.partnersInstrumentation.forEach(item => {

        grid.innerHTML += `

    <a href="${item.url}"
       class="products-card-link">

        <div class="products-card">

            <img src="${item.image}">

            <div class="products-card-body">

                <h3>${item.title}</h3>

                <p>Категория продукти.</p>

                </div>

        </div>

    </a>

`;

    });

}

if(
    currentCat === "partners-other" &&
    !currentSub &&
    grid
){

    grid.innerHTML = "";

    partnersData.partnersOther.forEach(item => {

        grid.innerHTML += `

    <a href="${item.url}"
       class="products-card-link">

        <div class="products-card">

            <img src="${item.image}">

            <div class="products-card-body">

                <h3>${item.title}</h3>

                <p>Категория продукти.</p>

                </div>

        </div>

    </a>

`;

    });

}




/* =========================
   CUSTOM MACHINES
========================= */

if(
    currentCat === "custom" &&
    currentSub === "assembly" &&
    grid
){

    heading.textContent =
        "Машини за асемблиране";

    grid.innerHTML = "";

}

if(
    currentCat === "custom" &&
    currentSub === "packaging" &&
    grid
){

    heading.textContent =
        "Пакетиране и палетизация";

    grid.innerHTML = "";

}

if(
    currentCat === "custom" &&
    currentSub === "transport" &&
    grid
){

    heading.textContent =
        "Транспортни системи";

    grid.innerHTML = "";

}

if(
    currentCat === "custom" &&
    currentSub === "lines" &&
    grid
){

    heading.textContent =
        "Производствени линии";

    grid.innerHTML = "";

}

if(
    currentCat === "custom" &&
    currentSub === "grippers" &&
    grid
){

    heading.textContent =
        "Грипери и хващачи";

    grid.innerHTML = "";

}

if(
    currentCat === "custom" &&
    currentSub === "processing" &&
    grid
){

    heading.textContent =
        "Обработващи машини";

    grid.innerHTML = "";

}


/* =========================
   INDUSTRIAL MACHINES
========================= */

if(
    currentCat === "industrial" &&
    currentSub === "filling" &&
    grid
){

    heading.textContent =
        "Пълначни машини";

    grid.innerHTML = "";

}

if(
    currentCat === "industrial" &&
    currentSub === "packaging" &&
    grid
){

    heading.textContent =
        "Опаковъчни машини";

    grid.innerHTML = "";

}

if(
    currentCat === "industrial" &&
    currentSub === "labeling" &&
    grid
){

    heading.textContent =
        "Етикетиращи машини";

    grid.innerHTML = "";

}

if(
    currentCat === "industrial" &&
    currentSub === "compressors" &&
    grid
){

    heading.textContent =
        "Компресори";

    grid.innerHTML = "";

}

if(
    currentCat === "industrial" &&
    currentSub === "cranes" &&
    grid
){

    heading.textContent =
        "Кранови системи";

    grid.innerHTML = "";

}

if(
    currentCat === "industrial" &&
    currentSub === "lifting" &&
    grid
){

    heading.textContent =
        "Подемна техника";

    grid.innerHTML = "";

}


/* =========================
   PANELS
========================= */

if(
    currentCat === "panels" &&
    currentSub === "plc" &&
    grid
){

    heading.textContent =
        "PLC табла";

    grid.innerHTML = "";

}

if(
    currentCat === "panels" &&
    currentSub === "control" &&
    grid
){

    heading.textContent =
        "Табла за управление";

    grid.innerHTML = "";

}

if(
    currentCat === "panels" &&
    currentSub === "mcc" &&
    grid
){

    heading.textContent =
        "MCC табла";

    grid.innerHTML = "";

}

if(
    currentCat === "panels" &&
    currentSub === "special" &&
    grid
){

    heading.textContent =
        "Специализирани табла";

    grid.innerHTML = "";

}


/* =========================
   ROBOTICS
========================= */

if(
    currentCat === "robots" &&
    currentSub === "industrial" &&
    grid
){

    heading.textContent =
        "Индустриални роботи";

    grid.innerHTML = "";

}

if(
    currentCat === "robots" &&
    currentSub === "cobots" &&
    grid
){

    heading.textContent =
        "Кооперативни роботи (Коботи)";

    grid.innerHTML = "";

}


/* =========================
   MACHINING
========================= */

if(
    currentCat === "machining" &&
    currentSub === "cnc" &&
    grid
){

    heading.textContent =
        "CNC фрезоване";

    grid.innerHTML = "";

}

if(
    currentCat === "machining" &&
    currentSub === "turning" &&
    grid
){

    heading.textContent =
        "Струговане";

    grid.innerHTML = "";

}

if(
    currentCat === "machining" &&
    currentSub === "laser" &&
    grid
){

    heading.textContent =
        "Лазерно рязане";

    grid.innerHTML = "";

}





   /* =========================
   SCROLL TO CONTENT
========================= */

window.addEventListener("load", () => {

    const previousPage =
        sessionStorage.getItem("masterPage");

    const currentPage =
        document.body.dataset.page || "";

    if(
        previousPage &&
        previousPage === currentPage
    ){

        const heading =
            document.getElementById(
                "products-heading"
            );

        if(heading){

            setTimeout(() => {

                const y =
                    heading.getBoundingClientRect().top +
                    window.pageYOffset -
                    120;

                window.scrollTo(
                    0,
                    y
                );

            }, 50);

        }

    }

});

const previousPage =
    sessionStorage.getItem(
        "masterPage"
    );

const currentPage =
    document.body.dataset.page || "";

if(
    previousPage &&
    previousPage === currentPage
){

    const heading =
        document.getElementById(
            "products-heading"
        );

    if(heading){

        setTimeout(() => {

            const y =
                heading.getBoundingClientRect().top +
                window.pageYOffset -
                120;

            window.scrollTo(
                0,
                y
            );

        }, 50);

    }

}


        }

        document.addEventListener("click", e => {

    const qtyInput =
        document.querySelector(".product-qty input");

    if(!qtyInput) return;

    if(e.target.textContent === "+"){

        qtyInput.value =
            Number(qtyInput.value) + 1;

    }

    if(e.target.textContent === "−"){

        if(Number(qtyInput.value) > 1){

            qtyInput.value =
                Number(qtyInput.value) - 1;

        }

    }

});

/* =========================
   SMART PRODUCT CARDS
========================= */

function updateProductCards(){

    document.querySelectorAll(".products-card").forEach(card => {

        const title = card.querySelector("h3");

        if(!title) return;

        card.classList.remove("title-two-lines");

        // Височина на един ред
        const lineHeight =
            parseFloat(getComputedStyle(title).lineHeight);

        // Ако заглавието заема повече от ~1.5 реда,
        // значи вече е на два реда
        if(title.getBoundingClientRect().height > lineHeight * 1.5){

            card.classList.add("title-two-lines");

        }

    });

}

window.addEventListener("load", updateProductCards);

let productCardsResizeTimer;

window.addEventListener("resize", () => {

    clearTimeout(productCardsResizeTimer);

    productCardsResizeTimer =
        setTimeout(updateProductCards, 180);

});

/* Product layout is controlled by CSS breakpoints.
   Avoid class changes during resize, because they cause layout feedback. */



 document.querySelectorAll(".news-toggle").forEach(button => {

    button.addEventListener("click", () => {

        const card = button.closest(".news-card");

        card.classList.toggle("expanded");

        if(card.classList.contains("expanded")){

            button.innerHTML="▲ Покажи по-малко";

        }else{

            button.innerHTML="Покажи повече ▼";

        }

    });

});  
        




    

    
