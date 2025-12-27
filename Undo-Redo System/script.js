const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

let drawing = false;
let undoList = [];
let redoList = [];

function resizeCanvas() {
    const container = canvas.parentElement;
    const maxWidth = container.clientWidth - 20;
    const aspectRatio = 1200 / 700;
    
    if (window.innerWidth <= 576) {
        canvas.style.width = maxWidth + 'px';
        canvas.style.height = (maxWidth / aspectRatio) + 'px';
    } else if (window.innerWidth <= 992) {
        const width = Math.min(maxWidth, 800);
        canvas.style.width = width + 'px';
        canvas.style.height = (width / aspectRatio) + 'px';
    } else {
        canvas.style.width = '1200px';
        canvas.style.height = '700px';
    }
}

window.addEventListener('resize', resizeCanvas);
window.addEventListener('load', resizeCanvas);

undoList.push(canvas.toDataURL());

canvas.addEventListener("mousedown", function(e) {
    drawing = true;
    ctx.beginPath();
    ctx.moveTo(e.offsetX, e.offsetY);
});

canvas.addEventListener("mouseup", function() {
    drawing = false;
    ctx.closePath();
    undoList.push(canvas.toDataURL());
    redoList = [];
});

canvas.addEventListener("mousemove", function(e) {
    if (drawing) {
        ctx.lineWidth = 3;
        ctx.lineCap = "round";
        ctx.strokeStyle = "black";
        ctx.lineTo(e.offsetX, e.offsetY);
        ctx.stroke();
    }
});

canvas.addEventListener("touchstart", function(e) {
    e.preventDefault();
    const touch = e.touches[0];
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    const x = (touch.clientX - rect.left) * scaleX;
    const y = (touch.clientY - rect.top) * scaleY;
    
    drawing = true;
    ctx.beginPath();
    ctx.moveTo(x, y);
});

canvas.addEventListener("touchend", function(e) {
    e.preventDefault();
    drawing = false;
    ctx.closePath();
    undoList.push(canvas.toDataURL());
    redoList = [];
});

canvas.addEventListener("touchmove", function(e) {
    e.preventDefault();
    if (drawing) {
        const touch = e.touches[0];
        const rect = canvas.getBoundingClientRect();
        const scaleX = canvas.width / rect.width;
        const scaleY = canvas.height / rect.height;
        const x = (touch.clientX - rect.left) * scaleX;
        const y = (touch.clientY - rect.top) * scaleY;
        
        ctx.lineWidth = 3;
        ctx.lineCap = "round";
        ctx.strokeStyle = "black";
        ctx.lineTo(x, y);
        ctx.stroke();
    }
});

document.getElementById("undo").onclick = function() {
    if (undoList.length > 1) {
        redoList.push(undoList.pop());
        let prev = undoList[undoList.length - 1];
        restore(prev);
    }
};

document.getElementById("redo").onclick = function() {
    if (redoList.length > 0) {
        let next = redoList.pop();
        undoList.push(next);
        restore(next);
    }
};

document.getElementById("clear").onclick = function() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    undoList = [canvas.toDataURL()];
    redoList = [];
};

function restore(data) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    let img = new Image();
    img.src = data;
    img.onload = function() {
        ctx.drawImage(img, 0, 0);
    };
}
