/////   CHECKS LOCAL STORAGE VALUES BELOW    /////
if (localStorage.getItem('cats') === null) {
    localStorage.setItem('cats', 0)
}
if (localStorage.getItem('passiveCats') === null) {
    localStorage.setItem('passiveCats', 0)
}

if (localStorage.getItem('cursorPrice') === null) {
    localStorage.setItem('cursorPrice', 15)
}
if (localStorage.getItem('cursorOwned') === null) {
    localStorage.setItem('cursorOwned', 0)
}
if (localStorage.getItem('cursorValue') === null) {
    localStorage.setItem('cursorValue', 0.1)
}

if (localStorage.getItem('catLadyPrice') === null) {
    localStorage.setItem('catLadyPrice', 100)
}
if (localStorage.getItem('catLadyOwned') === null) {
    localStorage.setItem('catLadyOwned', 0)
}
if (localStorage.getItem('catLadyValue') === null) {
    localStorage.setItem('catLadyValue', 1)
}

if (localStorage.getItem('farmPrice') === null) {
    localStorage.setItem('farmPrice', 1000)
}
if (localStorage.getItem('farmOwned') === null) {
    localStorage.setItem('farmOwned', 0)
}
if (localStorage.getItem('farmValue') === null) {
    localStorage.setItem('farmValue', 10)
}

if (localStorage.getItem('factoryPrice') === null) {
    localStorage.setItem('factoryPrice', 10000)
}
if (localStorage.getItem('factoryOwned') === null) {
    localStorage.setItem('factoryOwned', 0)
}
if (localStorage.getItem('factoryValue') === null) {
    localStorage.setItem('factoryValue', 100)
}

if (localStorage.getItem('bankPrice') === null) {
    localStorage.setItem('bankPrice', 150000)
}
if (localStorage.getItem('bankOwned') === null) {
    localStorage.setItem('bankOwned', 0)
}
if (localStorage.getItem('bankValue') === null) {
    localStorage.setItem('bankValue', 750)
}

/////   SETS LOCAL STORAGE VALUES BELOW    /////

/////   PLAYER & GAME VALUES BELOW   /////
let cats = Number(localStorage.getItem('cats'));

let passiveCats = Number(localStorage.getItem('passiveCats'));

let clickValue = 1;
let goldenYarnInterval = 0;

let priceIncrease = 1.15;

setInterval(() => {
    cats+=passiveCats;
    localStorage.setItem('cats', formatter.format(cats))
    goldenYarnInterval++;
    document.getElementById('bank').innerHTML = formatter.format(cats);

    if (goldenYarnInterval % 300 === 0) {
        alert("This would work");
    }
}, 1000);

/////   PLAYER & GAME VALUES ABOVE   /////



//////  BUILDING VALUES BELOW    /////

let cursorPrice = Number(localStorage.getItem('cursorPrice'));
let cursorOwned = Number(localStorage.getItem('cursorOwned'));
let cursorValue = Number(localStorage.getItem('cursorValue'));

let catLadyPrice = Number(localStorage.getItem('catLadyPrice'));
let catLadyOwned = Number(localStorage.getItem('catLadyOwned'));
let catLadyValue = Number(localStorage.getItem('catLadyValue'));

let farmPrice = Number(localStorage.getItem('farmPrice'));
let farmOwned = Number(localStorage.getItem('farmOwned'));
let farmValue = Number(localStorage.getItem('farmValue'));

let factoryPrice = Number(localStorage.getItem('factoryPrice'));
let factoryOwned = Number(localStorage.getItem('factoryOwned'));
let factoryValue = Number(localStorage.getItem('factoryValue'));

let bankPrice = Number(localStorage.getItem('bankPrice'));
let bankOwned = Number(localStorage.getItem('bankOwned'));
let bankValue = Number(localStorage.getItem('bankValue'));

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


window.onload = function() {
    document.getElementById("bank").textContent = formatter.format(cats);
    document.getElementById("playerPerSecond").textContent = formatter.format(passiveCats);

    document.getElementById("cursorBuildPrice").textContent = formatter.format(cursorPrice);
    document.getElementById("cursorBuildOwned").textContent = cursorOwned;

    document.getElementById("catLadyBuildPrice").textContent = formatter.format(catLadyPrice);
    document.getElementById("catLadyBuildOwned").textContent = catLadyOwned;

    document.getElementById("farmBuildPrice").textContent = formatter.format(farmPrice);
    document.getElementById("farmBuildOwned").textContent = farmOwned;

    document.getElementById("factoryBuildPrice").textContent = formatter.format(factoryPrice);
    document.getElementById("factoryBuildOwned").textContent = factoryOwned;

    document.getElementById("bankBuildPrice").textContent = formatter.format(bankPrice);
    document.getElementById("bankBuildOwned").textContent = bankOwned;
};


