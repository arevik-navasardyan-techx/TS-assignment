function rectangleArea(height: number, width: number): number {
  return height * width;
}

console.log(rectangleArea(4, 5));

function sum(...numbers: number[]): number {
  return numbers.reduce((acc, curent) => {
    return acc + curent;
  });
}
let numbers = [1, 2, 3, 4, 5];
console.log(sum(...numbers));



function returnDay() {
  enum Day {
    Sunday,
    Monday,
    Tuesday,
    Wednesday,
    Thursday,
    Friday,
    Saturday,
  }

const todayNumber = new Date().getDay();
  let today:Day;

switch (todayNumber) {
  case 0:
    today = Day.Sunday;
    break;
  case 1:
    today = Day.Monday;
    break;
  case 2:
    today = Day.Tuesday;
    break;
  case 3:
    today = Day.Wednesday;
    break;
  case 4:
    today = Day.Thursday;
    break;
  case 5:
    today = Day.Friday;
    break;
  case 6:
    today = Day.Saturday;
    break;
  default:
    today = Day.Sunday;
    break;
}
return Day[today]
}

console.log(returnDay())


