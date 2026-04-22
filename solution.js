// 1. Update text of #title-text
function updateTitle() {
    const el = document.getElementById('title-text');
    el.innerText = "Project Complete";
}

// 2. Arrow function getSquareArea
const getSquareArea = (side) => {
    return side * side;
};

// 3. Apply border to #border-box
function applyBorder() {
    const el = document.getElementById('border-box');
    el.style.border = "5px dashed purple";
}

// 4. Object company
function getCompanyCity() {
    const company = {
        address: {
            city: "New York"
        }
    };
    return company.address.city;
}

// 5. Hide #warning-box
function removeWarning() {
    const el = document.getElementById('warning-box');
    el.style.display = "none";
}

// 6. Create <span> and append to #span-container
function addSpan() {
    const container = document.getElementById('span-container');
    const newSpan = document.createElement('span');
    newSpan.innerText = "New Child";
    container.appendChild(newSpan);
}

// 7. Add box-shadow to #shadow-box
function addShadow() {
    const el = document.getElementById('shadow-box');
    el.style.boxShadow = "10px 10px 5px grey";
}

// 8. Arrow function sayHello
const sayHello = (name) => {
    return `Welcome, ${name}!`;
};

// 9. Change text color of #green-text
function paintItGreen() {
    const el = document.getElementById('green-text');
    el.style.color = "green";
}

// 10. Calculator object
const calculator = {
    double: (n) => n * 2
};

// 11. Change font-weight of #bold-text
function makeBold() {
    const el = document.getElementById('bold-text');
    el.style.fontWeight = "bold";
}

// 12. Count <li> in #item-list
function countItems() {
    const list = document.getElementById('item-list');
    return list.getElementsByTagName('li').length;
}

// 13. Update #profile-img src
function updateImage() {
    const img = document.getElementById('profile-img');
    img.src = "https://via.placeholder.com/50";
}

// 14. Arrow function getLen
const getLen = (str) => str.length;

// 15. Playlist object with array
function getPlaylistFirst() {
    const playlist = {
        songs: ["Song A", "Song B"]
    };
    return playlist.songs[0];
}

// 16. Clear #clear-me innerHTML
function selectAndClear() {
    const el = document.getElementById('clear-me');
    el.innerHTML = "";
}

// 17. Resize #style-box
function styleBox() {
    const el = document.getElementById('style-box');
    el.style.width = "200px";
    el.style.height = "50px";
}

// 18. Arrow function isPositive
const isPositive = (n) => n > 0;

// 19. Change opacity of #ghost-box
function makeGhost() {
    const el = document.getElementById('ghost-box');
    el.style.opacity = "0.2";
}

// 20. Car object deletion
function deleteCarPrice() {
    const car = { price: 100, brand: "Tesla" };
    delete car.price;
    return car;
}

// 21. Add class "yellow-bg" to #highlight-me
function highlight() {
    const el = document.getElementById('highlight-me');
    el.classList.add('yellow-bg');
}

// 22. Arrow function roundNum
const roundNum = () => Math.round(4.7);

// 23. Color parent of #child-node
function colorParent() {
    const child = document.getElementById('child-node');
    child.parentNode.style.backgroundColor = "pink";
}

// 24. Set innerHTML of #html-box
function addHTML() {
    const el = document.getElementById('html-box');
    el.innerHTML = "<em>Italic</em>";
}

// 25. Settings object logic
function getThemeStatus() {
    const settings = { theme: "dark" };
    return `Theme is ${settings.theme}`;
}