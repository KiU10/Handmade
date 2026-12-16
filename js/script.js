function myFunction() {
  let text;

  if (confirm("Click OK if you are stupid")) {
    text = "You fell for it haha";
  } else {
    text = "You are easily foolable";
  }

  document.getElementById("demo").innerHTML = text;
}

document
  .getElementById("button1")
  .addEventListener("click", myFunction);
