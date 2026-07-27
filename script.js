/* ==========================================================
   JOYEUX ANNIVERSAIRE MYRA ❤️
   SCRIPT.JS
   Créé avec ❤️ par Zodiac
========================================================== */


/* ==========================================================
   ATTENTE DU CHARGEMENT
========================================================== */

window.addEventListener("load", () => {

    const loader = document.getElementById("loader");

    if (!loader) return;

    setTimeout(() => {

        loader.style.opacity = "0";

        setTimeout(() => {

            loader.style.display = "none";

        }, 800);

    }, 1500);

});


/* ==========================================================
   VARIABLES PRINCIPALES
========================================================== */


const startButton =
document.getElementById("startAdventure");


const openLetter =
document.getElementById("openLetter");


const continueGift =
document.getElementById("continueToGift");


const giftBox =
document.getElementById("giftBox");


const continueLove =
document.getElementById("continueLove");


const continueFinal =
document.getElementById("continueFinal");


const continueCredits =
document.getElementById("continueCredits");


const replayButton =
document.getElementById("replayButton");


const sections=[

"welcome",

"letterSection",

"giftSection",

"loveSection",

"resultSection",

"finalSection",

"quoteSection",

"memoriesSection",

"namesSection",

"finalLetterSection",

"endingSection"

];



/* ==========================================================
   FONCTION CHANGER DE SECTION
========================================================== */


function showSection(id){


    sections.forEach(section=>{


        const element=document.getElementById(section);


        if(element){

            element.classList.add("hidden");

        }


    });



    const target=document.getElementById(id);


    if(target){

        target.classList.remove("hidden");


        gsap.from(target,{

            opacity:0,

            y:80,

            scale:.95,

            duration:1.2,

            ease:"power3.out"

        });

    }


}


/* ==========================================================
   DÉMARRAGE
========================================================== */


if(startButton){


startButton.addEventListener("click",()=>{


    showSection("letterSection");


    createHearts();

    createFlowers();


});


                        }/* ==========================================================
   OUVERTURE DE LA LETTRE 💌
========================================================== */


const envelope =
document.getElementById("envelope");


const letter =
document.getElementById("letter");


const letterText =
document.getElementById("letterText");


let letterOpened=false;



if(openLetter){


openLetter.addEventListener("click",()=>{


    if(letterOpened) return;


    letterOpened=true;



    // Animation enveloppe

    if(envelope){

        gsap.to(envelope,{

            rotationY:360,

            scale:1.2,

            duration:1.2,

            ease:"back.out"

        });


    }



    setTimeout(()=>{


        if(letter){


            letter.classList.remove("hidden");


            gsap.from(letter,{

                opacity:0,

                scale:.7,

                y:80,

                duration:1.5,

                ease:"elastic.out(1,0.5)"

            });


        }



        openLetter.classList.add("hidden");



        if(continueGift){

            continueGift.classList.remove("hidden");


            gsap.from(continueGift,{

                opacity:0,

                y:30,

                duration:1

            });

        }



        startTypingLetter();



    },1200);



});


}



/* ==========================================================
   EFFET ÉCRITURE DE LA LETTRE ✍️
========================================================== */


function startTypingLetter(){


    const paragraphs =
    document.querySelectorAll("#letterText p");


    paragraphs.forEach((p,index)=>{


        p.style.opacity="0";


        gsap.to(p,{

            opacity:1,

            y:0,

            duration:1,

            delay:index*0.8,

            ease:"power2.out"

        });


    });


}



/* ==========================================================
   PASSAGE AU CADEAU 🎁
========================================================== */


if(continueGift){


continueGift.addEventListener("click",()=>{


    showSection("giftSection");



    if(giftBox){


        gsap.from(giftBox,{

            scale:0,

            rotation:720,

            duration:1.8,

            ease:"elastic.out(1,0.4)"

        });


    }


});


}



/* ==========================================================
   OUVERTURE DU CADEAU 🎁✨
========================================================== */


let giftOpened=false;



