// =====================================================
// BLOOM FOR YOU v1.0
// SCRIPT PART 1
// =====================================================

// ================= ELEMENT =================

const loader = document.getElementById("loader");
const progress = document.getElementById("progress");
const percent = document.getElementById("percent");
const loadingText = document.getElementById("loadingText");

const heroScene = document.getElementById("heroScene");

const overlay = document.getElementById("overlay");

const envelope = document.getElementById("envelope");

const flap = document.getElementById("envTop");

const letterScene = document.getElementById("letterScene");

const openLetter = document.getElementById("openLetter");

const nextGallery = document.getElementById("nextGallery");

const galleryScene = document.getElementById("galleryScene");

gsap.registerPlugin(ScrollTrigger);

// ================= HERO DEFAULT =================

gsap.set(".hero-subtitle", {
    opacity: 0,
    y: 30
});

gsap.set(".hero-title", {
    opacity: 0,
    y: 60
});

gsap.set(".hero-description", {
    opacity: 0,
    y: 30
});

gsap.set(".hero-button", {
    opacity: 0,
    scale: .8
});

// ================= HERO ANIMATION =================

function showHero() {

    const tl = gsap.timeline();

    tl.to(".hero-subtitle", {
        opacity: 1,
        y: 0,
        duration: .6
    })

    .to(".hero-title", {
        opacity: 1,
        y: 0,
        duration: .8
    }, "-=.2")

    .to(".hero-description", {
        opacity: 1,
        y: 0,
        duration: .6
    }, "-=.2")

    .to(".hero-button", {
        opacity: 1,
        scale: 1,
        duration: .5
    });

}

// ================= LOADER =================

window.onload = function(){

    let value = 0;

    const timer = setInterval(function(){

        value++;

        progress.style.width = value + "%";

        percent.innerHTML = value + "%";

        if(value >= 100){

            clearInterval(timer);

            loadingText.innerHTML = "✨ Welcome Sayang ❤️ ✨";

            setTimeout(function(){

                loader.style.opacity = "0";

                setTimeout(function(){

                    loader.style.display = "none";

                    showHero();

                },1000);

            },700);

        }

    },25);

};


// =====================================================
// SCRIPT PART 2
// =====================================================

// ================= OPEN ENVELOPE =================

if(openLetter){

openLetter.addEventListener("click",()=>{

    overlay.classList.add("show");

    gsap.fromTo(

        "#envelope",

        {

            y:300,

            scale:.8,

            opacity:0

        },

        {

            y:0,

            scale:1,

            opacity:1,

            duration:.8,

            ease:"back.out(1.7)"

        }

    );

});

}

// ================= CLICK ENVELOPE =================

let opened=false;

if(envelope){

envelope.addEventListener("click",()=>{

    if(opened) return;

    opened=true;

    gsap.to(flap,{

        rotationX:-180,

        duration:.7,

        ease:"power2.inOut"

    });

    gsap.to(".letter-mini",{

    y:-170,

    zIndex:20,

    duration:.8,

    delay:.15,

    ease:"power2.out"

});

    setTimeout(()=>{

        overlay.classList.remove("show");

        heroScene.classList.remove("active");

        letterScene.classList.add("active");

        gsap.from(".letter-page",{

            opacity:0,

            y:60,

            duration:.8

        });

    },1500);

});

}

// ================= CONTINUE =================

// ================= CONTINUE =================

if(nextGallery){

nextGallery.addEventListener("click",()=>{

    letterScene.classList.remove("active");

    galleryScene.classList.add("active");

    gsap.from(".gallery-container",{

        opacity:0,

        y:50,

        duration:.8,

        ease:"power2.out"

    });

});

}

// ======================================
// GALLERY ANIMATION
// ======================================

// ================= MEMORY ANIMATION =================

const cards = document.querySelectorAll(".memory-card");

const observer = new IntersectionObserver((entries)=>{

    entries.forEach((entry)=>{

        if(entry.isIntersecting){

            gsap.fromTo(
                entry.target,
                {
                    opacity:0,
                    y:80,
                    scale:.95
                },
                {
                    opacity:1,
                    y:0,
                    scale:1,
                    duration:.8,
                    ease:"power3.out"
                }
            );

            observer.unobserve(entry.target);

        }

    });

},{
    threshold:.25
});

cards.forEach(card=>observer.observe(card));

// ================= FINAL PAGE =================

const toFinal=document.getElementById("toFinal");
const finalScene=document.getElementById("finalScene");

if(toFinal && finalScene){

toFinal.addEventListener("click",()=>{

    galleryScene.classList.remove("active");

    finalScene.classList.add("active");

    const tl=gsap.timeline();

    tl.from(".final-card",{

        opacity:0,

        scale:.9,

        duration:.6

    })

    .from(".final-card h1",{

        opacity:0,

        y:40,

        duration:.6

    })

    .from(".final-card h2",{

        opacity:0,

        y:25,

        stagger:.2

    })

    .from(".final-card p",{

        opacity:0,

        y:25

    })

    .from(".final-card h3",{

        opacity:0,

        scale:.9

    })

    .from("#replayBtn",{

        opacity:0,

        y:20

    });

});

}

// ================= MUSIC =================

const music = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicBtn");

if(music && musicBtn && openLetter){

    let playing = false;

    // mulai musik saat user klik tombol pertama
    openLetter.addEventListener("click",()=>{

        if(!playing){

            music.volume = 0.4;

            music.play()
            .then(()=>{

                playing = true;

                musicBtn.innerHTML = "🎵";

            })
            .catch((err)=>{

                console.log("Music blocked:",err);

            });

        }

    });

    // tombol play / pause

    musicBtn.addEventListener("click",()=>{

        if(music.paused){

            music.play();

            musicBtn.innerHTML="🎵";

        }else{

            music.pause();

            musicBtn.innerHTML="🔇";

        }

    });

}

// ================= PETALS =================

const petals=document.getElementById("petals");

if(petals){

function createPetal(){

    const petal=document.createElement("div");

    petal.className="petal";

    petal.innerHTML="🌸";

    petal.style.left=Math.random()*100+"vw";

    petal.style.animationDuration=(6+Math.random()*5)+"s";

    petal.style.opacity=Math.random()*0.7+0.3;

    petal.style.fontSize=(18+Math.random()*14)+"px";

    petals.appendChild(petal);

    setTimeout(()=>{

        petal.remove();

    },11000);

}

setInterval(createPetal,600);

}

// ================= DEBUG =================

console.log("Bloom For You v2 Loaded 🌸");

// ================= REPLAY =================

const replayBtn = document.getElementById("replayBtn");

console.log("Replay Button :", replayBtn);

if(replayBtn){

    replayBtn.addEventListener("click",function(){

        console.log("Replay diklik!");

        location.reload();

    });

}