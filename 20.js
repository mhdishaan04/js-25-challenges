function century(year) {
  let c = year / 100;

  if (year % 100 === 0) {
    return c;
  } else {
    return Math.floor(c) + 1;
  }
}
