import { readFile } from 'node:fs/promises'
import { join } from 'node:path'

const input = await readFile(join(import.meta.dirname, 'input.txt'), 'utf-8')
const steps = input.split(', ') 

function calcDistance(steps: string[]) {
  type Direction = 'U' | 'R' | 'D' | 'L'
  let current = 'U' as Direction
  let point = { x: 0, y: 0 }

  for (const step of steps) {
    const direction = step[0]
    const times = Number(step.slice(1))

    switch (current) {
      case 'U': {
        if (direction === 'R') {
          point.x += times!
          current = 'R'
        } else {
          point.x -= times!
          current = 'L'
        }
        break
      };
      case 'R': {
        if (direction === 'R') {
          point.y -= times!
          current = 'D'
        } else {
          point.y += times!
          current = 'U'
        }
        break
      };
      case 'D': {
        if (direction === 'R') { 
          point.x -= times!
          current = 'L'
        } else {
          point.x += times!
          current = 'R'
        }
        break
      };
      case 'L': {
        if (direction === 'R') {
          point.y += times!
          current = 'U'
        } else {
          point.y -= times!
          current = 'D'
        }
        break
      };
      default: 0;
    }
  }

  return point.x + point.y * -1
}

console.log(calcDistance(steps))