if(giftBox){


giftBox.addEventListener("click",()=>{


    if(giftOpened)return;


    giftOpened=true;



    gsap.to(giftBox,{

        scale:1.5,

        rotation:360,

        duration:1,

        ease:"back.out"

    });



    setTimeout(()=>{


        const content=
        document.getElementById("giftContent");


        if(content){


            content.classList.remove("hidden");


            gsap.from(content,{

                opacity:0,

                y:50,

                duration:1.2

            });


        }



        if(continueLove){

            continueLove.classList.remove("hidden");

        }



        createExplosionParticles();



    },1000);



});


}/* ==========================================================
   JAUGE D'AMOUR ❤️ 0% → 2000%
========================================================== */


const loveSlider =
document.getElementById("loveSlider");


const loveValue =
document.getElementById("loveValue");


const loveEmoji =
document.getElementById("loveEmoji");


const loveProgress =
document.getElementById("loveProgress");


const loveDescription =
document.getElementById("loveDescription");



const loveMessages=[

    {
        min:0,
        emoji:"😠",
        text:"Oups... le niveau d'amour semble très bas 😭"
    },

    {
        min:200,
        emoji:"😐",
        text:"Un petit peu d'amour commence à apparaître ❤️"
    },

    {
        min:500,
        emoji:"😊",
        text:"Ça devient déjà beaucoup plus joyeux ✨"
    },

    {
        min:800,
        emoji:"🥰",
        text:"Beaucoup de tendresse 💕"
    },

    {
        min:1200,
        emoji:"😍",
        text:"Un énorme niveau d'amour ❤️"
    },

    {
        min:1600,
        emoji:"🥹",
        text:"Un amour vraiment précieux 🌸"
    },

    {
        min:2000,
        emoji:"💖",
        text:"Amour maximum atteint ! Infini ❤️"
    }

];



function updateLove(){


    if(!loveSlider) return;



    let value =
    Number(loveSlider.value);



    if(loveValue){

        loveValue.textContent =
        value + "%";

    }



    if(loveProgress){

        let percent =
        (value / 2000) * 100;


        loveProgress.style.width =
        percent + "%";

    }



    let current =
    loveMessages[0];



    loveMessages.forEach(level=>{


        if(value >= level.min){

            current=level;

        }


    });



    if(loveEmoji){

        loveEmoji.textContent =
        current.emoji;


        gsap.fromTo(
            loveEmoji,

            {
                scale:.8
            },

            {
                scale:1.25,

                duration:.3,

                yoyo:true,

                repeat:1

            }

        );

    }



    if(loveDescription){

        loveDescription.textContent =
        current.text;

    }


}



if(loveSlider){


    loveSlider.addEventListener(

        "input",

        updateLove

    );


    updateLove();


}



/* ==========================================================
   BOUTON VALIDATION AMOUR ❤️
========================================================== */


const showResult =
document.getElementById("showResult");



if(showResult){


showResult.addEventListener("click",()=>{


    showSection("resultSection");


    createHearts();

    createFlowers();


    gsap.from("#resultSection h1",{

        scale:0,

        rotation:360,

        duration:1.5,

        ease:"elastic.out(1,.4)"

    });


});


}



/* ==========================================================
   PASSAGE AU GRAND FINAL ✨
========================================================== */


if(continueFinal){


continueFinal.addEventListener("click",()=>{


    showSection("finalSection");


    startFireworks();


    createHearts();

    createFlowers();


});


}/* ==========================================================
   CŒURS FLOTTANTS ❤️
========================================================== */


const heartContainer =
document.getElementById("heartContainer");


const floatingHearts =
document.getElementById("floatingHearts");



function createHeart(){


    const container =
    heartContainer || floatingHearts;


    if(!container) return;



    const heart =
    document.createElement("div");



    heart.className="heart";



    heart.innerHTML="❤️";



    heart.style.left =
    Math.random()*100 + "%";



    heart.style.fontSize =
    (15 + Math.random()*35) + "px";



    heart.style.animationDuration =
    (5 + Math.random()*6) + "s";



    container.appendChild(heart);



    setTimeout(()=>{

        heart.remove();

    },10000);


}



function createHearts(){


    for(let i=0;i<25;i++){


        setTimeout(()=>{


            createHeart();


        },i*120);


    }


}



setInterval(()=>{


    createHeart();


},700);





/* ==========================================================
   DAHLIAS 🌸
========================================================== */


const flowerContainer =
document.getElementById("flowerContainer");


