<button onclick="myFunction()">my first button</button>
​
<p id="demo"></p>
​
<script>
function myFunction() {
  let txt;
  if (confirm("Click Okay to be stupid")) {
    txt = "You fell for it haha";
  } else {
    txt = "You are easily foolable";
  }
  document.getElementById("demo").innerHTML = txt;
}
