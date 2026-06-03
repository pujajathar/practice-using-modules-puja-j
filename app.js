const yargs = require('yargs');
const chalk = require('chalk');

const {hideBin} = require('yargs/helpers');

const argv = yargs(hideBin(process.argv)).parse(); 

const city = argv.city;

const weather = {
    "NewYork": "Cloudy 70F",
     "Philadelphia": "Sunny 75F" 
};

if(weather[city]){
    console.log(chalk.green(city));
    console.log(chalk.blue(weather[city]));
} else {
    console.log(chalk.red("Invalid city name."));
}







