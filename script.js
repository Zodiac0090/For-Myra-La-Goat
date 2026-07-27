/* ==========================================================
   JOYEUX ANNIVERSAIRE MYRA ❤️
   SCRIPT.JS
   Créé avec ❤️ par Zodiac
========================================================== */


/* ==========================================================
   ATTENTE DU CHARGEMENT
========================================================== */

window.addEventListener("load",()=>{


    const loader=document.getElementById("loader");


    if(loader){

        gsap.to(loader,{

            opacity:0,

            duration:1.5,

            delay:1,

            onComplete:()=>{

                loader.style.display="none";

            }

        });

    }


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

            delay:.8,

            duration:1.5

        });


    }



    if(button){


        gsap.from(button,{

            opacity:0,

            scale:0,

            delay:1.5,

            duration:1,

            ease:"back.out"

        });


    }


}



window.addEventListener(
"load",
()=>{


    animateWelcome();


});





/* ==========================================================
   ANIMATION DES TITRES
========================================================== */


function animateTitle(element){


    if(!element)return;



    gsap.fromTo(

        element,

        {

            opacity:0,

            y:80,

            scale:.8

        },

        {

            opacity:1,

            y:0,

            scale:1,

            duration:1.5,

            ease:"power3.out"

        }

    );


}





/* ==========================================================
   ANIMATION FINAL ❤️
========================================================== */


function animateFinal(){


    const title =
    document.getElementById("finalTitle");


    const messages =
    document.querySelectorAll(".finalMessage");


    const heart =
    document.querySelector(".finalHeart");


    const signature =
    document.querySelector(".signature");



    if(title){


        animateTitle(title);


    }



    if(heart){


        gsap.from(heart,{

            opacity:0,

            scale:0,

            rotation:360,

            duration:1.5,

            ease:"elastic.out"

        });


    }



    messages.forEach((msg,index)=>{


        gsap.from(msg,{

            opacity:0,

            x:index%2===0 ? -80 : 80,

            delay:index*.3,

            duration:1,

            ease:"power2.out"

        });


    });



    if(signature){


        gsap.from(signature,{

            opacity:0,

            scale:0,

            delay:1.5,

            duration:1.5,

            ease:"back.out"

        });


    }


}





/* ==========================================================
   OBSERVER POUR LES SECTIONS
========================================================== */


const observer =
new MutationObserver(()=>{


    const final =
    document.getElementById("finalSection");


    if(
        final &&
        !final.classList.contains("hidden")
    ){

        animateFinal();

    }


});



const body =
document.querySelector("body");



if(body){


observer.observe(

    body,

    {

        attributes:true,

        childList:true,

        subtree:true

    }

);


}





/* ==========================================================
   EFFET PARALLAXE SOURIS 🌌
========================================================== */


document.addEventListener(
"mousemove",
(event)=>{


    const x =
    (event.clientX / window.innerWidth - .5)
    * 20;


    const y =
    (event.clientY / window.innerHeight - .5)
    * 20;



    const aurora =
    document.getElementById("aurora");


    if(aurora){


        gsap.to(aurora,{

            x:x,

            y:y,

            duration:1

        });


    }


});/* ==========================================================
   CITATIONS ROMANTIQUES 🌸
========================================================== */


const quotes = [

    "L'amour ne se mesure pas, il se ressent ❤️",

    "Les plus beaux souvenirs sont ceux qui nous font sourire ✨",

    "Certaines personnes rendent nos journées plus lumineuses 🌸",

    "Un simple sourire peut changer une journée entière 💖",

    "Les petits moments deviennent parfois les plus grands souvenirs 🌹",

    "Merci d'être une personne aussi spéciale ❤️"

];


let quoteIndex = 0;



const romanticQuote =
document.getElementById("romanticQuote");


const nextQuote =
document.getElementById("nextQuote");



function changeQuote(){


    if(!romanticQuote)return;



    gsap.to(romanticQuote,{

        opacity:0,

        y:-30,

        duration:.4,

        onComplete:()=>{


            romanticQuote.textContent =
            quotes[quoteIndex];



            quoteIndex++;



            if(quoteIndex>=quotes.length){

                quoteIndex=0;

            }



            gsap.fromTo(

                romanticQuote,

                {

                    opacity:0,

                    y:30

                },

                {

                    opacity:1,

                    y:0,

                    duration:.8,

                    ease:"power2.out"

                }

            );


        }

    });


}



if(nextQuote){


    nextQuote.addEventListener(
        "click",
        changeQuote
    );


}





