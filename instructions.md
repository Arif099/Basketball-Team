**Objective:** Create a simple program that defines a `Team` class with properties and a method. The `Team` class will have two properties: `name` and `members` (an array). It will also have a method called `addMember` which accepts a member's name as an argument and adds it to the members array.

## Steps
1. Define the `Team` class with properties: `name` and `members`.
```javascript
class Team {
  constructor(name) {
    this.name = name;
    this.members = [];
  }
}
```

2. Add an `addMember` method inside the `Team` class, which accepts a member's name as a parameter and adds it to the members array.
```javascript
  addMember(memberName) {
    this.members.push(memberName);
    console.log(`Member ${memberName} has joined team ${this.name}.`);
  }
```

3. Create an instance of the `Team` class by initializing it with sample data.
```javascript
const basketballTeam = new Team('Hoop Stars');
```

4. Use `console.log` to output the `name` and `members` of `basketballTeam` using template literals.
```javascript
console.log(`Team Name: ${basketballTeam.name}`);
console.log(`Team Members: ${basketballTeam.members}`);
```

5. Call the `addMember` method on the `basketballTeam` object with a member's name to add.
```javascript
basketballTeam.addMember('John');
basketballTeam.addMember('Jane');
```

6. Run the code and examine the output.
```
Team Name: Hoop Stars
Team Members: 
Member John has joined team Hoop Stars.
Member Jane has joined team Hoop Stars.
```

<details>
<summary>Full Code</summary>

```javascript
class Team {
  constructor(name) {
    this.name = name;
    this.members = [];
  }

  addMember(memberName) {
    this.members.push(memberName);
    console.log(`Member ${memberName} has joined team ${this.name}.`);
  }
}

const basketballTeam = new Team('Hoop Stars');

console.log(`Team Name: ${basketballTeam.name}`);
console.log(`Team Members: ${basketballTeam.members}`);

basketballTeam.addMember('John');
basketballTeam.addMember('Jane');
```
</details>