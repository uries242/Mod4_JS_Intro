// Task 1: Array Manipulation Basics

// Create an empty array called shoppingList.
let shoppingList = [];

// Write a function called addItem that takes an item as a parameter and adds it to the shoppingList array.
function addItem(newItem) {
  shoppingList.push(newItem);
  return shoppingList;
}

// Write a function called removeLastItem that removes the last item from the shoppingList array.
function removeLastitem() {
  shoppingList.pop();
  return shoppingList;
}

// Write a function called displayList that logs all items in the shoppingList array to the console.
function displayList() {
  shoppingList.forEach(function(element) {
    console.log(element);
  });
}

// Task 2: Filter and Search an Array
// Modify the addItem function to only add the item if it is not already in the shoppingList array.
function addItem(newItem) {
  if (!shoppingList.includes(newItem)) {
    shoppingList.push(newItem);
    console.log(`${newItem} was added to the shopping list`);
  }
  return shoppingList;
}

// Write a function called filterItems that takes a search term as a parameter and returns all items in the shoppingList that contain that search term (case-insensitive).
function filterItems(searchWord) {
  let filteredList = shoppingList.filter(function (item) {
    return item.toUpperCase().includes(searchWord.toUpperCase());
  });
  return filteredList;
}

// Function Calls
addItem("bread");
addItem("eggs");
addItem("butter");
addItem("chocolate cake");
addItem("almond milk");
addItem("goat milk");

displayList();

removeLastitem()

displayList();

console.log(filterItems("milk"));