/* ==========================================================
   GALERIE SOUVENIRS 📸
========================================================== */


const continueMemories =
document.getElementById("continueMemories");


if(continueMemories){


continueMemories.addEventListener(
"click",
()=>{


    showSection("memoriesSection");



    const cards =
    document.querySelectorAll(".memoryCard");



    cards.forEach((card,index)=>{


        gsap.from(card,{

            opacity:0,

            y:80,

            rotation:index%2===0 ? -5 : 5,

            delay:index*.2,

            duration:1,

            ease:"power3.out"

        });


    });



});



}





/* ==========================================================
   ANIMATION MYRA ❤️ ZODIAC
========================================================== */


const continueNames =
document.getElementById("continueNames");



if(continueNames){


continueNames.addEventListener(
"click",
()=>{


    showSection("namesSection");



    const names =
    document.getElementById("namesAnimation");



    if(names){


        gsap.from(names,{

            opacity:0,

            scale:0,

            rotation:360,

            duration:2,

            ease:"elastic.out(1,.4)"

        });


    }



    createHearts();

    createFlowers();



});



}





/* ==========================================================
   PASSAGE DERNIER MESSAGE 💌
========================================================== */


const continueEnding =
document.getElementById("continueEnding");



if(continueEnding){


continueEnding.addEventListener(
"click",
()=>{


    showSection("finalLetterSection");



    const letter =
    document.querySelector(".finalLetter");



    if(letter){


        gsap.from(letter,{

            opacity:0,

            y:100,

            scale:.9,

            duration:1.5,

            ease:"power3.out"

        });


    }



    startTypingFinalLetter();



});



}





/* ==========================================================
   TEXTE FINAL PROGRESSIF ✍️
========================================================== */


function startTypingFinalLetter(){


    const paragraphs =
    document.querySelectorAll(
        "#typingLetter p"
    );



    paragraphs.forEach((p,index)=>{


        gsap.from(p,{

            opacity:0,

            y:40,

            delay:index*.5,

            duration:1,

            ease:"power2.out"

        });


    });


}/* ==========================================================
   ÉCRAN DE FIN ✨
========================================================== */


const continueCredits =
document.getElementById("continueCredits");


if(continueCredits){


continueCredits.addEventListener(
"click",
()=>{


    showSection("endingSection");



    animateEnding();



});



}





/* ==========================================================
   ANIMATION DE FIN ❤️
========================================================== */


function animateEnding(){


    const title =
    document.getElementById("endingTitle");


    const texts =
    document.querySelectorAll(".endingText");


    const icon =
    document.querySelector(".endingIcon");


    const signature =
    document.querySelector(".loveSignature");



    if(icon){


        gsap.from(icon,{

            scale:0,

            rotation:720,

            opacity:0,

            duration:1.5,

            ease:"elastic.out(1,.4)"

        });


    }



    if(title){


        gsap.from(title,{

            opacity:0,

            y:-80,

            duration:1.3,

            ease:"power3.out"

        });


    }



    texts.forEach((text,index)=>{


        gsap.from(text,{

            opacity:0,

            y:50,

            delay:.5+(index*.3),

            duration:1,

            ease:"power2.out"

        });


    });



    if(signature){


        gsap.from(signature,{

            opacity:0,

            scale:0,

            rotation:360,

            delay:1.8,

            duration:1.5,

            ease:"back.out"

        });


    }



    startFireworks();

    createHearts();

    createFlowers();

    createConfetti();


}





/* ==========================================================
   CONFETTIS 🎉
========================================================== */


const confettiContainer =
document.getElementById("confetti");



function createConfetti(){


    if(!confettiContainer)return;



    for(let i=0;i<100;i++){


        const confetti =
        document.createElement("div");



        confetti.className="confetti";



        confetti.style.left =
        Math.random()*100+"%";



        confetti.style.background =
        randomColor();



        confetti.style.animationDuration =
        (3+Math.random()*4)+"s";



        confettiContainer.appendChild(
            confetti
        );



        setTimeout(()=>{


            confetti.remove();


        },7000);



    }


}





/* ==========================================================
   COULEURS ALÉATOIRES 🌈
========================================================== */


function randomColor(){


    const colors=[

        "#ff1493",

        "#ff69b4",

        "#ffd700",

        "#ffffff",

        "#a855f7"

    ];


    return colors[

        Math.floor(
            Math.random()*colors.length
        )

    ];


}





/* ==========================================================
   BOUTON REJOUER 🔄
========================================================== */


