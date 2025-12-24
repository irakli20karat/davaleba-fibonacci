let fibonacci = n => {
    let f = [0];
    if (n <= 1) return f;
    f.push(1);
    for (let i = 2; i < n; i++) {
        f.push(f[i - 1] + f[i - 2]);
    }
    return f;
}

console.log(fibonacci(1));
console.log(fibonacci(5));
console.log(fibonacci(14));