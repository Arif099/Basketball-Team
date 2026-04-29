// run `node index.js` in the terminal

// don't remove this line if are using prompt
const prompt = require('prompt-sync')();

class Team {
  constructor(name, members) {
    this.name = name;
    this.members = [];
  }

  addMembers(memberName) {
    this.members.push(memberName);
    console.log(`Member ${memberName} has joined team ${this.name}.`);
  }
}

const basketballTeam = new Team('Poop Stars');

console.log(`Team Name: ${basketballTeam.name}`);
console.log(`Team Members: ${basketballTeam.members}`);

basketballTeam.addMembers('Arif');
basketballTeam.addMembers('Curry');

console.log(`Team Members: ${basketballTeam.members}`);

// My own codes↓ //
// class Team {
//   constructor(name, members) {
//     this.name = name;
//     this.members = [members];
//   }

//   addMembers(memberName) {
//     this.members.push(memberName);
//     console.log(`Member ${memberName} has joined team ${this.name}.`);
//   }
// }

// const basketballTeam = new Team('Poop Stars', 'Arif');

// console.log(`Team Name: ${basketballTeam.name}`);
// console.log(`Team Members: ${basketballTeam.members}`);

// basketballTeam.addMembers('Jordan');
// basketballTeam.addMembers('Curry');

// console.log(`Team Members: ${basketballTeam.members}`);
