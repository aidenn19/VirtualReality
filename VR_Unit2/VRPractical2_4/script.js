let rnd = (low, high) => Math.random() * (high - low) + low;
let scene;
let rocketTemplate;
let rockets = [];
let ufos = [];

class Rocket{
  constructor(x, y, z){
    this.x = x;
    this.y = y;
    this.z = z;
    this.dy = rnd(0.03, 0.12);

    this.obj = rocketTemplate.cloneNode(true);
    this.obj.removeAttribute("id");
    this.obj.setAttribute("visible", true);
    this.obj.setAttribute("position", {x: this.x, y: this.y, z: this.z});
    scene.append(this.obj);
  }

  launch(){
    this.y += this.dy;
    this.obj.setAttribute("position", {x: this.x, y: this.y, z: this.z});
  }
}

class UFO{
  constructor(x, y, z){
    this.x = x;
    this.y = y;
    this.z = z;
    this.dy = rnd(0.02, 0.08);

    this.obj = document.createElement("a-entity");

    let saucer = document.createElement("a-cylinder");
    saucer.setAttribute("radius", "1.5");
    saucer.setAttribute("height", "0.3");
    saucer.setAttribute("position", "0 0.2 0");
    saucer.setAttribute("color", "silver");

    let dome = document.createElement("a-sphere");
    dome.setAttribute("radius", "0.7");
    dome.setAttribute("scale", "1 0.5 1");
    dome.setAttribute("position", "0 0.5 0");
    dome.setAttribute("color", "green");

    this.obj.append(saucer);
    this.obj.append(dome);
    this.obj.setAttribute("position", {x: this.x, y: this.y, z: this.z});
    scene.append(this.obj);
  }

  invade(){
    if(this.y > 0){
      this.y -= this.dy;
      if(this.y < 0){
        this.y = 0;
      }
      this.obj.setAttribute("position", {x: this.x, y: this.y, z: this.z});
    }
  }
}

window.addEventListener("DOMContentLoaded", function() {
  scene = document.querySelector("a-scene");
  rocketTemplate = document.querySelector("#rocketTemplate");
  rocketTemplate.setAttribute("visible", false);

  for(let i = 0; i < 100; i++){
    rockets.push(new Rocket(rnd(-20, 20), rnd(-10, -1), rnd(-20, 20)));
  }

  for(let i = 0; i < 20; i++){
    ufos.push(new UFO(rnd(-20, 20), rnd(10, 25), rnd(-20, 20)));
  }

  loop();
});

function loop(){
  for(let rocket of rockets){
    rocket.launch();
  }

  for(let ufo of ufos){
    ufo.invade();
  }

  window.requestAnimationFrame(loop);
}
