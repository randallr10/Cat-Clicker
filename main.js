/////   PLAYER & GAME VALUES   /////

let cats = 1000000000;
let passiveCats = 0;
let clickValue = 1;
let goldenYarnInterval = 0;

let priceIncrease = 1.15;

setInterval(() => {
    cats+=passiveCats;
    goldenYarnInterval++;
    document.getElementById('bank').innerHTML = formatter.format(cats);

    if (goldenYarnInterval % 300 === 0) {
        alert("This would work");
    }
}, 1000);

/////   PLAYER & GAME VALUES   /////



//////  BUILDING VALUES    /////

let cursorCost = 15;
let cursorOwned = 0;

let catLadyCost = 100;
let catLadyOwned = 0;

let farmCost = 1000;
let farmOwned = 0;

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
        cursorCost*=priceIncrease;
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
        catLadyCost*=priceIncrease;
        passiveCats+=1;
        catLadyOwned+=1;
        document.getElementById('bank').innerHTML = formatter.format(cats);
        document.getElementById('playerPerSecond').innerHTML = formatter.format(passiveCats);
        document.getElementById('catLadyBuildPrice').innerHTML = formatter.format(catLadyCost);
        document.getElementById('catLadyBuildOwned').innerHTML = formatter.format(catLadyOwned);
    }
}

function buyFarm() {
    if (cats >= farmCost) {
        cats-=farmCost;
        farmCost*=priceIncrease;
        passiveCats+=10;
        farmOwned+=1;
        document.getElementById('bank').innerHTML = formatter.format(cats);
        document.getElementById('playerPerSecond').innerHTML = formatter.format(passiveCats);
        document.getElementById('farmBuildPrice').innerHTML = formatter.format(farmCost);
        document.getElementById('farmBuildOwned').innerHTML = formatter.format(farmOwned);
    }
}

/////   FUNCTIONS    /////