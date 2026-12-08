const appName = "TaskFlow";
const userName = "Ali";
const lastName = "ahmadi";
const isLogin = true;
const totalTask = 5;
const startTask = new Date();
const completedTask = 3;
const remainingTasks = 2 ;

// const totalTask = completedTask + remainingTasks;
// const remainingTasks = totalTask - completedTask;
// const completedTask = totalTask - remainingTasks;
const percentageCompleteTask = completedTask / totalTask * 100;
const roundedPercentage = Math.round(percentageCompleteTask);
const welcomeMessage = `Hi ${userName}${lastName}
    Welcome to ${appName}, 
    Your TotalTAsk:${totalTask} 
    and CompletedTAsk:${completedTask}
    RemainingTask:${remainingTasks}
    percentageCompleteTask:${percentageCompleteTask}%
    Progress: ${roundedPercentage}%
    `;
const toDoList = ["learn english","learn spanish","project js","learn next","podcast"];

console.log(totalTask>0);
console.log(totalTask>=5 ? true : false);
console.log(isLogin ? true : false);
console.log(totalTask);
console.log(completedTask);
console.log(remainingTasks);
console.log(percentageCompleteTask);

console.log(`Welcome to TaskFlow ${userName}${lastName}`);
console.log(userName.length);
console.log(userName.toUpperCase());
console.log(userName.trim());
console.log(Number(userName));
console.log(percentageCompleteTask.toFixed(2));


console.log(roundedPercentage);
console.log(Number.isFinite(totalTask));

console.log(welcomeMessage);

console.log(toDoList);
console.log(toDoList[0]);
console.log(toDoList[toDoList.length-1]);
console.log(toDoList.length);
console.log(toDoList.push("BBcLearning"));
console.log(toDoList.pop());
console.log(toDoList.shift());
console.log(toDoList.splice(1,3));
console.log(toDoList.includes("podcast"));
console.log(toDoList.indexOf("learn spanish"));


// console.log(typeof appName);
// console.log(typeof userName);
// console.log(typeof isLogin);
// console.log(typeof totalTask);
// console.log(typeof startTask);

const formatUserName = " MAHSA YASREBI ";

const changeName = formatUserName.trim().toLowerCase();
console.log(changeName);



const splitWord = changeName.split(" ");
console.log(splitWord);


const firstWord = changeName[0];
const secondWord = changeName[6];
console.log(firstWord);
console.log(secondWord);

const fName = firstWord.toUpperCase();
const fLastName = secondWord.toUpperCase();

console.log(fName);
console.log(fLastName);

const sName = changeName.slice(1,6);
console.log(sName);
const sLastName = changeName.slice(7);
console.log(sLastName);

console.log(fName.concat(sName) +" "+ fLastName.concat(sLastName));

const toDoList2 = [
    "learn english",
    "learn spanish",
    "project js",
    "learn next",
    "podcast"
];

// 1. find: پیدا کردن اولین وظیفه شامل learn
const findToDo = toDoList2.find(task => task.includes("learn"));
console.log(findToDo);

// 2. filter: پیدا کردن تمام وظایف شامل learn
const filteredTasks = toDoList2.filter(task => task.includes("learn"));
console.log(filteredTasks);

// 3. map: تبدیل تمام وظایف به حروف بزرگ
const mappedTasks = toDoList2.map(task => task.toUpperCase());
console.log(mappedTasks);

// 4. some: آیا حداقل یک وظیفه بیشتر از 10 کاراکتر است؟
const hasLongTask = toDoList2.some(task => task.length > 10);
console.log(hasLongTask);

// 5. every: آیا تمام وظایف بیشتر از 3 کاراکتر هستند؟
const allTasksValid = toDoList2.every(task => task.length > 3);
console.log(allTasksValid);

// 6. reduce: مجموع طول تمام عنوان وظایف
const totalCharacters = toDoList2.reduce((sum, task) => {
    return sum + task.length;
}, 0);

console.log(totalCharacters);




// const firstName = changeName.charAt(0);
// console.log(firstName);
// const upperCaseName = firstName.toUpperCase();
// console.log(upperCaseName);
// const final = changeName.replace(firstName,upperCaseName);
// console.log(changeName);
// console.log(final);

// const firstlastName = changeName.charAt(6);
// console.log(firstlastName);
// const upperCaseLastName = firstlastName.toUpperCase();
// console.log(upperCaseLastName);
// const finalLastName = changeName.replace(firstlastName,upperCaseLastName);
// console.log(finalLastName);



// const result = final.concat(finalLastName);
// console.log(result);
