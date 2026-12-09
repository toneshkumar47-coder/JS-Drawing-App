# Ex07 Smiley Drawing using HTML5 Canvas
## Date:19-11-2026
## AIM:
To design a web application to draw a smiley face using HTML5 Canvas and JavaScript.
## DESIGN STEPS:
### Step 1:
Create an HTML5 web page with a Canvas element for drawing the smiley face.

### Step 2:
Set the width and height of the Canvas and define its drawing area.

### Step 3:
Use JavaScript to obtain the Canvas context and draw the circular face using the arc() method.

### Step 4:
Use different colors and drawing methods to create the face, eyes, nose and smiling mouth.

### Step 5:
Use CSS to create an attractive webpage and properly align the Canvas.

### Step 6:
Validate the HTML and CSS code and execute the web application in Localhost.

## PROGRAM
```

<!DOCTYPE html>
<html>
<head>
    <title>Drawing Application</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>

    <div class="container">
        <h1>My Drawing Application</h1>

        <div class="toolbar">

            <label>Select Shape:</label>
            <select id="shape">
                <option value="line">Line</option>
                <option value="rectangle">Rectangle</option>
                <option value="circle">Circle</option>
            </select>

            <label>Color:</label>
            <input type="color" id="color" value="#000000">

            <label>Line Width:</label>
            <input type="range" id="width"
                   min="1" max="20" value="3">

            <button id="erase">Erase</button>
            <button id="clear">Clear Canvas</button>

        </div>

        <canvas id="canvas" width="800" height="450"></canvas>
    </div>

    <script src="script.js"></script>

</body>
</html>

```

## OUTPUT

<img width="800" height="500" alt="exp7" src="https://github.com/user-attachments/assets/d2b96e1a-6b66-420f-b55f-3307742cdb91" />


## RESULT
Thus the program for creating Smiley using HTML5 Canvas graphics is successfully executed.
