"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.capitalize = capitalize;
exports.logMessage = logMessage;
function capitalize(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
}
function logMessage(message) {
    console.log("Log message: ".concat(message));
}
