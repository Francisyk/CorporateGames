const uselessObjects = [
  "A broken pen",
  "An empty box",
  "A shoelace without its pair",
  "A cracked mug",
  "A pen with no ink",
  "A phone charger that doesn't work",
  "A single sock",
  "A remote control with no batteries",
  "A bent paper clip",
  "A scratched CD",
  "A key with no lock",
  "A calendar from last year",
  "A blurry photo",
  "A button without a shirt",
  "A ruler with no numbers",
  "A bottle with no cap",
  "A spoon with a hole",
  "A notebook with blank pages only",
  "A pair of glasses with no lenses",
  "A map of a place that doesn't exist",
  "A watch stuck at 12:00",
  "A puzzle missing one piece",
  "A keyboard with one key missing",
  "A mouse without a cursor",
  "A candle that smells like nothing",
  "A book written in an unknown language",
  "A chair with one leg shorter",
  "A mirror that is always dirty",
  "A door handle not attached to a door",
  "A coin from a fictional country",
  "A battery that is always at 1%",
  "A flashlight with no light",
  "A backpack with no zipper",
  "A frame with no picture",
  "A ladder too short",
  "A compass that always points south",
  "A pair of headphones with sound only on one side",
  "A pencil sharpener with no blade",
  "A rubber duck that sinks",
  "A pillow made of rocks",
  "A USB drive with nothing inside",
  "A calculator missing the plus button",
  "A pen that writes invisible ink",
  "A fan that only blows hot air",
  "A clock with no hands",
  "A coffee cup with a crack at the bottom",
  "A bookmark with no book",
  "A shoe with no sole",
  "A hat that doesn't fit any head",
  "A light switch that does nothing",
  "A bell that makes no sound",
  "A radio that only plays static",
  "A stapler with no staples",
  "A notebook with glued pages",
  "A straw with no hole"
];

function generateObject() {
  const index = Math.floor(Math.random() * uselessObjects.length);
  const randomObject = uselessObjects[index];

  const objectElement = document.getElementById("random-object");
  objectElement.textContent = randomObject;

  objectElement.style.animation = "none";
  objectElement.offsetHeight;
  objectElement.style.animation = "fadeIn 0.4s ease";
}

function goHome() {
  window.location.href = "index.html";
}
