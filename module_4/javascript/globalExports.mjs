//File for imports that is needed multiple places, to avoid importing through other files.

//Might make for slightly less readable code, but it'll be cleaner and perform better.

import * as readlinePromises from "node:readline/promises";
const rl = readlinePromises.createInterface({
  input: process.stdin,
  output: process.stdout
});


export {
  rl
}