// --- МЕНЮ ---
function toggleMenu() {
    const sidebar = document.getElementById("mySidebar");
    const topBanner = document.querySelector(".top-banner"); 
    const arrows = document.querySelectorAll(".arrow-btn");
    
    sidebar.classList.toggle("active");
    topBanner.classList.toggle("shifted");
    
    arrows.forEach(arrow => {
        arrow.classList.toggle("hidden-arrow");
    });
}

// --- ЗАГРУЗКА И АНИМАЦИИ ---
window.addEventListener('load', () => {
    const car = document.getElementById("mainCar");
    if (car) {
        car.style.transition = "none";
        car.classList.add("car-start-top-right");
        
        setTimeout(() => {
            car.style.transition = "transform 0.8s ease-in-out, opacity 0.8s ease-in-out";
            car.classList.remove("car-start-top-right");
            car.classList.add("car-center");
        }, 100);
    }

    const cutawayCar = document.getElementById("partImage");
    if (cutawayCar) {
        setTimeout(() => { cutawayCar.style.animation = "none"; }, 2000);
    }

    if (document.getElementById("display-fact-top")) {
        const textBlock = document.querySelector('.pilot-text[data-pilot="0"]');
        if (textBlock) {
            document.getElementById("display-title-top").innerHTML = textBlock.querySelector(".top-box-text h3").innerHTML;
            document.getElementById("display-fact-top").innerHTML = textBlock.querySelector(".top-box-text p").innerHTML;
            
            document.getElementById("display-title-right").innerHTML = textBlock.querySelector(".right-box-text h3").innerHTML;
            document.getElementById("display-fact-right").innerHTML = textBlock.querySelector(".right-box-text p").innerHTML;
            
            document.getElementById("display-title-bottom").innerHTML = textBlock.querySelector(".bottom-box-text h3").innerHTML;
            document.getElementById("display-fact-bottom").innerHTML = textBlock.querySelector(".bottom-box-text p").innerHTML;
            
            document.getElementById("display-title-left").innerHTML = textBlock.querySelector(".left-box-text h3").innerHTML;
            document.getElementById("display-fact-left").innerHTML = textBlock.querySelector(".left-box-text p").innerHTML;
            
            document.querySelector(".top-box").style.opacity = "1";
            document.querySelector(".right-box").style.opacity = "1";
            document.querySelector(".bottom-box").style.opacity = "1";
            document.querySelector(".left-box").style.opacity = "1";
        }
    }
});

// --- КАРУСЕЛЬ (ГЛАВНАЯ) ---
let currentSlide = 1;

function nextSlide() {
    const car = document.getElementById("mainCar");
    const slide1 = document.getElementById("slide1");
    const slide2 = document.getElementById("slide2");
    const slide3 = document.getElementById("slide3");
    
    if (!car || !slide1 || !slide2 || !slide3) return;

    if (currentSlide === 1) {
        slide1.classList.add("hidden-slide"); slide2.classList.remove("hidden-slide"); currentSlide = 2;
    } else if (currentSlide === 2) {
        slide2.classList.add("hidden-slide"); slide3.classList.remove("hidden-slide"); currentSlide = 3;
    } else {
        slide3.classList.add("hidden-slide"); slide1.classList.remove("hidden-slide"); currentSlide = 1;
    }

    car.classList.remove("car-center"); car.classList.add("car-exit-bottom-left");

    setTimeout(() => {
        if (currentSlide === 2) car.src = "/static/img/ferrari.png"; 
        else if (currentSlide === 3) car.src = "/static/img/honda.png"; 
        else car.src = "/static/img/redbull.png"; 

        car.style.transition = "none"; 
        car.classList.remove("car-exit-bottom-left"); car.classList.add("car-start-top-left");

        setTimeout(() => {
            car.style.transition = "transform 0.8s ease-in-out, opacity 0.8s ease-in-out";
            car.classList.remove("car-start-top-left"); car.classList.add("car-center");
        }, 50);
    }, 800); 
}

function prevSlide() {
    const car = document.getElementById("mainCar");
    const slide1 = document.getElementById("slide1");
    const slide2 = document.getElementById("slide2");
    const slide3 = document.getElementById("slide3");
    
    if (!car || !slide1 || !slide2 || !slide3) return;

    if (currentSlide === 1) {
        slide1.classList.add("hidden-slide"); slide3.classList.remove("hidden-slide"); currentSlide = 3;
    } else if (currentSlide === 3) {
        slide3.classList.add("hidden-slide"); slide2.classList.remove("hidden-slide"); currentSlide = 2;
    } else {
        slide2.classList.add("hidden-slide"); slide1.classList.remove("hidden-slide"); currentSlide = 1;
    }

    car.classList.remove("car-center"); car.classList.add("car-exit-bottom-left");

    setTimeout(() => {
        if (currentSlide === 2) car.src = "/static/img/ferrari.png"; 
        else if (currentSlide === 3) car.src = "/static/img/honda.png"; 
        else car.src = "/static/img/redbull.png"; 

        car.style.transition = "none"; 
        car.classList.remove("car-exit-bottom-left"); car.classList.add("car-start-top-left");

        setTimeout(() => {
            car.style.transition = "transform 0.8s ease-in-out, opacity 0.8s ease-in-out";
            car.classList.remove("car-start-top-left"); car.classList.add("car-center");
        }, 50);
    }, 800); 
}

