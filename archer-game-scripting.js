<DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">

// --- Load archer image ---
const archerImg = new Image();
archerImg.src = "archer.jpg"; // image file

// --- Archer position and size ---
const archer = {
  x: 0,           // left edge
  y: 200,         // vertical position (can adjust dynamically)
  width: 100,
  height: 100
};

// --- Function to create a new arrow ---
function createArrow() {
  return {
    ...Arrow, 
    x: archer.x + archer.width,
    y: archer.y + archer.height / 2,
    distanceTravelled: 0
  };
}

// --- Array to store arrows ---
let arrows = [];

// --- Autofire timing ---
const autofireDelay = 2000; // 2 seconds
let lastArrowFallTime = Date.now(); // timestamp of last arrow fall

// --- Update arrow physics ---
function updateArrow(arrow) {
  arrow.x += arrow.vx;
  arrow.y += arrow.vy;
  arrow.vy += arrow.gravity;
  arrow.distanceTravelled += arrow.vx;

  // Remove arrow if it goes out of range or falls below canvas
  if (arrow.distanceTravelled >= arrow.range || arrow.y > canvas.height) {
    lastArrowFallTime = Date.now(); // record when it fell
    const index = arrows.indexOf(arrow);
    if (index > -1) arrows.splice(index, 1); // remove it
  }
}



// --- Draw arrow ---
function drawArrow(ctx, arrow) {
  ctx.save();
  ctx.translate(arrow.x + arrow.width / 2, arrow.y + arrow.height / 2);
  const angle = Math.atan2(arrow.vy, arrow.vx); // angle based on velocity, Math.atan2 for correct quadrant, quadrant is a mathematical term for the four sections of a coordinate plane
  ctx.rotate(angle);

  // draw shaft
  ctx.fillStyle = "brown";
  ctx.fillRect(-arrow.width/2, -arrow.height/2, arrow.width, arrow.height);

  // arrowhead
  ctx.fillStyle = "gray";
  ctx.beginPath();
  ctx.moveTo(arrow.width/2, 0);
  ctx.lineTo(arrow.width/2 + 10, -arrow.height);
  ctx.lineTo(arrow.width/2 + 10, arrow.height);
  ctx.closePath();
  ctx.fill();

  ctx.restore();
}

this.collidesWith = function(other) {
</canvas>
</script>