// 1. Write a custom function power ( a, b ), to calculate the value of
// a raised to b.

function power(a, b) {
    let result = 1;
    let i = 1;

    while (i <= b) {
        result = result * a;
        i++;
    }

    return result;
}


console.log(power(2, 3)); 

// 2. Any year is entered through the keyboard. Write a function to
// determine whether the year is a leap year or not.
// Leap years ..., 2012, 2016, 2020, ...

function isLeapYear(year) {
    if ((year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0)) {
        return "Leap Year";
    } else {
        return "Not a Leap Year";
    }
}


let year = 2020;
console.log(isLeapYear(year));

// 3. If the lengths of the sides of a triangle are denoted by a, b, and
// c, then area of triangle is given by
// area = S(S − a)(S − b)(S − c)
// where, S = ( a + b + c ) / 2

function calculateS(a, b, c) {
    return (a + b + c) / 2;
}

function triangleArea(a, b, c) {
    let S = calculateS(a, b, c);
    let area = Math.sqrt(S * (S - a) * (S - b) * (S - c));
    return area;
}


console.log(triangleArea(3, 4, 5));

// 4. Write a function that receives marks received by a student in 3
// subjects and returns the average and percentage of these
// marks. there should be 3 functions one is the mainFunction
// and other are for average and percentage. Call those functions
// from mainFunction and display result in mainFunction.

function calculateAverage(m1, m2, m3) {
    return (m1 + m2 + m3) / 3;
}

function calculatePercentage(m1, m2, m3) {
    let total = m1 + m2 + m3;
    return (total / 300) * 100;
}

function mainFunction(m1, m2, m3) {
    let avg = calculateAverage(m1, m2, m3);
    let per = calculatePercentage(m1, m2, m3);

    console.log("Average Marks: " + avg);
    console.log("Percentage: " + per + "%");
}


mainFunction(70, 80, 90);

// 5. You have learned the function indexOf. Code your own custom
// function that will perform the same functionality. You can code
// for single character as of now.

function customIndexOf(str, char) {
    let i = 0;

    while (i < str.length) {
        if (str[i] === char) {
            return i;
        }
        i++;
    }

    return -1;
}


console.log(customIndexOf("javascript", "s")); // Output: 4

// 6. Write a function to delete all vowels from a sentence. Assume
// that the sentence is not more than 25 characters long.

function deleteVowels(sentence) {
    let result = "";
    let i = 0;

    while (i < sentence.length) {
        let ch = sentence[i];

        if (
            ch !== 'a' && ch !== 'e' && ch !== 'i' &&
            ch !== 'o' && ch !== 'u' &&
            ch !== 'A' && ch !== 'E' && ch !== 'I' &&
            ch !== 'O' && ch !== 'U'
        ) {
            result = result + ch;
        }
        i++;
    }

    return result;
}


console.log(deleteVowels("JavaScript Language"));

// 7. Write a function with switch statement to count the number of
// occurrences of any two vowels in succession in a line of text.
// For example, in the sentence

// FUNCTIONS, switch statements, while... do-while loops | JAVASCRIPT

// “Pleases read this application and give me gratuity”
// Such occurrences are ea, ea, ui.

function countSuccessiveVowels(sentence) {
    let count = 0;

    for (let i = 0; i < sentence.length - 1; i++) {
        let ch1 = sentence[i].toLowerCase();
        let ch2 = sentence[i + 1].toLowerCase();

      
        switch (ch1) {
            case 'a':
            case 'e':
            case 'i':
            case 'o':
            case 'u':
               
                switch (ch2) {
                    case 'a':
                    case 'e':
                    case 'i':
                    case 'o':
                    case 'u':
                        count++;
                        break;
                }
                break;
        }
    }

    return count;
}


let text = "Pleases read this application and give me gratuity";
console.log("Number of successive vowels:", countSuccessiveVowels(text)); 

// 8. The distance between two cities (in km.) is input through the
// keyboard. Write four functions to convert and print this
// distance in meters, feet, inches and centimeters.


function toMeters(km) {
    return km * 1000;
}


function toFeet(km) {
    return km * 3280.84; 
}


function toInches(km) {
    return km * 39370.1; 
}


function toCentimeters(km) {
    return km * 100000;  
}


function convertDistance(km) {
    console.log(km + " km in meters: " + toMeters(km));
    console.log(km + " km in feet: " + toFeet(km));
    console.log(km + " km in inches: " + toInches(km));
    console.log(km + " km in centimeters: " + toCentimeters(km));
}


let distance = 5;
convertDistance(distance);

// 9. Write a program to calculate overtime pay of employees.
// Overtime is paid at the rate of Rs. 12.00 per hour for every hour
// worked above 40 hours. Assume that employees do not work
// for fractional part of an hour.

function calculateOvertime(hoursWorked) {
    const standardHours = 40;
    const overtimeRate = 12;
    let overtimeHours = 0;

    if (hoursWorked > standardHours) {
        overtimeHours = hoursWorked - standardHours;
    }

    let overtimePay = overtimeHours * overtimeRate;
    return overtimePay;
}


let employeeHours = 45; 
console.log("Overtime Pay: Rs.", calculateOvertime(employeeHours));

// 10. A cashier has currency notes of denominations 10, 50 and
// 100. If the amount to be withdrawn is input through the
// keyboard in hundreds, find the total number of currency notes
// of each denomination the cashier will have to give to the
// withdrawer.

function calculateNotes(amount) {
   
    let hundreds = Math.floor(amount / 100);
    let remaining = amount;

    let notes100 = Math.floor(remaining / 100);
    remaining = remaining % 100;

    let notes50 = Math.floor(remaining / 50);
    remaining = remaining % 50;

    let notes10 = Math.floor(remaining / 10);
    remaining = remaining % 10;

    console.log("100 Rs notes: " + notes100);
    console.log("50 Rs notes: " + notes50);
    console.log("10 Rs notes: " + notes10);
    if (remaining > 0) {
        console.log("Remaining amount cannot be given in available denominations: Rs. " + remaining);
    }
}


let withdrawAmount = 370; 
calculateNotes(withdrawAmount);