/////   FUNCTIONS BELOW   /////

function incrementCats() {
    cats+=clickValue;
    localStorage.setItem('cats', formatter.format(cats))
    document.getElementById('bank').innerHTML = formatter.format(cats);
}

function buyCursor() {
    if (cats >= cursorPrice) {
        cats-=cursorPrice;
        localStorage.setItem('cats', formatter.format(cats))
        cursorPrice*=priceIncrease;
        localStorage.setItem('cursorPrice', formatter.format(cursorPrice))
        passiveCats+=cursorValue;
        localStorage.setItem('passiveCats', formatter.format(passiveCats))
        cursorOwned+=1;
        localStorage.setItem('cursorOwned', cursorOwned)
        document.getElementById('bank').innerHTML = formatter.format(cats);
        document.getElementById('playerPerSecond').innerHTML = formatter.format(passiveCats);
        document.getElementById('cursorBuildPrice').innerHTML = formatter.format(cursorPrice);
        document.getElementById('cursorBuildOwned').innerHTML = formatter.format(cursorOwned);
    }
}

function buyCatLady() {
    if (cats >= catLadyPrice) {
        cats-=catLadyPrice;
        localStorage.setItem('cats', formatter.format(cats))
        catLadyPrice*=priceIncrease;
        localStorage.setItem('catLadyPrice', formatter.format(catLadyPrice))
        passiveCats+=catLadyValue;
        localStorage.setItem('passiveCats', formatter.format(passiveCats))
        catLadyOwned+=1;
        localStorage.setItem('catLadyOwned', catLadyOwned)
        document.getElementById('bank').innerHTML = formatter.format(cats);
        document.getElementById('playerPerSecond').innerHTML = formatter.format(passiveCats);
        document.getElementById('catLadyBuildPrice').innerHTML = formatter.format(catLadyPrice);
        document.getElementById('catLadyBuildOwned').innerHTML = formatter.format(catLadyOwned);
    }
}

function buyFarm() {
    if (cats >= farmPrice) {
        cats-=farmPrice;
        localStorage.setItem('cats', formatter.format(cats))
        farmPrice*=priceIncrease;
        localStorage.setItem('farmPrice', formatter.format(farmPrice))
        passiveCats+=farmValue;
        localStorage.setItem('passiveCats', formatter.format(passiveCats))
        farmOwned+=1;
        localStorage.setItem('farmOwned', farmOwned)
        document.getElementById('bank').innerHTML = formatter.format(cats);
        document.getElementById('playerPerSecond').innerHTML = formatter.format(passiveCats);
        document.getElementById('farmBuildPrice').innerHTML = formatter.format(farmPrice);
        document.getElementById('farmBuildOwned').innerHTML = formatter.format(farmOwned);
    }
}

function buyFactory() {
    if (cats >= factoryPrice) {
        cats-=factoryPrice;
        localStorage.setItem('cats', formatter.format(cats))
        factoryPrice*=priceIncrease;
        localStorage.setItem('factoryPrice', formatter.format(factoryPrice))
        passiveCats+=factoryValue;
        localStorage.setItem('passiveCats', formatter.format(passiveCats))
        factoryOwned+=1;
        localStorage.setItem('factoryOwned', factoryOwned)
        document.getElementById('bank').innerHTML = formatter.format(cats);
        document.getElementById('playerPerSecond').innerHTML = formatter.format(passiveCats);
        document.getElementById('factoryBuildPrice').innerHTML = formatter.format(factoryPrice);
        document.getElementById('factoryBuildOwned').innerHTML = formatter.format(factoryOwned);
    }
}

function buyBank() {
    if (cats >= bankPrice) {
        cats-=bankPrice;
        localStorage.setItem('cats', formatter.format(cats))
        bankPrice*=priceIncrease;
        localStorage.setItem('bankPrice', formatter.format(bankPrice))
        passiveCats+=bankValue;
        localStorage.setItem('passiveCats', formatter.format(passiveCats))
        bankOwned+=1;
        localStorage.setItem('bankOwned', formatter.format(bankOwned))
        document.getElementById('bank').innerHTML = formatter.format(cats);
        document.getElementById('playerPerSecond').innerHTML = formatter.format(passiveCats);
        document.getElementById('bankBuildPrice').innerHTML = formatter.format(bankPrice);
        document.getElementById('bankBuildOwned').innerHTML = formatter.format(bankOwned);
    }
}

/////   FUNCTIONS ABOVE   /////