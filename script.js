console.log("Script Started")

// var to track current number
let currentNum = 1;
let level = 1;



function start() {
    console.log("click");
    console.log(Math.random() * window.innerWidth);
    startLevel1();
}

function startLevel1() {
    currentNum = 1;
    level - 1;
    setTimeout(makeCircle, 500, 1);
    setTimeout(makeCircle, 1000, 2);
    setTimeout(makeCircle, 1500, 3);
}

function startLevel2() {
    currentNum = 1;
    level = 2;
    setTimeout(makeCircle, 500, 1);
    setTimeout(makeCircle, 1000, 2);
    setTimeout(makeCircle, 1500, 3);
    setTimeout(makeCircle, 2000, 4);
    setTimeout(makeCircle, 2500, 5);
}

function startLevel3() {
    currentNum = 1;
    level = 3;
    setTimeout(makeCircle, 500, 1);
    setTimeout(makeCircle, 1000, 2);
    setTimeout(makeCircle, 1500, 3);
    setTimeout(makeCircle, 2000, 4);
    setTimeout(makeCircle, 2500, 5);
    setTimeout(makeCircle, 3000, 6);
    setTimeout(makeCircle, 3500, 7);
}




function makeCircle(num) {
    // make a div for circle
    let circle = document.createElement("div");

    // set text & styles
    circle.innerText = num;
    circle.style.width = "70px";
    circle.style.height = "70px";
    circle.style.backgroundColor = "rgb(251, 156, 208)";
    circle.style.borderRadius = "100px";
    circle.style.textAlign = "center";
    circle.style.alignContent = "center";
    circle.style.color = "rgb(255, 255, 255)";
    circle.style.fontSize = "50px"
    // position cirlce randomly with absolute
    circle.style.position = "absolute";
    circle.style.left = getRandomX() + "px";
    circle.style.bottom = getRandomY() + "px";

    // add to page
    document.body.appendChild(circle);

    //Make it clickable
    circle.addEventListener("click", checkForRemove)


}


function getRandomX() {
    let randX = Math.random() * (window.innerWidth - 100);
    return randX;
}



function getRandomY() {
    let randY = Math.random() * (window.innerHeight - 100);
    return randY;
}


function checkForRemove(event){
    let circle = event.target;
     console.log(circle.innerText);
     if (circle.innerText == currentNum) {
        circle.remove();
        currentNum++;
        if (currentNum == 4 && level ==1) {
            startLevel2();
        }
        else if (currentNum == 6 && level ==2) {
            startLevel3();
        }
     }
     
}