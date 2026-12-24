const canvas = document.getElementById("sky"); // Get the canvas element from the HTML document
const ctx = canvas.getContext("2d"); // Get the 2D rendering context for the canvas

canvas.width = window.innerWidth; // Set the canvas width to the width of the window
canvas.height = window.innerHeight; // Set the canvas height to the height of the window

const stars = []; // Create an empty array to hold the star objects
ctx.fillStyle = "white"; // Set the fill color to white for drawing the stars
for (let i=0; i<500; i++) {  // Loop to create 500 stars
    stars.push({ // Push a new star object into the stars array
        x: Math.random() * canvas.width, // Random x position within the canvas width
        y: Math.random() * canvas.height * 2 / 3, // Random y position within the top two-thirds of the canvas height
        size: Math.random() * 2 + 1, // Random size between 1 and 3 pixels
        phase: Math.random() * Math.PI * 2 // Random phase shift for each star so they all twinkle at different times
    })
}
const cell = 12;    
const centerX = canvas.width / 2;      
const treeTop = canvas.height * 0.2; 
const treeRows = 30; // Number of rows for the tree
let time = 0; // Make a time variable to control the twinkling effect of the stars
let growth = 0;
let lightLevel = 0;
let presentLevel = 0;
const reindeer = [
  "     #  # # ",
  "     ## ##  ",
  "      ###   ",
  "      ####  ",
  "      ####o ",
  "      ###   ",
  "#########   ",
  " ########   ",
  " ########   ",
  " ##    ##   ",
  " #      #   ",
  " #      #   "
];
let reindeerLevel = 0;
let messageLevel = 0;
const presents = [
  { x: -16, width: 7, height: 4, color: "crimson" },
  { x: -7, width: 5, height: 3, color: "royalblue" },
  { x: 3, width: 5, height: 5, color: "mediumseagreen" },
  { x: 10, width: 7, height: 3, color: "purple" }
];
const colors = ["red", "blue", "orange", "yellow", "white"];
const lights = [];
for (let i = 0; i < 40; i++){
    const row = Math.floor(Math.random() * treeRows)
    const rowWidth = 1 + 2 * row
    const col = Math.floor(Math.random() * rowWidth)
    const color = Math.floor(Math.random() * colors.length)
    lights.push({
        x: col,
        y: row,
        color: colors [color],
        phase: Math.random() * Math.PI * 2,
    })
}
console.log(lights);
function draw() { // Define the draw function to render the stars on the canvas
    // The Stars
    time += 0.05; // Increment for the dimming and brightening of the stars
    ctx.fillStyle = "black"; // Set the fill color to black for the background
    ctx.fillRect(0, 0, canvas.width, canvas.height); // Fill the entire canvas with black to clear the previous frame
    ctx.fillStyle = "white"; // Set the fill color to white for drawing the stars
    for (const star of stars) { // Loop through each star in the stars array
        ctx.globalAlpha = Math.sin(time + star.phase) * 0.5 + 0.5; // Set a transparency for each star with a sine wave to create a twinkling effect with slowly brightening and dimming
        ctx.fillRect(star.x, star.y, star.size, star.size); // Draw the star as a filled rectangle at its x and y position with its size
        ctx.globalAlpha = 1; // Reset the transparency back to fully opaque for the next star
    }
    // The Tree   
    ctx.font = cell + "px monospace"; // Sets the font size and family for drawing the tree
    ctx.fillStyle = "green"; // Color for the tree
    const startRow = Math.floor((1-growth) * treeRows)
    for (let row = startRow; row < treeRows; row++) {  // Rows of the tree
        const y = treeTop + row * cell; // Calculates the y position for each row
        const rowWidth = 1 + 2 * row; // Calculate the width of the row based on the row number
        const rowStart = centerX - (rowWidth / 2) * cell; // Calculate the starting x position for the row based on the center of the canvas and the row width
        for (let i = 0; i < rowWidth; i++) {   // Loop through each column in the row
            ctx.fillText("*", rowStart + i * cell, y); // Draw the tree character at the calculated x and y position for each column in the row
        }
    }    
    ctx.fillStyle = "saddleBrown"; // Color for the tree trunk
    const trunkHeight = 4; // Height of the tree trunk in rows
    const trunkWidth = 3; // Width of the tree trunk in columns
    const trunkStartX = centerX - (trunkWidth / 2) * cell; // Calculate the starting x position for the trunk based on the center of the canvas and the trunk width
    const trunkStartY = treeTop + treeRows * cell; // Calculate the starting y position for the trunk based on the top of the tree and the number of rows
    for (let row = 0; row < trunkHeight; row++){
        const y = trunkStartY + row * cell; // Calculates y position for each row
        for (let i = 0; i < trunkWidth; i++){
            ctx.fillText ("#", trunkStartX + i * cell, y);
        }
    }
    for (const present of presents){
        ctx.globalAlpha = presentLevel;
        const presentStartX = centerX + present.x * cell;
        const presentStartY = trunkStartY + trunkHeight * cell - present.height * cell;
        for (let row = 0; row < present.height; row++){
            const y = presentStartY + row * cell;
            for (let i = 0; i < present.width; i++){
                if (i === Math.floor(present.width / 2)){
                        ctx.fillStyle = "gold";
                    } else {
                        ctx.fillStyle = present.color;
                    }
                    ctx.fillText("#", presentStartX + i * cell, y);
                } 
        }
    }
    ctx.globalAlpha = 1;
    // The lights
    for (const light of lights){
        const rowWidth = 1 + 2 * light.y;
        const y = treeTop + light.y * cell;
        const rowStart = centerX - (rowWidth / 2) * cell;
        if (light.y >= startRow){
            ctx.fillStyle = light.color; //Select a colour from the list
            ctx.globalAlpha = (Math.sin(time + light.phase) * 0.5 + 0.5) * lightLevel;
            ctx.fillText("●",rowStart + light.x * cell, y);
            ctx.globalAlpha = 1;
        }
    }
    // The reindeer
ctx.globalAlpha = reindeerLevel;
ctx.fillStyle = "brown";
const deerStartX = centerX - 42 * cell;
const deerStartY = trunkStartY + trunkHeight * cell - reindeer.length * cell;
for (let row = 0; row < reindeer.length; row++){
    const line = reindeer[row];
    for (let i = 0; i < line.length; i++){
        ctx.fillText(line[i], deerStartX + i * cell, deerStartY + row * cell);
    }
}
ctx.globalAlpha = 1;
    //The star
    if (growth === 1){
        ctx.textAlign = "center";   // x is now the middle of the text
        ctx.shadowColor = "gold";
        ctx.shadowBlur = Math.sin(time) * 10 + 20; // a soft glow
        ctx.font = cell * 5 + "px monospace"; 
        ctx.fillStyle = "gold";
        ctx.fillText("★", centerX, treeTop);
        ctx.textAlign = "left";
        ctx.shadowBlur = "0";
    }
    // The message
    if (growth === 1 && lightLevel === 1 && presentLevel === 1 && reindeerLevel === 1){
        messageLevel += 0.01;
    } else {
        messageLevel -= 0.01;
    }
    messageLevel = Math.min(messageLevel, 1);
    messageLevel = Math.max(messageLevel, 0);

// The instructions
    ctx.globalAlpha = 1 - messageLevel;
    ctx.textAlign = "center";
    ctx.font = "18px Georgia";
    ctx.fillStyle = "white";
    ctx.fillText("✋ grow the tree   ☝️ lights   ✌️ presents   3 fingers: reindeer   ✊ start over", centerX, canvas.height - 30);
    ctx.globalAlpha = messageLevel;
    ctx.fillText("Merry Christmas /(^.^)\\ ", centerX, canvas.height * 0.08);
    ctx.textAlign = "left";
    ctx.globalAlpha = 1;
    requestAnimationFrame(draw);    
}
draw();