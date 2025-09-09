<!DOCTYPE html>

<html>

<head>

  <title>JavaScript Example</title>

</head>

<body>

  <h1 id="heading">Hello, Welcome!</h1>

  <button onclick="changeText()">Click Me</button>

  <script>

    function changeText() {

      document.getElementById("heading").innerHTML = "You clicked the button 🎉";

    }

  </script>

</body>

</html>