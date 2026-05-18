const fs = require("fs");

const input = fs.readFileSync("input.txt", "utf8");

const reports = input
  .trim()
  .split("\n")
  .map(line => line.split(" ").map(Number));

function isSafe(report) {
  let increasing = true;
  let decreasing = true;

  for (let i = 1; i < report.length; i++) {
    const diff = report[i] - report[i - 1];

    if (!(diff > 0 && diff <= 3)) {
      increasing = false;
    }

    if (!(diff < 0 && diff >= -3)) {
      decreasing = false;
    }
  }

  return increasing || decreasing;
}

function isSafeWithDampener(report) {

  if (isSafe(report)) return true;

  for (let i = 0; i < report.length; i++) {
    const modified = report.slice(0, i).concat(report.slice(i + 1));

    if (isSafe(modified)) {
      return true;
    }
  }

  return false;
}

const safeReports = reports.filter(isSafeWithDampener);

console.log(safeReports.length);