const colors = [
  "bg-red-500",
  "bg-blue-500",
  "bg-green-500",
  "bg-yellow-500",
  "bg-purple-500",
  "bg-pink-500"
];

let index = 0;

function changeBg() {
  const box = document.getElementById("box");

  // remove all bg classes
  colors.forEach(color => box.classList.remove(color));

  // add new bg class
  index = (index + 1) % colors.length;
  box.classList.add(colors[index]);
}
const gradients = [
  "bg-gradient-to-r from-red-500 to-yellow-500",
  "bg-gradient-to-r from-blue-500 to-purple-500",
  "bg-gradient-to-r from-green-500 to-teal-500"
];

let g = 0;
const box = document.getElementById("box");

function changeGradient() {
  gradients.forEach(gr =>
    gr.split(" ").forEach(cls => box.classList.remove(cls))
  );

  gradients[g].split(" ").forEach(cls => box.classList.add(cls));
  g = (g + 1) % gradients.length;
}
