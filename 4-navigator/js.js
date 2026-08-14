const addressLat = 40;
const addressLong = 65;
const positionLat = 10;
const positionLong = 15;

let dist = ((addressLat - positionLat) ** 2 + (addressLong - positionLong) ** 2) ** 0.5

console.log(dist);