if(replayButton){


replayButton.addEventListener(
"click",
()=>{


    location.reload();


});


}





/* ==========================================================
   EFFET DE CLIC ❤️
========================================================== */


document.addEventListener(
"click",
(event)=>{


    const miniHeart =
    document.createElement("div");



    miniHeart.innerHTML="❤️";

    miniHeart.style.position="fixed";

    miniHeart.style.left=
    event.clientX+"px";

    miniHeart.style.top=
    event.clientY+"px";

    miniHeart.style.fontSize="25px";

    miniHeart.style.pointerEvents="none";

    miniHeart.style.zIndex="9999";



    document.body.appendChild(
        miniHeart
    );



    gsap.to(miniHeart,{

        y:-120,

        opacity:0,

        scale:1.8,

        duration:1,

        ease:"power2.out",

        onComplete:()=>{

            miniHeart.remove();

        }

    });


});/* ==========================================================
   FOND ÉTOILÉ ANIMÉ 🌌
========================================================== */


const starsContainer =
document.getElementById("stars");



function createStars(){


    if(!starsContainer)return;



    for(let i=0;i<150;i++){


        const star =
        document.createElement("div");



        star.className="star";



        star.style.position="absolute";

        star.style.left =
        Math.random()*100+"%";

        star.style.top =
        Math.random()*100+"%";



        const size =
        Math.random()*3+1;



        star.style.width =
        size+"px";


        star.style.height =
        size+"px";


        star.style.borderRadius="50%";


        star.style.background="white";


        star.style.opacity =
        Math.random();



        starsContainer.appendChild(star);



        gsap.to(star,{

            opacity:
            Math.random(),

            scale:
            Math.random()*2+0.5,

            duration:
            1+Math.random()*3,

            repeat:-1,

            yoyo:true,

            ease:"sine.inOut"

        });


    }


}



createStars();





/* ==========================================================
   MOUVEMENT DOUX DES ÉLÉMENTS 🌸
========================================================== */


function floatingAnimation(selector){


    const elements =
    document.querySelectorAll(selector);



    elements.forEach((element,index)=>{


        gsap.to(element,{

            y:
            -20,

            duration:
            2+index*.2,

            repeat:-1,

            yoyo:true,

            ease:"sine.inOut"

        });


    });


}



floatingAnimation(".flower");

floatingAnimation(".heart");

floatingAnimation(".sparkle");





/* ==========================================================
   EFFET DE PROFONDEUR 3D 💎
========================================================== */


document.addEventListener(
"mousemove",
(event)=>{


    const cards =
    document.querySelectorAll(".glass");



    const x =
    (event.clientX /
    window.innerWidth - .5);



    const y =
    (event.clientY /
    window.innerHeight - .5);



    cards.forEach(card=>{


        gsap.to(card,{

            rotationY:
            x*5,

            rotationX:
            -y*5,

            duration:.8,

            ease:"power2.out"

        });


    });


});





/* ==========================================================
   NETTOYAGE AUTOMATIQUE DES ANIMATIONS
========================================================== */


function removeOldElements(){


    const elements =
    document.querySelectorAll(

        ".heart, .flower, .spark, .bubble, .sparkle"

    );



    elements.forEach(element=>{


        if(
            element.getBoundingClientRect().top
            < -200
            ||
            element.getBoundingClientRect().bottom
            >
            window.innerHeight+300
        ){

            element.remove();

        }


    });


}



setInterval(

    removeOldElements,

    5000

);





/* ==========================================================
   DÉMARRAGE DES EFFETS DÉCORATIFS ❤️
========================================================== */


window.addEventListener(
"load",
()=>{


    createHearts();

    createFlowers();



    setTimeout(()=>{


        createConfetti();


    },3000);



});/* ==========================================================
   ANIMATION DAHLIA SPÉCIALE 🌸
========================================================== */


function createSpecialFlower(){


    const container =
    document.getElementById("flowerContainer")
    ||
    document.body;



    const flower =
    document.createElement("div");



    flower.innerHTML="🌸";


    flower.style.position="fixed";


    flower.style.left =
    Math.random()*100+"%";


    flower.style.bottom="-50px";


    flower.style.fontSize="60px";


    flower.style.zIndex="10";


    container.appendChild(flower);



    gsap.to(flower,{

        y:-window.innerHeight-200,

        x:gsap.utils.random(-150,150),

        rotation:720,

        opacity:0,

        duration:8,

        ease:"power1.out",

        onComplete:()=>{

            flower.remove();

        }

    });


}