// --- ЗАПЧАСТИ ---
function showPart(part, button) {
    const image = document.getElementById("partImage"); 
    const introBox = document.querySelector(".intro-box-bottom"); 
    const resetBtn = document.getElementById("resetBtn");
    if (!image) return;

    if (introBox) introBox.classList.add("hide-intro");
    if (resetBtn) resetBtn.classList.add("show");

    document.querySelectorAll(".part-btn").forEach(btn => btn.classList.remove("active"));
    if (button) button.classList.add("active");

    document.querySelectorAll(".part-text-content").forEach(el => el.classList.remove("active"));
    const currentText = document.getElementById("text-" + part);
    if (currentText) currentText.classList.add("active");

    image.classList.add("fade-out");

    setTimeout(() => {
        if (part === 'engine') image.src = "/static/img/engine.png"; 
        else if (part === 'aero') image.src = "/static/img/aero.png"; 
        else if (part === 'tires') image.src = "/static/img/tires.png"; 
        else if (part === 'gearbox') image.src = "/static/img/gearbox.png"; 
        else if (part === 'suspension') image.src = "/static/img/suspensions.png"; 
        else if (part === 'brakes') image.src = "/static/img/brakes.png"; 
        image.classList.remove("fade-out");
    }, 450); 
}

function resetView() {
    const image = document.getElementById("partImage"); 
    const introBox = document.querySelector(".intro-box-bottom"); 
    const resetBtn = document.getElementById("resetBtn");
    if (!image) return;

    image.classList.add("fade-out");

    setTimeout(() => {
        image.src = "/static/img/cutaway.png";
        document.querySelectorAll(".part-text-content").forEach(el => el.classList.remove("active"));
        const engineText = document.getElementById("text-engine");
        if (engineText) engineText.classList.add("active");
        if (resetBtn) resetBtn.classList.remove("show");
        if (introBox) introBox.classList.remove("hide-intro");
        document.querySelectorAll(".part-btn").forEach(btn => btn.classList.remove("active"));
        const firstBtn = document.querySelector(".part-btn");
        if (firstBtn) firstBtn.classList.add("active");
        image.classList.remove("fade-out");
    }, 450);
}

// --- ЛОГИКА ПИЛОТОВ ---
const pilots = [
    { name: "MAX VERSTAPPEN", team: "Red Bull Racing", img: "/static/img/maks.png", offset: "0" },
    { name: "CHARLES LECLERC", team: "Ferrari", img: "/static/img/leclerc.png", offset: "0" },
    { name: "LANDO NORRIS", team: "McLaren", img: "/static/img/norris.png", offset: "100px" },
    { name: "LEWIS HAMILTON", team: "Mercedes / Ferrari", img: "/static/img/hamilton.png", offset: "0" }
];

let currentPilotIndex = 0;

function updatePilots() {
    const nameEl = document.getElementById("pilotName");
    const teamEl = document.getElementById("pilotTeam");
    const photoEl = document.getElementById("pilotPhoto");
    const photoContainer = document.getElementById("photoContainer");
    
    const prevNameEl = document.getElementById("prevName");
    const currentNameEl = document.getElementById("currentName");
    const nextNameEl = document.getElementById("nextName");

    if (!nameEl || !photoEl) return;

    const currentIdx = currentPilotIndex;
    const prevIdx = (currentPilotIndex - 1 + pilots.length) % pilots.length;
    const nextIdx = (currentPilotIndex + 1) % pilots.length;

    nameEl.innerText = pilots[currentIdx].name;
    teamEl.innerText = pilots[currentIdx].team;
    
    if (prevNameEl) prevNameEl.innerText = pilots[prevIdx].name;
    if (currentNameEl) currentNameEl.innerText = pilots[currentIdx].name;
    if (nextNameEl) nextNameEl.innerText = pilots[nextIdx].name;

    photoContainer.style.opacity = "0";
    photoContainer.style.transform = "translateX(100px)"; 

    const boxTop = document.querySelector(".top-box");
    const boxRight = document.querySelector(".right-box");
    const boxBottom = document.querySelector(".bottom-box");
    const boxLeft = document.querySelector(".left-box");

    boxTop.classList.add("slide-cw-1");
    boxRight.classList.add("slide-cw-2");
    boxBottom.classList.add("slide-cw-3");
    boxLeft.classList.add("slide-cw-4");

    setTimeout(() => {
        photoEl.src = pilots[currentIdx].img;
        let targetOffset = pilots[currentIdx].offset; 
        photoContainer.style.transform = `translateX(${targetOffset})`; 

        const textBlock = document.querySelector(`.pilot-text[data-pilot="${currentPilotIndex}"]`);
        if (textBlock) {
            document.getElementById("display-title-top").innerHTML = textBlock.querySelector(".top-box-text h3").innerHTML;
            document.getElementById("display-fact-top").innerHTML = textBlock.querySelector(".top-box-text p").innerHTML;
            
            document.getElementById("display-title-right").innerHTML = textBlock.querySelector(".right-box-text h3").innerHTML;
            document.getElementById("display-fact-right").innerHTML = textBlock.querySelector(".right-box-text p").innerHTML;
            
            document.getElementById("display-title-bottom").innerHTML = textBlock.querySelector(".bottom-box-text h3").innerHTML;
            document.getElementById("display-fact-bottom").innerHTML = textBlock.querySelector(".bottom-box-text p").innerHTML;
            
            document.getElementById("display-title-left").innerHTML = textBlock.querySelector(".left-box-text h3").innerHTML;
            document.getElementById("display-fact-left").innerHTML = textBlock.querySelector(".left-box-text p").innerHTML;
        }

        setTimeout(() => {
            photoContainer.style.opacity = "1";
        }, 50);

    }, 500); 

    setTimeout(() => {
        boxTop.classList.remove("slide-cw-1");
        boxRight.classList.remove("slide-cw-2");
        boxBottom.classList.remove("slide-cw-3");
        boxLeft.classList.remove("slide-cw-4");
        
        boxTop.style.animation = "none";
        boxRight.style.animation = "none";
        boxBottom.style.animation = "none";
        boxLeft.style.animation = "none";
        
        boxTop.style.opacity = "1";
        boxRight.style.opacity = "1";
        boxBottom.style.opacity = "1";
        boxLeft.style.opacity = "1";
    }, 1000); 
}

