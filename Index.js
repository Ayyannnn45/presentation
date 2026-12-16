let firstP = document.getElementById("first-p"); 
let staticP = document.getElementById("static-p"); 
let relativeP = document.getElementById("relative-p"); 
let absoluteP = document.getElementById("absolute-p");
let fixedP = document.getElementById("fixed-p");
let stickyP = document.getElementById("sticky-p"); 

let khaliDabba ;

firstP.addEventListener("click", function () {
    if (khaliDabba){
        khaliDabba.pause()
    }
    let sound = new Audio("firstvoice.mp3");
    sound.play()
    khaliDabba = sound
});


staticP.addEventListener("click", function () {
    if (khaliDabba) {
        khaliDabba.pause()
    }
    let soundStatic = new Audio("position static.mp3");
    soundStatic.play()
    khaliDabba = soundStatic
});


relativeP.addEventListener("click", function () {
    if (khaliDabba) {
        khaliDabba.pause()
    }
    let soundrelative = new Audio("relative voice.mp3");
    soundrelative.play()
    khaliDabba = soundrelative
});


absoluteP.addEventListener("click", function () {
    if (khaliDabba) {
        khaliDabba.pause()
    }
    let soundabsolute = new Audio("Position absolute.mp3");
    soundabsolute.play()
    khaliDabba = soundabsolute
});


fixedP.addEventListener("click", function () {
    if (khaliDabba) {
        khaliDabba.pause()
    }
    let soundfixed = new Audio("position fixed.mp3");
    soundfixed.play()
    khaliDabba = soundfixed
});


stickyP.addEventListener("click", function () {
    if (khaliDabba) {
        khaliDabba.pause()
    }
    let soundsticky = new Audio("position sticky.mp3");
    soundsticky.play()
    khaliDabba = soundsticky
})
