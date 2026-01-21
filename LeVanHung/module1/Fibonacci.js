/**
 * Module Fibonacci
 * @param {number} n - Vị trí trong dãy Fibonacci (n >= 0)
 * @param {boolean} flag - true: dùng đệ quy, false: dùng vòng lặp
 * @returns {number} - Số Fibonacci thứ n
 */
function Fibonacci(n, flag) {
    // Kiểm tra input
    if (n < 0) {
        throw new Error("n phải >= 0");
    }
    
    // Trường hợp cơ bản
    if (n === 0) return 0;
    if (n === 1) return 1;
    
    if (flag) {
        // Sử dụng đệ quy
        return Fibonacci(n - 1, flag) + Fibonacci(n - 2, flag);
    } else {
        // Sử dụng vòng lặp (hiệu quả hơn)
        let a = 0, b = 1;
        for (let i = 2; i <= n; i++) {
            let temp = a + b;
            a = b;
            b = temp;
        }
        return b;
    }
}

// Export module
module.exports = Fibonacci;

// Test cases
if (require.main === module) {
    console.log("=== Test Fibonacci Module ===");
    console.log("F(0, false) =", Fibonacci(0, false)); // 0
    console.log("F(1, false) =", Fibonacci(1, false)); // 1
    console.log("F(5, true) =", Fibonacci(5, true));   // 5
    console.log("F(10, false) =", Fibonacci(10, false)); // 55
    console.log("F(15, false) =", Fibonacci(15, false)); // 610
}