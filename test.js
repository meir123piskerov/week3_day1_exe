import fs from "fs";
// function func1(callBack) {
//   setTimeout(() => {
//     console.log("hello");
//     callBack();
//   }, 3000);
// }
// function func2() {
//   console.log("meir , its working");
// }

// func1(func2);

// function order(callBack) {
//   setTimeout(() => {
//     const pizza = `🍕`;
//     callBack(pizza);
//   }, 2000);
// }
// function ready(pizza) {
//   console.log(`${pizza} ready`);
// }
// console.log(`order in the making`);
// order(ready);
// console.log(`call ari`);

// function getUserName(callBack) {
//   setTimeout(() => {
//     let userName = "Moshe";
//     callBack(userName);
//   }, 1000);
// }
// function user(userName) {
//   console.log(`user name is ${userName}`);
// }

// getUserName(user);

// function loadScore(callback) {
//   setTimeout(() => {
//     let score = 85;
//     callback(score);
//   }, 1500);
// }

// function score(score) {
//   console.log(`Loaded score: ${score}`);
//   console.log(`End script`);
// }
// loadScore(score);

// function checkLogin(callback) {
//   setTimeout(() => {
//     const isLoggedIn = true;
//     callback(isLoggedIn);
//   }, 2000);
// }

// function ifIs(isLoggedIn) {
//   if (isLoggedIn === true) {
//     console.log(`User is logged in`);
//   } else {
//     console.log(`User is not logged in`);
//   }
// }

// checkLogin(ifIs);

// function getProductPrice(productId, callback) {
//   setTimeout(() => {
//     const price = 99.9;
//     callback(price);
//   }, 1000);
// }

// getProductPrice(123, function (price) {
//   console.log("price for product", 123, `is:`, price);
// });
// console.log("Requesting product price...");

// function loadConfig(callback) {
//   setTimeout(() => {
//     let config = { env: "dev", debug: true };
//     callback(config);
//   }, 500);
// }

// loadConfig((z) => console.log("Config loaded: " + z));

// function addAsync(a, b, callback) {
//   setTimeout(() => {
//     let sum = a + b;
//     callback(sum);
//   }, 1000);
// }

// addAsync(5, 7, function (sum) {
//   console.log(`Sum is:`, sum);
// });

// function getFirstAsync(array, callback) {
//   setTimeout(() => {
//     let element = array[0];
//     callback(element);
//   }, 700);
// }

// getFirstAsync([1, 2, 3], function (element) {
//   console.log(element);
// });

// function isEvenAsync(number, callback) {
//   setTimeout(() => {
//     if (number % 2 === 0) {
//       callback(true);
//     } else {
//       callback(false);
//     }
//   });
// }

// isEvenAsync(5, function (number) {
//   console.log(number);
// });

// function downloadFile(url, callback) {
//   setTimeout(() => {
//     console.log(`Downloading from: ${url}`);
//     callback("Download finished");
//   }, 1500);
// }

// downloadFile("http://example.com/file", function (ure) {
//   console.log(ure);
// });

// function doubleAsync(value, callback) {
//   setTimeout(() => {
//     let sum = 2 * value;
//     callback(sum);
//   }, 300);
// }

// doubleAsync(2, function (sum) {
//   console.log(sum);
// });

// const fs = require("node:fs");
// fs.readFile("note.txt", "utf8", (err) => {
//   if (err) {
//     console.log("Error reading file");
//   } else {
//     console.log(`file read successfully`);
//   }
// });
// const fs = require("node:fs");
// fs.appendFile("note.txt", "\nNew line added", (err) => {
//   if (err) {
//     console.log("Error line file");
//   } else {
//     console.log(`file Line appended successfully`);
//   }
// });

// fs.mkdir("logs", (err) => {
//   if (err) {
//     console.log("logs already exist");
//   } else {
//     console.log("Directory 'logs' created");
//   }
// });

// fs.writeFile("logs/log.txt", "First log line", (err) => {
//   if (err) {
//     console.log("Error creating log file");
//   } else {
//     console.log(`Log file created`);
//   }
// });

// fs.readdir("logs", (err, file) => {
//   if (err) {
//     console.error(err);
//   } else {
//     console.log("Files in logs:", file);
//   }
// });

fs.stat("note.txt", (err, stats) => {
  if (err) {
    console.log(`Error getting stats`);
  } else {
    console.log("Is file: " + stats.isFile(), "Size: " + stats.size);
  }
});

// fs.unlink("logs/log.txt", (err) => {
//   if (err) {
//     console.error(err);
//   } else {
//     console.log("log.txt deleted");
//   }
// });

// fs.writeFile("note.txt", "New content here", (err) => {
//   if (err) {
//   } else {
//     console.log("note.txt overwritten");
//   }
// });
// fs.readFile("note.txt", "utf-8", (err, data) => {
//   if (err) {
//     console.log("Error");
//   } else {
//     console.log(data);
//   }
// });

// fs.mkdir("data", (err) => {
//   if (err) {
//     console.log(err);
//   } else {
//     console.log("successful");
//   }
// });
// fs.writeFile("data/info.txt", "Some info", (err) => {
//   if (err) {
//     console.log(err);
//   } else {
//     console.log("successful");
//   }
// });
