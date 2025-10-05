window.onload = function () {
  let parent = document.getElementById("drag");
  let frag = document.createDocumentFragment();
  let children = Array.from(parent.children); // live collection ko array me convert

  while (children.length) {
    let randIndex = Math.floor(Math.random() * children.length);
    frag.appendChild(children[randIndex]);
    children.splice(randIndex, 1);
  }

  parent.appendChild(frag);
};

// Drag start
function drag(event) {
  event.dataTransfer.setData("text", event.target.id);
}

// Drag over
function dropOver(event) {
  event.preventDefault();
}

// Drop
function drop(event) {
  event.preventDefault();
  let data = event.dataTransfer.getData("text");
  let dragged = document.getElementById(data);

  let dropTarget = event.target.closest(".dropbox");
  if (dropTarget && !dropTarget.hasChildNodes()) {
    // ek hi image ek box me
    dropTarget.appendChild(dragged);
  }
}
