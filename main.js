/* De eerste interactie is al voor jullie uitgewerkt
   Als je op het 2e linkje klikt (Design), springt deze omhoog */
// 2.Design - jump animation
// Stap 1: selecteer het Design linkje, en sla deze op in een variabele
let designLink = document.querySelector('a[href="#design"]')

// Stap 2: voeg de (click) event listener toe aan de link, met een callback functie
// In dit geval wordt de jumpHandler functie aangeroepen, zodra je op het linkje klikt
designLink.addEventListener('click', jumpHandler)

// Deze jumpHandler functie staat klaar voor als we 'm aanroepen; deze wordt dus
// _niet_ meteen bij het laden van de pagina aangeroepen
function jumpHandler() {
  // Stap 3: toggle een class op het element (zodra er dus op een link wordt geklikt)
  designLink.classList.toggle('jump')
}

// Extraatje, waardoor de class weer weggehaald wordt zodra de animatie afgelopen is
// Dit is trouwens geen UIEvent, maar een AnimationEvent
designLink.addEventListener('animationend', jumpHandler)




// Ga zelf verder met de overige elementen, aan de hand van de instructies
// Maak bijvoorbeeld een scale animatie als je op de Frontend link klikt

// 1. Frontend - element wordt groter met één klik

// Stap 1: querySelector - naam geven en event selecteren
// let scaleLink = document.querySelector... 
let scaleLink = document.querySelector("a[href='#frontend']")

// Stap 2: addEventListener event koppelen
// scaleLink.addEventListener...
scaleLink.addEventListener ("click", buttonClick)


// Stap 3: (Callback functie met) classList (.toggle(), .add(), etc.) - feedback (alert)
// scaleLink.classList.toggle...
function buttonClick(){
scaleLink.classList.toggle("is-groot")

}

// 3. &/and - animatie/translate waar het element veranderd van plek
//stap 1: querySelector - naam geven en event selecteren
let clickAnimatie = document.querySelector("a[href='#and']")

//stap 2: addEventListener event koppelen
// click wordt gebruikt voor een enkel click event
clickAnimatie.addEventListener ("click", clickTranslate)

//stap 3: (callback function) classList (.toggle(), .add (), etc.) - feedback (alert)
function clickTranslate(){
clickAnimatie.classList.toggle("is-translated")

}

// 4. Development - Dubbele klik animatie
//stap 1: querySelector - naam geven en event selecteren
let doubleClick = document.querySelector("a[href='#development']")

//stap 2: addEventListener event koppelen
//dblclick moet altijd gebruikt worden voor een dubbele click animatie
doubleClick.addEventListener ("dblclick", shakeAnimation)

//stap 3: (callback function) classList (.toggle()), add (), etc.) - feedback (alert)
function shakeAnimation(){
  doubleClick.classList.toggle("is-shaken")
  
}

// 5. Sprint 5 - Kleuren spinning animatie
//stap 1: querySelector - naam geven en event selecteren
let colorAnimation = document.querySelector ("a[href='#sprint-5']")

//stap 2: addEventListener event koppelen
colorAnimation.addEventListener ("click", spinningColor)

// stap 3: (callback function) classList (.toggle()), add (), etc.) - feedback (alert)
function spinningColor(){
colorAnimation.classList.toggle("is-animated")
}

//6.Fix - Veranderd de tekst
//stap 1: querySelector - naam geven en event selecteren
let  fixLink = document.querySelector ("a[href='#fix']")

//stap 2: addEventListener event koppelen
fixLink.addEventListener ("click", veranderTekst )

//stap 3: (callback function) classList (.toggle(), add (), etc.) - feedback (alert)
function veranderTekst(){
  fixLink.textContent = ('tadaa!')
}

//7.Mouse - Animatie die "the" rond laat draaien als je erover hovered met je muis

//stap 1: querySelector - naam geven en event selecteren
let mouseRotate = document.querySelector ("a[href='#the']")

//stap 2: addEventListener event koppelen
mouseRotate.addEventListener ("click", rotateAnimation)

//stap 3: (callback function) classList (.toggle(), add(), etc.) - feedback (alert/console.log)
function rotateAnimation(){
  mouseRotate.classList.toggle("is-rotating")
  console.log('halloo ik draai')
}

//8.Flip button

//stap 1: querySelector
let flipButton = document.querySelector("a[href='#flow']")

//stap 2: adEventListener - Event koppelen
flipButton.addEventListener ("click", toggleFlipper )
//stap 3: (callback function) classList (.toggle(), add(), etc.) - feedback (alert/console.log)
function toggleFlipper(){
  flipButton.classList.toggle("is-flipping")
  // console.log('hij werkt!')
}

//9. User button - Bij het klikken van de letters: a,b,c,o en h, veranderd de kleur. Styling code hiervan staat in CSS op regel 221

//stap 1: querySelector - naam geven en selecteren
let letterKleur = document.querySelector("a[href='#user']")

//stap 2: adEventListener - Event koppelen
document.addEventListener ("keyup", function (event){
letterKleur.classList.remove("user-h", "user-a", "user-b", "user-c", "user-o")

//stap 3: event veranderd van kleur
let letter = event.key.toLowerCase()

letterKleur.classList.add("user-" + letter)
})







//10. Interface - Keydown, blaast element op als een ballon

//stap 1: querySelector - naam geven en selecteren
let 

//stap 2: adEventListener - Event koppelen

//stap 3: