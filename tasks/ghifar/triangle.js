function triagle(n) {
  if (typeof n === "number" && n > 0)
    for (let x = 1; x <= n; x++) {
      let num = "";
      for (let y = 1; y <= x; y++) {
        num += y;
      }
      console.log(parseInt(num));
    }else{
        console.log('parameter harus bertipe data nomor dan harus nomoe positif')
    }
}

triagle('abc');
triagle(-1);
triagle(1);
triagle(2);
triagle(5);
