/* 
  1. BMI Calculator
  Calculate BMI = weight / (height * height)
  Determine weight group
*/
function calculateBMI(weight, height) {
    let bmi = weight / (height * height);
    
    if (bmi < 18.5) {
        return `Underweight: BMI is ${bmi.toFixed(1)}`;
    } else if (bmi >= 18.5 && bmi <= 24.9) {
        return `Normal weight: BMI is ${bmi.toFixed(1)}`;
    } else if (bmi >= 25 && bmi <= 29.9) {
        return `Overweight: BMI is ${bmi.toFixed(1)}`;
    } else {
        return `Obese: BMI is ${bmi.toFixed(1)}`;
    }
}

console.log(calculateBMI(70, 1.75)); 


/* 
  2. Check Season
  Takes a month parameter and returns the season: Autumn, Winter, Spring or Summer.
*/
function checkSeason(month) {

    let normalizedMonth = month.toLowerCase();
    
    switch (normalizedMonth) {
        case 'september':
        case 'october':
        case 'november':
            return 'Autumn';
        
        case 'december':
        case 'january':
        case 'february':
            return 'Winter';
        
        case 'march':
        case 'april':
        case 'may':
            return 'Spring';
        
        case 'june':
        case 'july':
        case 'august':
            return 'Summer';
            
        default:
            return 'Invalid month';
    }
}


console.log(`Current season for October: ${checkSeason('October')}`);


/* 
  3. Find Max
  Takes three arguments and returns their maximum.
*/

function findMaxUsingMath(a, b, c) {
    return Math.max(a, b, c);
}

function findMaxNoMath(a, b, c) {
    let max = a;
    if (b > max) {
        max = b;
    }
    if (c > max) {
        max = c;
    }
    return max;
}

console.log('Max using Math.max (0, 10, 5):', findMaxUsingMath(0, 10, 5)); // 10
console.log('Max without Math.max (0, -10, -2):', findMaxNoMath(0, -10, -2)); // 0


/* 
  4. Print Array
  Takes an array as a parameter and prints out each value.
*/
function printArray(arr) {
    for (let i = 0; i < arr.length; i++) {
        console.log(arr[i]);
    }
}

console.log('Printing array [1, 2, 3]:');
printArray([1, 2, 3]);


/* 
  5. Show Date Time
  Shows time in format: DD/MM/YYYY HH:MM
*/
function showDateTime() {
    const now = new Date();
    
    const day = String(now.getDate()).padStart(2, '0');
    const month = String(now.getMonth() + 1).padStart(2, '0'); // Months are 0-indexed
    const year = now.getFullYear();
    
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    
    const formattedDateTime = `${day}/${month}/${year} ${hours}:${minutes}`;
    
    console.log(formattedDateTime);
    return formattedDateTime;
}

console.log('Current Date Time:');
showDateTime();
