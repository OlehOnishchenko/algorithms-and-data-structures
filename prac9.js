function generateArray(length) {
  let arr = [];
  let min = -10000;
  let max = 10000;

  for (let i = 0; i < length; i++) {
    arr.push(Math.floor(Math.random() * (max - min + 1)) + min);
  }
  return arr;
}

function find6thBySorting(arr) {
  let copy = [...arr];

  for (let i = 0; i < copy.length - 1; i++) {
    let maxIndex = i;
    for (let j = i + 1; j < copy.length; j++) {
      if (copy[j] > copy[maxIndex]) {
        maxIndex = j;
      }
    }
    if (maxIndex !== i) {
      let temp = copy[i];
      copy[i] = copy[maxIndex];
      copy[maxIndex] = temp;
    }
  }

  return copy[5];
}

function find6thByTop6Array(arr) {
  let top6 = [];
  for (let i = 0; i < 6; i++) {
    top6.push(arr[i]);
  }

  for (let i = 0; i < top6.length - 1; i++) {
    for (let j = 0; j < top6.length - 1 - i; j++) {
      if (top6[j] < top6[j + 1]) {
        let temp = top6[j];
        top6[j] = top6[j + 1];
        top6[j + 1] = temp;
      }
    }
  }

  for (let i = 6; i < arr.length; i++) {
    if (arr[i] > top6[5]) {
      top6[5] = arr[i];

      let j = 5;
      while (j > 0 && top6[j] > top6[j - 1]) {
        let temp = top6[j];
        top6[j] = top6[j - 1];
        top6[j - 1] = temp;
        j--;
      }
    }
  }

  return top6[5];
}

function find6thBy6Passes(arr) {
  let copy = [...arr];
  let sixthMax = -Infinity;

  for (let step = 0; step < 6; step++) {
    let maxVal = -Infinity;
    let maxIndex = -1;

    for (let i = 0; i < copy.length; i++) {
      if (copy[i] > maxVal) {
        maxVal = copy[i];
        maxIndex = i;
      }
    }

    sixthMax = maxVal;
    copy[maxIndex] = -Infinity;
  }

  return sixthMax;
}

let sizes = [10000, 100000, 1000000, 10000000, 100000000];

let sample = generateArray(20);
console.log(find6thBySorting(sample));
console.log(find6thByTop6Array(sample));
console.log(find6thBy6Passes(sample));

for (let size of sizes) {
  console.log(`Розмір: ${size}`);
  let data = generateArray(size);

  if (size <= 100000) {
    let times1 = [];
    for (let run = 0; run < 3; run++) {
      let start = performance.now();
      find6thBySorting(data);
      let end = performance.now();
      times1.push(Number((end - start).toFixed(2)));
    }
    let avg1 = ((times1[0] + times1[1] + times1[2]) / 3).toFixed(2);
    console.log(`Спосіб 1: ${avg1} (${times1.join(" ")})`);
  } else {
    console.log("Спосіб 1: пропущено через довгий час виконання");
  }

  let times2 = [];
  for (let run = 0; run < 3; run++) {
    let start = performance.now();
    find6thByTop6Array(data);
    let end = performance.now();
    times2.push(Number((end - start).toFixed(2)));
  }
  let avg2 = ((times2[0] + times2[1] + times2[2]) / 3).toFixed(2);
  console.log(`Спосіб 2: ${avg2} (${times2.join(" ")})`);

  let times3 = [];
  for (let run = 0; run < 3; run++) {
    let start = performance.now();
    find6thBy6Passes(data);
    let end = performance.now();
    times3.push(Number((end - start).toFixed(2)));
  }
  let avg3 = ((times3[0] + times3[1] + times3[2]) / 3).toFixed(2);
  console.log(`Спосіб 3: ${avg3} (${times3.join(" ")})`);
}
