/////   PLAYER & GAME VALUES BELOW   /////

let cats = 912312399;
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

/////   PLAYER & GAME VALUES ABOVE   /////



//////  BUILDING VALUES BELOW    /////

let cursorCost = 15;
let cursorOwned = 0;
let cursorPassive = 0.1;

let catLadyCost = 100;
let catLadyOwned = 0;
let catLadyPassive = 1;

let farmCost = 1000;
let farmOwned = 0;
let farmPassive = 10;

let factoryCost = 10000;
let factoryOwned = 0;
let factoryPassive = 100;

let bankCost = 150000;
let bankOwned = 0;
let bankPassive = 750;

/////   BUILDING VALUES ABOVE    /////



/////   NUMBER NOTATION BELOW    /////

let notationStyle = "compact";
let notationFractLen = 1;

if (cats > 999999999999999) {
    notationStyle = "scientific";
}

const formatter = new Intl.NumberFormat("en-US", {
    notation: notationStyle,
    maximumFractionDigits: notationFractLen
});

/////   NUMBER NOTATION ABOVE    /////



/////   CONSTANT VALUES BELOW    /////

const clickImage = document.getElementById('clickableCat');

/////   CONSTANT VALUES ABOVE    /////



/////   EVENTLISTENERS BELOW    /////



/////   EVENTLISTENERS ABOVE    /////



/////   FUNCTIONS BELOW   /////

function incrementCats() {
    cats+=clickValue;
    document.getElementById('bank').innerHTML = formatter.format(cats);
}

function buyCursor() {
    if (cats >= cursorCost) {
        cats-=cursorCost;
        cursorCost*=priceIncrease;
        passiveCats+=cursorPassive;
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
        passiveCats+=catLadyPassive;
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
        passiveCats+=farmPassive;
        farmOwned+=1;
        document.getElementById('bank').innerHTML = formatter.format(cats);
        document.getElementById('playerPerSecond').innerHTML = formatter.format(passiveCats);
        document.getElementById('farmBuildPrice').innerHTML = formatter.format(farmCost);
        document.getElementById('farmBuildOwned').innerHTML = formatter.format(farmOwned);
    }
}

function buyFactory() {
    if (cats >= factoryCost) {
        cats-=factoryCost;
        factoryCost*=priceIncrease;
        passiveCats+=factoryPassive;
        factoryOwned+=1;
        document.getElementById('bank').innerHTML = formatter.format(cats);
        document.getElementById('playerPerSecond').innerHTML = formatter.format(passiveCats);
        document.getElementById('factoryBuildPrice').innerHTML = formatter.format(factoryCost);
        document.getElementById('factoryBuildOwned').innerHTML = formatter.format(factoryOwned);
    }
}

function buyBank() {
    if (cats >= bankCost) {
        cats-=bankCost;
        bankCost*=priceIncrease;
        passiveCats+=bankPassive;
        bankOwned+=1;
        document.getElementById('bank').innerHTML = formatter.format(cats);
        document.getElementById('playerPerSecond').innerHTML = formatter.format(passiveCats);
        document.getElementById('bankBuildPrice').innerHTML = formatter.format(bankCost);
        document.getElementById('bankBuildOwned').innerHTML = formatter.format(bankOwned);
    }
}

/////   FUNCTIONS ABOVE   /////