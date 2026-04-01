console.log("Script Started")

function start() {
    console.log("click");
    console.log(Math.random() * window.innerWidth);
    makeCircle();
}

function makeCircle() {
    // make a div for circle
    let circle = document.createElement("div");

    // set text & styles
    circle.innerText = "1";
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

}


function getRandomX() {
    let randX = Math.random() * (window.innerWidth - 100);
    return randX;
}



function getRandomY() {
    let randY = Math.random() * (window.innerHeight - 100);
    return randY;
}