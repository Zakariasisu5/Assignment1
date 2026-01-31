function getGradeAndComment(score) {
  let result = {
    grade: "",
    comment: ""
  };

  if (score >= 90 && score <= 100) {
    result.grade = "A";
    result.comment = "Outstanding! Keep it up!";
  } else if (score >= 80) {
    result.grade = "B";
    result.comment = "Very good – room to reach A";
  } else if (score >= 70) {
    result.grade = "C";
    result.comment = "Good effort – aim higher next time";
  } else if (score >= 60) {
    result.grade = "D";
    result.comment = "Passing – but needs improvement";
  } else {
    result.grade = "F";
    result.comment = "You need to study more";
  }

  return result;
}


console.log(getGradeAndComment(59));
console.log(getGradeAndComment(60));
console.log(getGradeAndComment(89.9));
console.log(getGradeAndComment(90));
console.log(getGradeAndComment(100));
console.log(getGradeAndComment(-5));

