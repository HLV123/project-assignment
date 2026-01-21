/**
 * Module Fibonacci - Implementation 1: Recursion
 * @param {number} n - Vị trí trong dãy Fibonacci (n >= 0)
 * @param {boolean} flag - true: dùng đệ quy (implementation này chỉ support true)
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
    
    // Implementation 1: Chỉ hỗ trợ đệ quy
    if (flag === true) {
        // Đệ quy thuần túy: F(n) = F(n-1) + F(n-2)
        return Fibonacci(n - 1, flag) + Fibonacci(n - 2, flag);
    } else {
        throw new Error("Implementation 1 chỉ hỗ trợ flag = true (đệ quy)");
    }
}

// Export module
module.exports = Fibonacci;

// Test cases
if (require.main === module) {
    console.log("=== Implementation 1: Recursion (flag = true) ===");
    console.log("F(0, true) =", Fibonacci(0, true));   // 0
    console.log("F(1, true) =", Fibonacci(1, true));   // 1
    console.log("F(5, true) =", Fibonacci(5, true));   // 5
    console.log("F(10, true) =", Fibonacci(10, true)); // 55
    console.log("F(15, true) =", Fibonacci(15, true)); // 610
    
    console.log("\n=== Test với flag = false (sẽ báo lỗi) ===");
    try {
        Fibonacci(10, false);
    } catch (e) {
        console.log("Error:", e.message);
    }
}