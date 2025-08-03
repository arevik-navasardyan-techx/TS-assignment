import { add, subtract } from './math';
import { capitalize, logMessage } from './util';

const sum = add(5, 3);
const difference = subtract(10, 4);
logMessage(`Sum: ${sum}, Difference: ${difference}`);

const greeting = capitalize('hello');
logMessage(greeting);



