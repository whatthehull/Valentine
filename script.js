const startScreen = document.getElementById("startScreen");
const startButton = document.getElementById("startButton");
const music = document.getElementById("bgMusic");

// styling overlay
startScreen.style.position = "fixed";
startScreen.style.inset = "0";
startScreen.style.background = "#0b0016";
startScreen.style.display = "flex";
startScreen.style.justifyContent = "center";
startScreen.style.alignItems = "center";
startScreen.style.zIndex = "999";

startButton.style.padding = "16px 40px";
startButton.style.fontSize = "20px";
startButton.style.border = "none";
startButton.style.borderRadius = "30px";
startButton.style.background = "#fa3db4";
startButton.style.color = "#fff";
startButton.style.cursor = "pointer";

// Canvas and animation
var canvas = document.getElementById("starfield");
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

var context = canvas.getContext("2d");
var stars = 500;
var colorrange = [0, 60, 240];
var starArray = [];
var fireworks = [];
var heartLaunched = false; // FIX: prevent multiple launches

function launchHeartFirework() {
    var centerX = canvas.width / 2;
    var centerY = canvas.height / 2;
    var particles = [];

    for (var t = 0; t < Math.PI * 2; t += 0.05) {
        var x = 16 * Math.pow(Math.sin(t), 3);
        var y =
            13 * Math.cos(t) -
            5 * Math.cos(2 * t) -
            2 * Math.cos(3 * t) -
            Math.cos(4 * t);

        particles.push({
            x: centerX,
            y: centerY,
            vx: x * 0.8,
            vy: -y * 0.8,
            alpha: 1,
            size: 2 + Math.random() * 2
        });
    }

    fireworks.push(particles);
}

function drawFireworks() {
    for (var i = fireworks.length - 1; i >= 0; i--) {
        var particles = fireworks[i];

        for (var j = particles.length - 1; j >= 0; j--) {
            var p = particles[j];

            p.x += p.vx;
            p.y += p.vy;
            p.vy += 0.05; // gravity
            p.alpha -= 0.01;

            context.beginPath();
            context.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            context.fillStyle = "rgba(255, 105, 180, " + p.alpha + ")";
            context.fill();

            if (p.alpha <= 0) {
                particles.splice(j, 1);
            }
        }

        if (particles.length === 0) {
            fireworks.splice(i, 1);
        }
    }
}

let started = false;

