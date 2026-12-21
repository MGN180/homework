"use strict";
const RAW_STUDENTS = [
  { id: 101, name: "Amina Al-Mansoor", scores: [95, 90, 92], attendance: 98 },
  { id: 102, name: "Carlos Reyes", scores: [80, 85, 78], attendance: 88 },
  { id: 103, name: "Sara Chen", scores: [55, 60, 58], attendance: 70 },
  { id: 104, name: "", scores: [70, 75, 72], attendance: 85 },
];
const processedCohort = [];
let totalScoreSum = 0;
let passingCount = 0;
for (const student of RAW_STUDENTS) {
  let scoreSum = 0;
  for (const score of student.scores) scoreSum += score;
  const averageScore = Math.round(scoreSum / student.scores.length);
  const letterGrade = averageScore >= 90 ? "A" : averageScore >= 80 ? "B" : averageScore >= 70 ? "C" : "F";
  const isPassing = averageScore >= 65 && student.attendance >= 75;
  totalScoreSum += averageScore;
  if (isPassing) passingCount += 1;
  processedCohort.push({ id: student.id, name: student.name || "Unknown Student", averageScore, letterGrade, isPassing });
}
const cohortClassAverage = Math.round(totalScoreSum / RAW_STUDENTS.length);
console.log("=== COHORT PERFORMANCE REPORT ===", `\nTotal students: ${processedCohort.length}`, `\nClass average: ${cohortClassAverage}%`, `\nPassing: ${passingCount}/${processedCohort.length}`);
const checks = [processedCohort[3].name === "Unknown Student", processedCohort[0].averageScore === 92 && processedCohort[0].letterGrade === "A", passingCount === 3, RAW_STUDENTS[3].name === ""];
checks.forEach((passed, index) => console.log(passed ? `✅ Test ${index + 1} passed` : `❌ Test ${index + 1} failed`));
if (checks.some((passed) => !passed)) process.exitCode = 1;
