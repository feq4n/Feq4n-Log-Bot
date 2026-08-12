const moment = require("moment");
const chalk = require("chalk");

class Logger {
  get now() {
    return moment().format("DD-MM-YYYY, HH:mm:ss a");
  }

    error(type, error) {
    return console.error(`${chalk.red("[ERROR]")}[${type.toUpperCase()}][${this.now}]: ${error}`);
  }

    warn(type, warning) {
    return console.warn(
      `${chalk.yellow("[WARNING]")}[${type.toUpperCase()}][${this.now}]: ${warning}`
    );
  }

    log(type, text) {
    return console.log(
      `${chalk.blue("[LOG]")}[${type.toUpperCase()}][${this.now}]: ${text}`
    );
  }

    info(type, content) {
    return console.log(
      `${chalk.blueBright("[INFO]")}[${type.toUpperCase()}][${this.now}]: ${content}`
    );
  }
}

module.exports = new Logger();