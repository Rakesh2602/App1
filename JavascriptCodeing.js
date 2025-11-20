//create object
let newObject={
  name:"XYZ",
  age:22,
  city:'Coimbatore'
}

//add new property
newObject.state="TN"
console.log(newObject.name="GHU")

//delete property 
delete newObject.state
console.log(newObject)

//check property
console.log("city" in newObject)

//loop in property
let user = { name: "Rakesh", age: 25, city: "Chennai" };

for (let key in user) {
console.log(key, user[key]);
}

//clone or copy an object
let cloned={...newObject}
console.log(cloned,"heiii")

//merge 2 objects
let a = { name: "Rakesh" };
let b = { city: "Chennai" };
let merged = { ...a, ...b };
console.log(merged);

//convert object to array
let obj = { a: 1, b: 2, c: 3 };
console.log(Object.keys(obj));   // ["a", "b", "c"]
console.log(Object.values(obj)); // [1, 2, 3]
console.log(Object.entries(obj)); // [["a",1], ["b",2], ["c",3]]

//convert array to object 
let arr = [["a", 1], ["b", 2], ["c", 3]];
let obje = Object.fromEntries(arr);
console.log(obje); // { a: 1, b: 2, c: 3 }

//freeze not able to add or update the object
let user1 = { name: "Rakesh" };
Object.freeze(user1)
user1.name="Hello"
user1.city="Hello"

console.log(user1)

//seal can update existing but can’t add new property
let user2 = { name: "Rakesh" };
Object.seal(user2)
user2.name="Hello"
user2.city="Hello"

console.log(user2)

//find largest number
const array = [53, 243, 53, 22, 23, 44, 345, 66, 243]
const result = Math.max(...array)
console.log(result)

function LargestFunc(num) {
  let number = num[0];
  for (let i = 0; i < num.length; i++) {
    if (num[i] > number) {
      number = num[i]
    }
  }
  return number
}
console.log(LargestFunc(array))

//second largest number
const secondMax = [... new Set(array)].sort((a, b) => b - a)[1]
console.log(secondMax)

function secondLargestFunc(num) {
  let largest = -Infinity;
  let secondlargest = -Infinity;
  for (let i = 0; i < num.length; i++) {
    if (num[i] > largest) {
      secondlargest = largest;
      largest = num[i]
    }
    else if (num[i] > secondlargest && num[i] !== largest) {
      secondlargest = num[i]
    }
  }
  return secondlargest
}
console.log(secondLargestFunc(array))

//reverse number 
const output3 = array.reverse()
console.log(output3, '232332')

function reverseNumFunc(num) {
  let largest = []
  for (let i = num.length - 1; i >= 0; i--) {
    largest.push(num[i])
  }
  return largest;
}
console.log(reverseNumFunc([22, 35, 23, 53, 243, 53]))

