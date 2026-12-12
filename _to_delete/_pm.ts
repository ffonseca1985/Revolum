import { distanceDeg, fromLatLon, IDENTITY, towards, walk, scenery } from "../apps/web/lib/screens/planet/planet-math.ts";
const t = fromLatLon(-20, 140);
console.log("towards", distanceDeg(towards(walk(IDENTITY, 1, 1), t, 1), t).toFixed(4));
console.log("step", distanceDeg(walk(IDENTITY, 1, 0), fromLatLon(55, 0)).toFixed(3));
console.log("scenery", scenery([fromLatLon(63,0)]).length);