function nextPilot() {
    currentPilotIndex = (currentPilotIndex + 1) % pilots.length;
    updatePilots();
}

function prevPilot() {
    currentPilotIndex = (currentPilotIndex - 1 + pilots.length) % pilots.length;
    updatePilots();
}

// --- ЛОГИКА ТРАСС ---
const tracksData = {
    monaco: { title: "MONACO", img: "/static/img/track_monaco.png" },
    monza: { title: "MONZA", img: "/static/img/track_monza.png" },
    spa: { title: "SPA-FRANCORCHAMPS", img: "/static/img/track_spa.png" },
    silverstone: { title: "SILVERSTONE", img: "/static/img/track_silverstone.png" },
    suzuka: { title: "SUZUKA", img: "/static/img/track_suzuka.png" }
};

let currentTrackKey = "monaco";

function showTrack(trackKey, element) {
    const content = document.querySelector(".tracks-content");
    if (content && content.classList.contains("treck-open")) return;

    currentTrackKey = trackKey;
    const img = document.getElementById("trackImage");
    const title = document.getElementById("trackTitle");
    if (!img || !title) return;

    img.style.opacity = "0";
    title.style.color = "rgba(255, 255, 255, 0.1)";

    setTimeout(() => {
        img.src = tracksData[trackKey].img;
        title.innerText = tracksData[trackKey].title;
        
        img.style.opacity = "0.8";
        title.style.color = "rgba(255, 255, 255, 0.2)";
    }, 200);
}

function clickTrack(trackKey, element) {
    currentTrackKey = trackKey;

    const img = document.getElementById("trackImage");
    const title = document.getElementById("trackTitle");
    const plaques = document.getElementById("trackPlaques");
    const content = document.querySelector(".tracks-content");
    const backBtn = document.getElementById("treckBackBtn");
    if (!img || !plaques || !content) return;

    img.src = tracksData[trackKey].img;
    title.innerText = tracksData[trackKey].title;
    content.classList.add("treck-open");

    const textBlock = document.querySelector(`.track-text[data-track="${currentTrackKey}"]`);
    if (textBlock) {
        document.getElementById("treck-title-1").innerHTML = textBlock.querySelector(".t1 h3").innerHTML;
        document.getElementById("treck-fact-1").innerHTML = textBlock.querySelector(".t1 p").innerHTML;
        
        document.getElementById("treck-title-2").innerHTML = textBlock.querySelector(".t2 h3").innerHTML;
        document.getElementById("treck-fact-2").innerHTML = textBlock.querySelector(".t2 p").innerHTML;
        
        document.getElementById("treck-title-3").innerHTML = textBlock.querySelector(".t3 h3").innerHTML;
        document.getElementById("treck-fact-3").innerHTML = textBlock.querySelector(".t3 p").innerHTML;
    }

    setTimeout(() => {
        plaques.classList.add("active");
        if (backBtn) backBtn.classList.add("show");
    }, 300);
}

function closeTrackInfo() {
    const plaques = document.getElementById("trackPlaques");
    const content = document.querySelector(".tracks-content");
    const backBtn = document.getElementById("treckBackBtn");
    const title = document.getElementById("trackTitle");
    const img = document.getElementById("trackImage");
    if (!plaques || !content) return;

    plaques.classList.remove("active");
    content.classList.remove("treck-open");

    if (img) img.style.opacity = "0.8";
    if (title) title.style.color = "rgba(255, 255, 255, 0.2)";
    if (backBtn) backBtn.classList.remove("show");
}