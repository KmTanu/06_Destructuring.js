//  using spread operator

      const arr = [1, 2, 3];
      const clone = [...arr];
      console.log(clone);
      console.log(arr);
      arr.push(6);
      clone.push(7);
      console.log(clone);
      console.log(arr);