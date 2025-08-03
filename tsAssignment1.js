function rectangleArea(height, width) {
    return height * width;
}
console.log(rectangleArea(4, 5));
function sum() {
    var numbers = [];
    for (var _i = 0; _i < arguments.length; _i++) {
        numbers[_i] = arguments[_i];
    }
    return numbers.reduce(function (acc, curent) {
        return acc + curent;
    });
}
var numbers = [1, 2, 3, 4, 5];
console.log(sum.apply(void 0, numbers));
function returnDay() {
    var Day;
    (function (Day) {
        Day[Day["Sunday"] = 0] = "Sunday";
        Day[Day["Monday"] = 1] = "Monday";
        Day[Day["Tuesday"] = 2] = "Tuesday";
        Day[Day["Wednesday"] = 3] = "Wednesday";
        Day[Day["Thursday"] = 4] = "Thursday";
        Day[Day["Friday"] = 5] = "Friday";
        Day[Day["Saturday"] = 6] = "Saturday";
    })(Day || (Day = {}));
    var todayNumber = new Date().getDay();
    var today;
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
    return Day[today];
}
console.log(returnDay());
