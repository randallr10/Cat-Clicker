/////   PLAYER & GAME VALUES   /////

let cats = 0;
let passiveCats = 0;
let clickValue = 1;

setInterval(() => {
    cats+=passiveCats;
    document.getElementById('bank').innerHTML = formatter.format(cats);
}, 1000);

/////   PLAYER & GAME VALUES   /////



//////  BUILDING VALUES    /////

let cursorCost = 15;
let cursorOwned = 0;

let catLadyCost = 100;
let catLadyOwned = 0;

/////   BUILDING VALUES    /////



/////   NUMBER NOTATION    /////

let notationStyle = "compact";

if (cats > 999999999999999) {
    notationStyle = "scientific";
}

const formatter = new Intl.NumberFormat("en-US", {
    notation: notationStyle,
    maximumFractionDigits: 2
});

/////   NUMBER NOTATION    /////



/////   CONSTANT VALUES    /////

const clickImage = document.getElementById('clickableCat');

/////   CONSTANT VALUES    /////



/////   EVENTLISTENERS    /////

clickImage.addEventListener('click', incrementCats);

/////   EVENTLISTENERS    /////



/////   FUNCTIONS    /////

function incrementCats() {
    cats+=clickValue;
    document.getElementById('bank').innerHTML = formatter.format(cats);
}

function buyCursor() {
    if (cats >= cursorCost) {
        cats-=cursorCost;
        cursorCost*=1.11;
        passiveCats+=0.1;
        cursorOwned+=1;
        document.getElementById('bank').innerHTML = formatter.format(cats);
        document.getElementById('playerPerSecond').innerHTML = formatter.format(passiveCats);
        document.getElementById('cursorBuildPrice').innerHTML = formatter.format(cursorCost);
        document.getElementById('cursorBuildOwned').innerHTML = formatter.format(cursorOwned);
    }
}

function buyCatLady() {
    if (cats >= catLadyCost) {
        cats-=catLadyCost;
        catLadyCost*=1.11;
        passiveCats+=1;
        catLadyOwned+=1;
        document.getElementById('bank').innerHTML = formatter.format(cats);
        document.getElementById('playerPerSecond').innerHTML = formatter.format(passiveCats);
        document.getElementById('catLadyBuildPrice').innerHTML = formatter.format(catLadyCost);
        document.getElementById('catLadyBuildOwned').innerHTML = formatter.format(catLadyOwned);
    }
}

/////   FUNCTIONS    /////