setInterval(()=>{


    createSpecialFlower();


},3000);





/* ==========================================================
   GRAND BATTEMENT DE CŒUR FINAL 💖
========================================================== */


function finalHeartBeat(){


    const hearts =
    document.querySelectorAll(
        ".finalHeart, .bigHeart"
    );



    hearts.forEach(heart=>{


        gsap.to(heart,{

            scale:1.25,

            duration:.6,

            ease:"power2.inOut",

            yoyo:true,

            repeat:1

        });


    });


}



setInterval(()=>{


    finalHeartBeat();


},2500);





/* ==========================================================
   DÉMARRAGE MUSIQUE DOUX 🎵
========================================================== */


function smoothMusicStart(){


    if(!music)return;



    music.volume=0;



    const fade =
    setInterval(()=>{


        if(music.volume < .4){


            music.volume += .02;


        }

        else{


            clearInterval(fade);


        }


    },100);



}



if(music){


    music.addEventListener(
        "play",
        smoothMusicStart,
        {
            once:true
        }
    );


}





/* ==========================================================
   TRANSITION LUMINEUSE ENTRE ÉTAPES ✨
========================================================== */


function flashTransition(){


    const overlay =
    document.getElementById(
        "transitionOverlay"
    );



    if(!overlay)return;



    overlay.classList.add(
        "transitionActive"
    );



    setTimeout(()=>{


        overlay.classList.remove(
            "transitionActive"
        );


    },1000);



}




document.querySelectorAll("button")
.forEach(button=>{


    button.addEventListener(
        "click",
        ()=>{


            flashTransition();


        }
    );


});





/* ==========================================================
   PROTECTION PERFORMANCE ⚡
========================================================== */


let effectsEnabled=true;



function toggleEffects(){


    if(window.innerWidth < 500){


        effectsEnabled=false;


        document
        .querySelectorAll(
            ".spark, .bubble"
        )
        .forEach(element=>{


            element.remove();


        });


    }


}



toggleEffects();



window.addEventListener(
"resize",
toggleEffects
);/* ==========================================================
   DERNIERS RÉGLAGES & FINALISATION ❤️
========================================================== */


/* ==========================================================
   INITIALISATION DU SCÉNARIO 🎬
========================================================== */


function initLoveExperience(){


    // Section de départ

    sections.forEach(section=>{


        const element =
        document.getElementById(section);



        if(element &&
           section !== "welcome"){


            element.classList.add(
                "hidden"
            );


        }


    });



    // Effets décoratifs

    createStars();

    createHearts();

    createFlowers();



    console.log(
        "❤️ Expérience Myra chargée avec succès"
    );


}



window.addEventListener(
"DOMContentLoaded",
()=>{


    initLoveExperience();


});





/* ==========================================================
   REDÉMARRAGE COMPLET 🔄
========================================================== */


function restartExperience(){


    // Nettoyage des animations

    gsap.killTweensOf("*");



    document
    .querySelectorAll(
        ".heart, .flower, .spark, .bubble, .confetti"
    )
    .forEach(element=>{


        element.remove();


    });



    // Retour début


    showSection(
        "welcome"
    );



    createHearts();

    createFlowers();



    animateWelcome();


}





if(replayButton){


    replayButton.addEventListener(
        "click",
        restartExperience
    );


}





/* ==========================================================
   RACCOURCI CLAVIER ✨
========================================================== */


document.addEventListener(
"keydown",
(event)=>{


    if(event.key==="Escape"){


        restartExperience();


    }



    if(event.key==="Enter"){


        createExplosionParticles();


        createFirework();


    }


});





/* ==========================================================
   ÉVITER LES ERREURS SI UN ÉLÉMENT MANQUE 🛡️
========================================================== */


function safeCall(functionName){


    try{


        functionName();


    }


    catch(error){


        console.warn(
            "Animation ignorée :",
            error
        );


    }


}





/* ==========================================================
   FIN DU SCRIPT ❤️
========================================================== */


/*

    =====================================

        JOYEUX ANNIVERSAIRE MYRA ❤️

        Projet réalisé par Zodiac 🌸

        Fonctions incluses :

        ✔ GSAP animations
        ✔ Lettre interactive
        ✔ Cadeau animé
        ✔ Jauge amour 2000%
        ✔ Cœurs flottants
        ✔ Dahlias
        ✔ Particules
        ✔ Feux d'artifice
        ✔ Musique
        ✔ Citations
        ✔ Galerie souvenirs
        ✔ Écran final

    =====================================

*/
