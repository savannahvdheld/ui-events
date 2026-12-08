/* De eerste interactie is al voor jullie uitgewerkt
   Als je op het 2e linkje klikt (Design), springt deze omhoog */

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

// Frontend - element wordt groter met één klik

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

// &/and - animatie/translate waar het element veranderd van plek
//stap 1: querySelector - naam geven en event selecteren
let clickAnimatie = document.querySelector("a[href='#and']")

//stap 2: addEventListener event koppelen
// click wordt gebruikt voor een enkel click event
clickAnimatie.addEventListener ("click", clickTranslate)

//stap 3: (callback function) classList (.toggle(), .add (), etc.) - feedback (alert)
function clickTranslate(){
clickAnimatie.classList.toggle("is-translated")

}

// Development - Dubbele klik animatie
//stap 1: querySelector - naam geven en event selecteren
let doubleClick = document.querySelector("a[href='#development']")

//stap 2: addEventListener event koppelen
//dblclick moet altijd gebruikt worden voor een dubbele click animatie
doubleClick.addEventListener ("dblclick", shakeAnimation)

//stap 3: (callback function) classList (.toggle()), add (), etc.) - feedback (alert)
function shakeAnimation(){
  doubleClick.classList.toggle("is-shaken")
  
}

// Sprint 5 - Kleuren spinning animatie
//stap 1: querySelector - naam geven en event selecteren
let colorAnimation = document.querySelector ("a[href='#sprint-5']")

//stap 2: addEventListener event koppelen
colorAnimation.addEventListener ("click", spinningColor)

// stap 3: (callback function) classList (.toggle()), add (), etc.) - feedback (alert)
function spinningColor(){
colorAnimation.classList.toggle("is-animated")
}

//Fix - Veranderd de tekst
//stap 1: querySelector - naam geven en event selecteren
let  fixLink = document.querySelector ("a[href='#fix']")

//stap 2: addEventListener event koppelen
fixLink.addEventListener ("click", veranderTekst )

//stap 3: (callback function) classList (.toggle(), add (), etc.) - feedback (alert)
function veranderTekst(){
  fixLink.textContent = ('poep')
}

//Fix - Veranderd de tekst