function getRandom(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

// Initialize stars with random opacity values
for (var i = 0; i < stars; i++) {
    var x = Math.random() * canvas.offsetWidth;
    var y = Math.random() * canvas.offsetHeight;
    var radius = Math.random() * 1.2;
    var hue = colorrange[getRandom(0, colorrange.length - 1)];
    var sat = getRandom(50, 100);
    var opacity = Math.random();
    starArray.push({ x, y, radius, hue, sat, opacity });
}

var frameNumber = 0;
var opacity = 0;
var secondOpacity = 0;
var thirdOpacity = 0;

function drawStars() {
    for (var i = 0; i < stars; i++) {
        var star = starArray[i];

        context.beginPath();
        context.arc(star.x, star.y, star.radius, 0, 360);
        context.fillStyle = "hsla(" + star.hue + ", " + star.sat + "%, 88%, " + star.opacity + ")";
        context.fill();
    }
}

function updateStars() {
    for (var i = 0; i < stars; i++) {
        if (Math.random() > 0.99) {
            starArray[i].opacity = Math.random();
        }
    }
}

function drawTextWithLineBreaks(lines, x, y, fontSize, lineHeight) {
    lines.forEach((line, index) => {
        context.fillText(line, x, y + index * (fontSize + lineHeight));
    });
}

function drawText() {
    var fontSize = Math.min(30, window.innerWidth / 24);
    var lineHeight = 8;

    context.font = fontSize + "px Times New Roman";
    context.textAlign = "center";
    
    context.shadowColor = "rgb(249, 158, 216)";
    context.shadowBlur = 8;
    context.shadowOffsetX = 0;
    context.shadowOffsetY = 0;

    if(frameNumber < 250){
        context.fillStyle = `rgba(250, 61, 180, ${opacity})`;
        context.fillText("Everyday day I cannot believe how lucky I am", canvas.width/2, canvas.height/2);
        opacity = opacity + 0.01;
    }

    if(frameNumber >= 250 && frameNumber < 500){
        context.fillStyle = `rgba(250, 61, 180, ${opacity})`;
        context.fillText("Everyday day I cannot believe how lucky I am", canvas.width/2, canvas.height/2);
        opacity = opacity - 0.01;
    }

    if(frameNumber == 500){ opacity = 0; }

    if(frameNumber > 500 && frameNumber < 750){
        context.fillStyle = `rgba(250, 61, 180, ${opacity})`;
        if (window.innerWidth < 600) {
            drawTextWithLineBreaks(["Amongst trillions and trillions of stars,", "over billions of years"], canvas.width / 2, canvas.height / 2, fontSize, lineHeight);
        } else {
            context.fillText("Amongst trillions and trillions of stars, over billions of years", canvas.width/2, canvas.height/2);
        }
        opacity = opacity + 0.01;
    }

    if(frameNumber >= 750 && frameNumber < 1000){
        context.fillStyle = `rgba(250, 61, 180, ${opacity})`;
        if (window.innerWidth < 600) {
            drawTextWithLineBreaks(["Amongst trillions and trillions of stars,", "over billions of years"], canvas.width / 2, canvas.height / 2, fontSize, lineHeight);
        } else {
            context.fillText("Amongst trillions and trillions of stars, over billions of years", canvas.width/2, canvas.height/2);
        }
        opacity = opacity - 0.01;
    }

    if(frameNumber == 1000){ opacity = 0; }

    if(frameNumber > 1000 && frameNumber < 1250){
        context.fillStyle = `rgba(250, 61, 180, ${opacity})`;
        context.fillText("To be alive, and to get to spend this life with you", canvas.width/2, canvas.height/2);
        opacity = opacity + 0.01;
    }

    if(frameNumber >= 1250 && frameNumber < 1500){
        context.fillStyle = `rgba(250, 61, 180, ${opacity})`;
        context.fillText("To be alive, and to get to spend this life with you", canvas.width/2, canvas.height/2);
        opacity = opacity - 0.01;
    }

    if(frameNumber == 1500){ opacity = 0; }

    if(frameNumber > 1500 && frameNumber < 1750){
        context.fillStyle = `rgba(250, 61, 180, ${opacity})`;
        context.fillText("Is so incredibly, unfathomably unlikely", canvas.width/2, canvas.height/2);
        opacity = opacity + 0.01;
    }

    if(frameNumber >= 1750 && frameNumber < 2000){
        context.fillStyle = `rgba(250, 61, 180, ${opacity})`;
        context.fillText("Is so incredibly, unfathomably unlikely", canvas.width/2, canvas.height/2);
        opacity = opacity - 0.01;
    }

    if(frameNumber == 2000){ opacity = 0; }

    if(frameNumber > 2000 && frameNumber < 2250){
        context.fillStyle = `rgba(250, 61, 180, ${opacity})`;
        if (window.innerWidth < 600) {
            drawTextWithLineBreaks(["And yet here I am to get the impossible", "chance to get to know you"], canvas.width / 2, canvas.height / 2, fontSize, lineHeight);
        } else {
            context.fillText("And yet here I am to get the impossible chance to get to know you", canvas.width/2, canvas.height/2);
        }
        opacity = opacity + 0.01;
    }

    if(frameNumber >= 2250 && frameNumber < 2500){
        context.fillStyle = `rgba(250, 61, 180, ${opacity})`;
        if (window.innerWidth < 600) {
            drawTextWithLineBreaks(["And yet here I am to get the impossible", "chance to get to know you"], canvas.width / 2, canvas.height / 2, fontSize, lineHeight);
        } else {
            context.fillText("And yet here I am to get the impossible chance to get to know you", canvas.width/2, canvas.height/2);
        }
        opacity = opacity - 0.01;
    }

    if(frameNumber == 2500){ opacity = 0; }

    if(frameNumber > 2500 && frameNumber < 99999){
        context.fillStyle = `rgba(250, 61, 180, ${opacity})`;
        if (window.innerWidth < 600) {
            drawTextWithLineBreaks(["I love you so much Cici, more than", "all the time and space in the universe can contain."], canvas.width / 2, canvas.height / 2, fontSize, lineHeight);
        } else {
            context.fillText("I love you so much Cici, more than all the time and space in the universe can contain.", canvas.width/2, canvas.height/2);
        }
        opacity = opacity + 0.01;
    }
 
    if(frameNumber >= 2750 && frameNumber < 99999){
        context.fillStyle = `rgba(250, 61, 180, ${secondOpacity})`;
        if (window.innerWidth < 600) {
            drawTextWithLineBreaks(["And I can't wait to spend all the time in", "the world to share that love with you🤍"], canvas.width / 2, (canvas.height/2 + 60), fontSize, lineHeight);
        } else {
            context.fillText("And I can't wait to spend all the time in the world to share that love with you🤍", canvas.width/2, (canvas.height/2 + 50));
        }
        if (secondOpacity < 1) secondOpacity += 0.01;
    }

    if(frameNumber >= 3000 && frameNumber < 99999){
        context.fillStyle = `rgba(250, 61, 180, ${thirdOpacity})`; // FIX: use thirdOpacity
        if (thirdOpacity < 1) thirdOpacity += 0.01;

        if (!heartLaunched) { // FIX: launch once safely
            launchHeartFirework();
            heartLaunched = true;
        }
    }

    context.shadowColor = "transparent";
    context.shadowBlur = 0;
    context.shadowOffsetX = 0;
    context.shadowOffsetY = 0;
}

function draw() {
    if (!started) return;

    context.clearRect(0, 0, canvas.width, canvas.height); // FIX: replace putImageData

    drawStars();
    updateStars();
    drawText();
    drawFireworks();

    if (frameNumber < 99999) {
        frameNumber++;
    }
    window.requestAnimationFrame(draw);
}

startButton.addEventListener("click", () => {
    music.play();
    startScreen.style.display = "none";
    started = true;
    window.requestAnimationFrame(draw);
});
