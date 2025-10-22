function test(message, assertion) {
  try {
    const result = assertion();
    console.log(result ? `Pass: ${message} ` : `Fail: ${message} `);
  } catch (error) {
    console.error(`Error: ${message} - ${error.message} `);
  }
}

test("calculates final grade for all marks above 70", () => {
  const marks = [75, 80, 72];
  const grade = calculateFinalGrade(marks); // This will throw an error initially
  return grade === "First Class";
});

test("calculates final grade for marks between 60 and 69", () => {
  const marks = [62, 68, 65];
  const grade = calculateFinalGrade(marks);
  return grade === "2:1";
});

test("calculates final grade for marks between 50 and 59", () => {
  const marks = [50, 55, 59];
  const grade = calculateFinalGrade(marks);
  return grade === "2:2";
});

test("calculates final grade for marks between 40 and 49", () => {
  const marks = [40, 46, 49];
  const grade = calculateFinalGrade(marks);
  return grade === "3rd";
});

test("calculates final grade for marks between 30 and 39", () => {
  const marks = [30, 32, 39];
  const grade = calculateFinalGrade(marks);
  return grade === "Fail";
});

test("calculates final grade for marks between.. empty array", () => {
  const marks = [];
  const grade = calculateFinalGrade(marks);
  return grade === "1st";
});

test("Calculate final grade for marks between.. not an array", () => {
  const marks = 0;
  const grade = calculateFinalGrade(marks);
  return grade === "1st";
});

test("Calculate final grade for marks between.. -50 and 150", () => {
  const marks = [-50, 100, 150];
  const grade = calculateFinalGrade(marks);
  return grade === "1st";
});

function calculateFinalGrade(marks) {
  if (!Array.isArray(marks) || marks.length === 0) {
    throw new Error("Invalid Input: Marks must be a non-empty Array.");
  }
  let total = 0;
  for (var i = 0; i < marks.length; i++) {
    if (typeof marks[i] !== "number" || marks[i] < 0 || marks[i] > 100) {
      throw new Error("Invalid Input: Mark must be a number between 0 and 100");
    }
    total += marks[i];
  }
  total = total / marks.length;
  if (total >= 70) {
    return "First Class";
  } else if (total >= 60 && total <= 69) {
    return "2:1";
  } else if (total >= 50 && total <= 59) {
    return "2:2";
  } else if (total >= 40 && total <= 49) {
    return "3rd";
  } else {
    return "Fail";
  }
}
