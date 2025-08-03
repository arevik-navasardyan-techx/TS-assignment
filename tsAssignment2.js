var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
var Employee = /** @class */ (function () {
    function Employee(name, age, email) {
        this.name = name;
        this.age = age;
        this.email = email;
    }
    Employee.prototype.displayInfo = function () {
        console.log("Name: ".concat(this.name));
        console.log("Age: ".concat(this.age));
        console.log("Email: ".concat(this.email));
    };
    return Employee;
}());
var employee1 = new Employee("John", 32, "john.doe@example.com");
employee1.displayInfo();
function handleInput(input) {
    if (typeof input === "string") {
        console.log("You entered a string: ".concat(input));
    }
    else if (typeof input === "number") {
        console.log("You entered a number: ".concat(input));
    }
}
handleInput("Hello World");
handleInput(42);
var Shape = /** @class */ (function () {
    function Shape() {
    }
    return Shape;
}());
var Circle = /** @class */ (function (_super) {
    __extends(Circle, _super);
    function Circle(radius) {
        var _this = _super.call(this) || this;
        _this.radius = radius;
        return _this;
    }
    Circle.prototype.calculateArea = function () {
        return Math.PI * this.radius * this.radius;
    };
    return Circle;
}(Shape));
var Rectangle = /** @class */ (function (_super) {
    __extends(Rectangle, _super);
    function Rectangle(length, width) {
        var _this = _super.call(this) || this;
        _this.length = length;
        _this.width = width;
        return _this;
    }
    Rectangle.prototype.calculateArea = function () {
        return this.length * this.width;
    };
    return Rectangle;
}(Shape));
var circle = new Circle(5);
console.log("Circle Area: ".concat(circle.calculateArea()));
var rectangle = new Rectangle(10, 20);
console.log("Rectangle Area: ".concat(rectangle.calculateArea()));