//shuffle array
function shuffleArray(arr) {
  let shuffled = [...arr]; 
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

console.log(shuffleArray(array));

const array1 = [1, 2, -1, 4, 5, 6, 7];

function shuffleArray(arr) {
  return arr
    .slice() // make a copy so the original isn't changed
    .sort(() => Math.random() - 0.5); // randomize order
}

console.log(shuffleArray(array1));


//reverse a string
const string1 = "Hello buddy"
const stringOut = string1.split('').reverse().join('')
console.log(stringOut)

function reversestrFunc(str) {
  let largest = ''
  for (let i = str.length - 1; i >= 0; i--) {
    largest += str[i]
  }
  return largest;
}
console.log(reversestrFunc(string1))

//odd number 
const Odd = array.filter((num) => num % 2 !== 0)
console.log(Odd)

function oddNumFunc(num) {
  let array2 = [];
  for (let i = 0; i < num.length; i++) {
    if (num[i] % 2 !== 0) {
      array2.push(num[i])
    }
  }
  return array2;
}
const ffg = [53, 243, 53, 22, 23, 44, 345, 66, 243]
console.log(oddNumFunc(ffg))

//even number 
const even = array.filter((num) => num % 2 === 0)
console.log(even)

function EVenNumFunc(num) {
  let array2 = [];
  for (let i = 0; i < num.length; i++) {
    if (num[i] % 2 === 0) {
      array2.push(num[i])
    }
  }
  return array2;
}

console.log(EVenNumFunc(array))

//swap
const characters = 'tHE qUICK bROwN fOX'
const swapped = characters.split('').map((c) => c === c.toLowerCase() ? c.toUpperCase() : c.toLowerCase()).join('')
console.log(swapped)

function swapFunc(str) {
  let swapped = ''
  for (let i = 0; i < str.length; i++) {
    if (str[i] === str[i].toLowerCase()) {
      swapped += str[i].toUpperCase()
    }
    else swapped += str[i].toLowerCase()

  }
  return swapped
}
console.log(swapFunc(characters))

//palindrome
const palin = "madghdam";
function output4Funct() {
  const cleaned = palin.toLowerCase().replace(/[^a-z0-9]/g, '');
  return cleaned === cleaned.split('').reverse().join('');
}
console.log(output4Funct(), 'eette');


function palinFunc(str) {
  let length = 0;
  while (str[length] !== undefined) {
    length++
  }
  for (let i = 0; i < str.length; i++) {
    if (str[i] !== str[length - 1 - i]) {
      return false
    }
  }
  return true
}
console.log(palinFunc(palin))

//remove repeated numbers
const dupArr = [1, 2, 3, 2, 4, 5, 1, 6];
const duplicates = dupArr.filter((item, index, self) => self.indexOf(item) !== index);
console.log([...new Set(dupArr)]); // [2, 1]

function removeDuplicates(arr) {
  let result = [];
  for (let i = 0; i < arr.length; i++) {
    if (result.length === 0) {
      result.push(arr[i]);
    }
    if (result.indexOf(arr[i]) === -1) {
      result.push(arr[i]);
    }
  }
  return result;
}

const removenumbers = [23, 78, 43, 35, 23, 36, 43, 78];
console.log('Unique numbers:', removeDuplicates(removenumbers));

//valid paranthesis
function isValidParentheses(str) {
  let stack = [];

  for (let char of str) {
    if (char === '(') {
      stack.push(char);
    } else if (char === ')') {
      if (stack.length === 0) return false;
      stack.pop();
    }
  }

  return stack.length === 0;
}

console.log(isValidParentheses("(()())")); // true
console.log(isValidParentheses("())("));   // false


//seperate string and number
const data = [1, "2", 3, "saran", 4, 5, 1, "Pooja", 2, 6, 7, "Arun"]

function seperateFunct(data) {
  let numbers = []
  let stringV = []
  for (let i = 0; i < data.length; i++) {
    if (typeof data[i] === "number") {
      numbers[numbers.length] = data[i]
    }
    if (typeof data[i] === "string") {
      stringV[stringV.length] = data[i]
    }
  }
  return [numbers, stringV]
}

const [nums, strs] = seperateFunct(data);
console.log("Numbers:", nums);
console.log("Strings:", strs);

//firstNonRepeating
function firstNonRepeating(arr) {
  const freq = {}
  arr.forEach((num) => freq[num] = (freq[num] || 0) + 1)
  for (let num of arr) {
    if (freq[num] === 1) return num
  }
  return -1;
}
console.log(firstNonRepeating([4, 4, 2, 2, 6, 3, 3, 1, 4]))

//swapNumbersMaxMin
function swapNumbersMaxMin(arr) {
  let result = []
  let sorted = [...arr].sort((a, b) => b - a)
  console.log(sorted, '233232')
  let left = 0;
  let right = sorted.length - 1

  while (left <= right) {
    if (left === right) {
      result.push(sorted[left])
    }
    else {
      result.push(sorted[left], sorted[right])
    }
    left++;
    right--
  }
  return result
}

const input = [7, 4, 5, 3, 2, 1, 6]
console.log(swapNumbersMaxMin(input))


function createCounter() {
  let count = 0;

  return {
    increment: function () {
      count++;
      return count;
    },
    decrement: function () {
      count--;
      return count;
    }
  };
}

const counter1 = createCounter();
console.log(counter1.increment());
console.log(counter1.increment());
console.log(counter1.decrement());


//binary search
function findMedianSortedArrays(nums1, nums2) {
  if (nums1.length > nums2.length) {
    return findMedianSortedArrays(nums2, nums1); // Ensure nums1 is smaller
  }

  const m = nums1.length;
  const n = nums2.length;
  let low = 0, high = m;

  while (low <= high) {
    const i = Math.floor((low + high) / 2);  // partition in nums1
    const j = Math.floor((m + n + 1) / 2) - i; // partition in nums2

    const maxLeft1 = i === 0 ? -Infinity : nums1[i - 1];
    const minRight1 = i === m ? Infinity : nums1[i];

    const maxLeft2 = j === 0 ? -Infinity : nums2[j - 1];
    const minRight2 = j === n ? Infinity : nums2[j];

    if (maxLeft1 <= minRight2 && maxLeft2 <= minRight1) {
      if ((m + n) % 2 === 0) {
        return (Math.max(maxLeft1, maxLeft2) + Math.min(minRight1, minRight2)) / 2;
      } else {
        return Math.max(maxLeft1, maxLeft2);
      }
    } else if (maxLeft1 > minRight2) {
      high = i - 1;
    } else {
      low = i + 1;
    }
  }

  throw new Error("Input arrays are not sorted properly");
}


// Write a function called fetchWeather() that calls getWeatherData() and handles both success and failure cases.

// 1. Create a promise inside getWeatherData(). Resolve if data type passed is number. Reject if otherwise.
// 2. If temperature is above 30, return sunny, else chilly
// 2. In fetchWeather() log it to the console. If there is an error, log an error message.


function getWeatherData(temp) {
  return new Promise((resolve, reject) => {
    if (typeof temp === "number") {
      if (temp > 30) {
        resolve("sunny")
      }
      else {
        resolve("chilly")
      }
    } else {
      reject('Invalid temp expected number')
    }
  })
}

function fetchWeather(temp) {
  getWeatherData(temp)
    .then((weather) => {
      console.log(weather)
    })
    .catch((err) => {
      console.log(err)
    })
}

fetchWeather(28)
fetchWeather(37)
fetchWeather("man")

// Create a function getUserAge(age) that returns a Promise. Resolve if age is a number, and reject if not. Then use another function checkAge() to call it and log: "Adult" if age >= 18, "Minor" if less. On error, log "Invalid age".

function checkAge(age) {
  return new Promise((resolve, reject) => {
    if (typeof age === 'number') {
      if (age >= 18) {
        resolve('major')
      }
      else {
        resolve('minor')
      }
    } else {
      reject('Invalid')
    }
  })

}
function getUserAge(age) {
  checkAge(age)
    .then((status) => {
      console.log(status)
    })
    .catch((err) => {
      console.log(err)
    })
}

getUserAge('32')

//Create a function createCounter() that returns a function. Each time the returned function is called, it should increment and return a private counter.

function createCounter1() {
  let count = 0;
  function increment() {
    count++
    return count
  }
  return increment
}

console.log(createCounter1())