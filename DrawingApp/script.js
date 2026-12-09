
const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

const shape = document.getElementById("shape");
const color = document.getElementById("color");
const width = document.getElementById("width");

const eraseBtn = document.getElementById("erase");
const clearBtn = document.getElementById("clear");

let drawing = false;
let startX, startY;
let snapshot;
let erasing = false;

// Get mouse position
function getPosition(e) {
    const rect = canvas.getBoundingClientRect();

    return {
        x: (e.clientX - rect.left) * canvas.width / rect.width,
        y: (e.clientY - rect.top) * canvas.height / rect.height
    };
}

// Start drawing
canvas.addEventListener("pointerdown", function(e) {
    drawing = true;

    const pos = getPosition(e);

    startX = pos.x;
    startY = pos.y;

    snapshot = ctx.getImageData(
        0, 0, canvas.width, canvas.height
    );

    canvas.setPointerCapture(e.pointerId);

    ctx.beginPath();
    ctx.moveTo(startX, startY);
});

// Draw shapes
canvas.addEventListener("pointermove", function(e) {
    if (!drawing) return;

    const pos = getPosition(e);

    ctx.putImageData(snapshot, 0, 0);

    ctx.strokeStyle = erasing ? "#ffffff" : color.value;
    ctx.lineWidth = erasing ? 20 : width.value;
    ctx.lineCap = "round";

    if (shape.value === "line" && !erasing) {
        ctx.beginPath();
        ctx.moveTo(startX, startY);
        ctx.lineTo(pos.x, pos.y);
        ctx.stroke();
    }

    else if (shape.value === "rectangle" && !erasing) {
        ctx.strokeRect(
            startX,
            startY,
            pos.x - startX,
            pos.y - startY
        );
    }

    else if (shape.value === "circle" && !erasing) {
        let radius = Math.sqrt(
            Math.pow(pos.x - startX, 2) +
            Math.pow(pos.y - startY, 2)
        );

        ctx.beginPath();
        ctx.arc(startX, startY, radius, 0, Math.PI * 2);
        ctx.stroke();
    }

    else if (erasing) {
        ctx.beginPath();
        ctx.arc(pos.x, pos.y, 10, 0, Math.PI * 2);
        ctx.fillStyle = "#ffffff";
        ctx.fill();
    }
});

// Stop drawing
function stopDrawing() {
    drawing = false;
}

canvas.addEventListener("pointerup", stopDrawing);
canvas.addEventListener("pointercancel", stopDrawing);

// Eraser button
eraseBtn.addEventListener("click", function() {
    erasing = !erasing;
    eraseBtn.textContent = erasing ? "Stop Erasing" : "Erase";
});

// Clear canvas
clearBtn.addEventListener("click", function() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
});
