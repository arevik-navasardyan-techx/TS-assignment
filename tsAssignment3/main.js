"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var math_1 = require("./math");
var util_1 = require("./util");
var sum = (0, math_1.add)(5, 3);
var difference = (0, math_1.subtract)(10, 4);
(0, util_1.logMessage)("Sum: ".concat(sum, ", Difference: ").concat(difference));
var greeting = (0, util_1.capitalize)('hello');
(0, util_1.logMessage)(greeting);
