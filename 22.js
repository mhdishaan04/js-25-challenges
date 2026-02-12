function points(games) {
  let pnts = 0;

  for (let i = 0; i < games.length; i++) {
    let x = Number(games[i][0]);
    let y = Number(games[i][2]);

    if (x > y) {
      pnts = pnts + 3;
    } else if (x === y) {
      pnts = pnts + 1;
    }
  }

  return pnts;
}
