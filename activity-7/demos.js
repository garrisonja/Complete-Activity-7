

(function () {

  console.log("=== Activity 7: Array & Object Demonstrations ===\n");


  console.log("--- 1. Creating Arrays ---");


  var fruits = ["apple", "banana", "cherry"];
  console.log("Literal array:", fruits);

  // Array constructor
  var veggies = new Array("carrot", "broccoli", "spinach");
  console.log("Constructor array:", veggies);


  var nums = [];
  nums[0] = 10;
  nums[1] = 20;
  nums[2] = 30;
  console.log("Index-assigned array:", nums);
  console.log("");

  console.log("--- 2. Array Methods: push / pop / shift / unshift ---");

  var colors = ["red", "green", "blue"];
  console.log("Original:", colors);

  colors.push("yellow");
  console.log("After push('yellow'):", colors);

  var popped = colors.pop();
  console.log("After pop() — removed:", popped, "| array:", colors);

  var shifted = colors.shift();
  console.log("After shift() — removed:", shifted, "| array:", colors);

  colors.unshift("purple");
  console.log("After unshift('purple'):", colors);
  console.log("");

  console.log("--- 3. Array Iteration ---");

  var scores = [85, 92, 78, 95, 61];

  // Classic for loop
  console.log("for loop:");
  for (var i = 0; i < scores.length; i++) {
    console.log("  scores[" + i + "] =", scores[i]);
  }




  console.log("for...of:");
  for (var score of scores) {
    console.log("  score:", score);
  }

  // forEach
  console.log("forEach:");
  scores.forEach(function (val, idx) {
    console.log("  index " + idx + " →", val);
  });

  var doubled = scores.map(function (n) { return n * 2; });
  console.log("map (×2):", doubled);


  var passing = scores.filter(function (n) { return n >= 80; });
  console.log("filter (>=80):", passing);
  console.log("");

  console.log("--- 4. Creating Objects (literal notation) ---");

  var person = {
    name: "Alex",
    age: 28,
    city: "Chicago",
    isStudent: false
  };
  console.log("person object:", person);
  console.log("");

  console.log("--- 5. Property Access ---");

  // Dot notation
  console.log("Dot notation   — person.name:", person.name);
  console.log("Dot notation   — person.age: ", person.age);


  var key = "city";
  console.log("Bracket notation — person['city']:", person["city"]);
  console.log("Dynamic key      — person[key]:   ", person[key]);
  console.log("");

  console.log("--- 6. Add / Modify / Delete Properties ---");

  person.email = "alex@example.com";       // ADD
  console.log("After adding email:", person);

  person.age = 29;                          // MODIFY
  console.log("After modifying age:", person);

  delete person.isStudent;                  // DELETE
  console.log("After deleting isStudent:", person);
  console.log("");

  console.log("--- 7. Arrays of Objects ---");

  var products = [
    { id: 1, name: "Laptop",     price: 999,  category: "electronics" },
    { id: 2, name: "T-Shirt",    price: 25,   category: "clothing"    },
    { id: 3, name: "JS Book",    price: 45,   category: "books"       },
    { id: 4, name: "Headphones", price: 149,  category: "electronics" },
    { id: 5, name: "Jacket",     price: 89,   category: "clothing"    }
  ];

  var electronics = products.filter(function (p) {
    return p.category === "electronics";
  });
  console.log("filter (electronics):", electronics);


  var names = products.map(function (p) { return p.name; });
  console.log("map (names only):", names);


  var discounted = products.map(function (p) {
    return { name: p.name, salePrice: (p.price * 0.9).toFixed(2) };
  });
  console.log("map (10% discount):", discounted);


  var total = products.reduce(function (sum, p) {
    return sum + p.price;
  }, 0);
  console.log("reduce (total price): $" + total);


  var cheapClothing = products
    .filter(function (p) { return p.category === "clothing" && p.price < 50; })
    .map(function (p) { return p.name; });
  console.log("filter+map (cheap clothing):", cheapClothing);

  console.log("\n=== End of demos.js ===\n");

})();