const floatingFlowers =
document.getElementById("floatingFlowers");



function createDahlia(){


    const container =
    flowerContainer || floatingFlowers;


    if(!container)return;



    const flower =
    document.createElement("div");



    flower.className="flower";



    flower.innerHTML="🌸";



    flower.style.left =
    Math.random()*100+"%";



    flower.style.fontSize =
    (20+Math.random()*40)+"px";



    flower.style.animationDuration =
    (7+Math.random()*7)+"s";



    container.appendChild(flower);



    setTimeout(()=>{


        flower.remove();


    },14000);



}



function createFlowers(){


    for(let i=0;i<20;i++){


        setTimeout(()=>{


            createDahlia();


        },i*200);


    }


}



setInterval(()=>{


    createDahlia();


},1200);





/* ==========================================================
   PARTICULES MAGIQUES ✨
========================================================== */


const particleContainer =
document.getElementById("particleContainer");



function createParticle(){


    if(!particleContainer)return;



    const particle =
    document.createElement("div");



    particle.className="spark";



    particle.style.left =
    Math.random()*100+"%";



    particle.style.bottom =
    "0px";



    particle.style.animationDuration =
    (3+Math.random()*4)+"s";



    particleContainer.appendChild(particle);



    setTimeout(()=>{


        particle.remove();


    },7000);



}



setInterval(()=>{


    createParticle();


},300);





/* ==========================================================
   EXPLOSION DE PARTICULES 🎁✨
========================================================== */


function createExplosionParticles(){


    for(let i=0;i<60;i++){


        const particle =
        document.createElement("div");



        particle.className="spark";



        particle.style.left="50%";

        particle.style.top="50%";



        particleContainer.appendChild(particle);



        gsap.to(particle,{

            x:gsap.utils.random(-400,400),

            y:gsap.utils.random(-400,400),

            opacity:0,

            scale:gsap.utils.random(.5,2),

            duration:2,

            ease:"power2.out",

            onComplete:()=>{

                particle.remove();

            }

        });


    }


}/* ==========================================================
   FEUX D'ARTIFICE 🎆
========================================================== */


const canvas =
document.getElementById("fireworks");


const ctx =
canvas ? canvas.getContext("2d") : null;



let fireworks=[];

let particles=[];



function resizeCanvas(){


    if(!canvas)return;


    canvas.width =
    window.innerWidth;


    canvas.height =
    window.innerHeight;


}



window.addEventListener(
    "resize",
    resizeCanvas
);


resizeCanvas();





/* ==========================================================
   CRÉER UN FEU D'ARTIFICE
========================================================== */


function createFirework(){


    if(!canvas)return;



    const x =
    Math.random()*canvas.width;


    const y =
    Math.random()*canvas.height*.5;



    const colors=[

        "#ff1493",

        "#ff69b4",

        "#ffd700",

        "#a855f7",

        "#ffffff"

    ];



    for(let i=0;i<70;i++){


        particles.push({


            x:x,

            y:y,


            speedX:
            Math.cos(
                Math.random()*Math.PI*2
            )
            *
            (Math.random()*6+2),



            speedY:
            Math.sin(
                Math.random()*Math.PI*2
            )
            *
            (Math.random()*6+2),



            size:
            Math.random()*4+2,



            color:
            colors[
                Math.floor(
                    Math.random()*colors.length
                )
            ],



            alpha:1


        });


    }


}





/* ==========================================================
   ANIMATION FEUX D'ARTIFICE
========================================================== */


function animateFireworks(){


    if(!ctx)return;



    ctx.clearRect(

        0,

        0,

        canvas.width,

        canvas.height

    );



    particles.forEach((p,index)=>{


        p.x += p.speedX;

        p.y += p.speedY;


        p.speedY += 0.05;


        p.alpha -= 0.012;



        ctx.globalAlpha =
        p.alpha;



        ctx.beginPath();



        ctx.arc(

            p.x,

            p.y,

            p.size,

            0,

            Math.PI*2

        );



        ctx.fillStyle =
        p.color;



        ctx.fill();



        if(p.alpha<=0){

            particles.splice(index,1);

        }


    });



    requestAnimationFrame(
        animateFireworks
    );


}



animateFireworks();





/* ==========================================================
   LANCER DES FEUX AUTOMATIQUES
========================================================== */


