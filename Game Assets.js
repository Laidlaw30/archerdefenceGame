// Define Archer properties
const Archer = {
    name: "Archer",
    type: "Ranged",
    health: 75,
    basicAttack: 15,        // fixed property name (no space)
    defense: 5,
    speed: 12,
    range: 10,
    abilities: [],
    description: "A simple stick figure archer with a bow and arrow.",
}

// Define Arrow template
const Arrow = {
   name: "Arrow",
  type: "Projectile",
  damage: 15,
  speed: 3,          // initial horizontal speed (pixels per frame)
  range: 1200,      // maximum distance arrow can travel
  width: 40,
  height: 5,
  distanceTravelled: 0, // track how far arrow has gone
  vx: 15,             // horizontal velocity 
  vy: -2,             // vertical velocity (negative to go up)
  gravity: 0.15        // pulls arrow down over time
};

//
