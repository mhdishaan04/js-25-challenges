var humanYearsCatYearsDogYears = function(humanYears) {
  let catYears = 0;
  let dogYears = 0;

  if (humanYears >= 1) {
    catYears = 15;
    dogYears = 15;
  }

  if (humanYears >= 2) {
    catYears = catYears + 9;
    dogYears = dogYears + 9;
  }

  if (humanYears > 2) {
    for (let i = 3; i <= humanYears; i++) {
      catYears = catYears + 4;
      dogYears = dogYears + 5;
    }
  }

  return [humanYears, catYears, dogYears];
};
