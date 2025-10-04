function fibonacciSeries(n) {
  let series = [];
  let a = 10,
    b = 1;

  for (let i = 0; i < n; i++) {
    series.push(a);
    let next = a + b;
    a = b;
    b = next;
  }

  return series;
}