function startFireworks(){


    for(let i=0;i<8;i++){


        setTimeout(()=>{


            createFirework();


        },i*500);


    }


}



setInterval(()=>{


    if(!document
        .getElementById("finalSection")
        ?.classList
        .contains("hidden")
    ){

        createFirework();

    }


},2000);





/* ==========================================================
   BOUTON FEUX D'ARTIFICE 🎆
========================================================== */


const fireworksButton =
document.getElementById("fireworksButton");



if(fireworksButton){


    fireworksButton.addEventListener(
        "click",
        ()=>{


            startFireworks();


            createExplosionParticles();


        }
    );


}/* ==========================================================
   MUSIQUE DE FOND 🎵
========================================================== */


const music =
document.getElementById("music");


const musicToggle =
document.getElementById("musicToggle");


const volumeSlider =
document.getElementById("volumeSlider");



let musicPlaying=false;



if(music){


    music.volume=0.4;


}





/* ==========================
   BOUTON PLAY / PAUSE
========================== */


if(musicToggle){


musicToggle.addEventListener("click",()=>{


    if(!musicPlaying){


        music.play();


        musicPlaying=true;


        musicToggle.textContent=
        "⏸️ Pause musique";


    }

    else{


        music.pause();


        musicPlaying=false;


        musicToggle.textContent=
        "🎵 Musique";


    }


});


}





/* ==========================
   VOLUME
========================== */


if(volumeSlider && music){


volumeSlider.addEventListener(
    "input",
    ()=>{


        music.volume =
        volumeSlider.value / 100;


    }
);


}





/* ==========================================================
   CURSEUR LUMINEUX 💖
========================================================== */


const loveCursor =
document.getElementById("loveCursor");



document.addEventListener(
"mousemove",
(event)=>{


    if(loveCursor){


        gsap.to(
            loveCursor,
            {

                x:event.clientX,

                y:event.clientY,

                duration:.25,

                ease:"power2.out"

            }
        );


    }


});





/* ==========================================================
   ÉTOILES FILANTES 🌠
========================================================== */


function createShootingStar(){


    const star =
    document.createElement("div");



    star.className=
    "shootingStar";



    star.style.top =
    Math.random()*40+"%";



    star.style.left =
    Math.random()*80+"%";



    document.body.appendChild(star);



    setTimeout(()=>{


        star.remove();


    },2000);



}



setInterval(()=>{


    createShootingStar();


},5000);





/* ==========================================================
   BULLES MAGIQUES ✨
========================================================== */


function createBubble(){


    const bubble =
    document.createElement("div");



    bubble.className=
    "bubble";



    bubble.style.left =
    Math.random()*100+"%";



    const size =
    Math.random()*50+20;



    bubble.style.width =
    size+"px";


    bubble.style.height =
    size+"px";



    bubble.style.animationDuration =
    (6+Math.random()*6)+"s";



    document.body.appendChild(bubble);



    setTimeout(()=>{


        bubble.remove();


    },12000);


}



setInterval(()=>{


    createBubble();


},1500);





/* ==========================================================
   PETITS EFFETS DE LUMIÈRE ✨
========================================================== */


function createSparkle(){


    const container =
    document.getElementById("sparkles");



    if(!container)return;



    const sparkle =
    document.createElement("div");



    sparkle.className=
    "sparkle";



    sparkle.style.left =
    Math.random()*100+"%";



    sparkle.style.top =
    Math.random()*100+"%";



    container.appendChild(sparkle);



    setTimeout(()=>{


        sparkle.remove();


    },3000);



}



setInterval(()=>{


    createSparkle();


},500);/* ==========================================================
   ANIMATIONS GSAP CINÉMATIQUES ✨
========================================================== */


/* ==========================
   INTRODUCTION
========================== */


function animateWelcome(){


    const title =
    document.getElementById("mainTitle");


    const button =
    document.getElementById("startAdventure");


    const intro =
    document.querySelector(".intro");



    if(title){


        gsap.from(title,{

            opacity:0,

            y:-100,

            scale:.8,

            duration:2,

            ease:"elastic.out(1,.5)"

        });


    }



    if(intro){


        gsap.from(intro,{

            opacity:0,

            y:50,

    
