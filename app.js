const yargs = require('yargs');
const chalk = require('chalk');

const {hideBin} = require('yargs/helpers');

const argv = yargs(hideBin(process.argv)).parse(); 

const city = argv.city;

const weather = {
    "NewYork": "Cloudy 70F",
    "Philadelphia": "Sunny 75F", 
    "Chicago": "Cloudy 80F",
    "Boston": "Sunny 65F"
};

if(weather[city]){
    console.log(chalk.green(city));
    console.log(chalk.blue(weather[city]));
} else {
    console.log(chalk.red("Invalid city name."));
}

/*
package.json(): It's like a projects's blueprint and provides all the information about the project's dependencies 
on the external modules.

Why node_modules should not be included in version control? 
Ans: Commiting node_modules to version controls makes repo redudant and node_module contains lerge amount of files
which takes unnecessary space and slows down the process. 

How npm install reinstalls dependencies and its importance in
collaborative projects:
When we clone another developer’s project and run npm install, all the required dependencies listed in the project are automatically downloaded and installed. This ensures that every developer working on the project
has the same set of dependencies.

*/







