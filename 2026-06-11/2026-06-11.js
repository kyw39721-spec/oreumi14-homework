const scores = [85, 92, 58, 74, 66, 100, 43];
const names = ["민수", "지은", "도윤", "서연", "하준", "유나", "지호"];

function getGrade(score) {
  if (score >= 90) {
    return "A";
  } else if (score >= 80) {
    return "B";
  } else if (score >= 70) {
    return "C";
  } else if (score >= 60) {
    return "D";
  } else {
    return "F";
  }
}

function isPassed(score) {
  if (score >= 60) {
    return true;
  } else {
    return false;
  }
}

function getPassedScores(scoresArray) {
  const result = scoresArray.filter(function (score) {
    return score >= 60;
  });
  return result;
}

function getScoreMessages(scoresArray) {
  const result = scoresArray.map(function (score) {
    return score + "점은 " + getGrade(score) + "등급입니다.";
  });
  return result;
}

function printScoreReport(scoresArray) {
  scoresArray.forEach(function (score) {
    let passStatus = "불합격";
    if (isPassed(score) === true) {
      passStatus = "합격";
    }
    console.log(score + "점: " + getGrade(score) + "등급, " + passStatus);
  });
}

console.log(getGrade(92));
console.log(getGrade(43));

console.log(isPassed(85));
console.log(isPassed(43));

console.log(getPassedScores(scores));

console.log(getScoreMessages(scores));

printScoreReport(scores);
