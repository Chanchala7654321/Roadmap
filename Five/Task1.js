let body = document.body;
let div = document.createElement("div");
div.id = "div1";
div.style.backgroundImage = "url('https://img.freepik.com/free-photo/flat-lay-notebook-with-list-desk_23-2148938724.jpg?w=1380&t=st=1705589139~exp=1705589739~hmac=bf9e192e8095ceb6b0a426d7b81a0d08eae620dade1c54099a7304bc0510370a')";
div.style.width = "60vw";
div.style.height = "97vh";
div.style.backgroundSize = "cover";

let h1 = document.createElement("h1");
h1.id = "h1";
h1.innerText = "TO DO LIST";
h1.style.color = "white";
h1.style.fontSize = "4em";
// h1.style.marginBottom = "1em";

let p1 = document.createElement("p");
p1.id = "firstp";
p1.innerText = "Each day I will accomplish one thing on my todo list.";
p1.style.color = "black";

let p2 = document.createElement("p");
p2.id = "secondp";
p2.innerText = "Read a book";
p2.style.color = "black";

let p3 = document.createElement("p");
p3.id = "thirdp";
p3.innerText = "I don't think that the human race will survive the next thousand years, unless we spread into space. There are too many accidents that can befall life on a single planet. But I'm an optimist. We will reach out to the stars.";
p3.style.color = "black";
p3.style.padding = "0 10em 0 10em";

let button = document.createElement("button");
button.innerText = "Start";
button.style.width = "8em";
button.style.height = "2.5em";

let a = document.createElement("a");
a.innerText = "Don't skip introduction";
a.style.textDecoration = "underline";
a.style.color = "black";

div.appendChild(h1);
div.appendChild(p1);
div.appendChild(p2);
div.appendChild(p3);
div.appendChild(button);
div.appendChild(a);
body.appendChild(div);
