const fs = require("fs");

const input = fs.readFileSync("input.txt", "utf8");

const reports = input
  .trim()
  .split("\n")
  .map(line => line.split(" ").map(Number));

function isSafe(report) {
  const increasing = report.every(
    (num, i) =>
      i === 0 || (num > report[i - 1] && num - report[i - 1] <= 3)
  );

  const decreasing = report.every(
    (num, i) =>
      i === 0 || (num < report[i - 1] && report[i - 1] - num <= 3)
  );

  return increasing || decreasing;
}

const safeReports = reports.filter(isSafe);

console.log("Safe reports:", safeReports.length);