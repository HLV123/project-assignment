/**
 * Module Fibonacci - Implementation 2: Iteration (for loop)
 * @param {number} n - Vị trí trong dãy Fibonacci (n >= 0)
 * @param {boolean} flag - false: dùng vòng lặp (implementation này chỉ support false)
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
    
    // Implementation 2: Chỉ hỗ trợ vòng lặp
    if (flag === false) {
        // Sử dụng vòng lặp for
        let a = 0;  // F(0)
        let b = 1;  // F(1)
        
        for (let i = 2; i <= n; i++) {
            let temp = a + b;  // F(i) = F(i-1) + F(i-2)
            a = b;             // Shift: F(i-2) = F(i-1)
            b = temp;          // Shift: F(i-1) = F(i)
        }
        
        return b;
    } else {
        throw new Error("Implementation 2 chỉ hỗ trợ flag = false (vòng lặp)");
    }
}

// Export module
module.exports = Fibonacci;

// Test cases
if (require.main === module) {
    console.log("=== Implementation 2: Iteration (flag = false) ===");
    console.log("F(0, false) =", Fibonacci(0, false));   // 0
    console.log("F(1, false) =", Fibonacci(1, false));   // 1
    console.log("F(5, false) =", Fibonacci(5, false));   // 5
    console.log("F(10, false) =", Fibonacci(10, false)); // 55
    console.log("F(15, false) =", Fibonacci(15, false)); // 610
    console.log("F(20, false) =", Fibonacci(20, false)); // 6765
    console.log("F(30, false) =", Fibonacci(30, false)); // 832040
    
    console.log("\n=== Test với flag = true (sẽ báo lỗi) ===");
    try {
        Fibonacci(10, true);
    } catch (e) {
        console.log("Error:", e.message);
    }
}