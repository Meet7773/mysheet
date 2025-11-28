function startp() {
    target = 5;
    for (let i = target; i > 0; i--) {
        let str = "* ";
        let space = "";
        console.log(space.repeat(target - i) + str.repeat(i));
    }
}

// startp();
// norepstar();
function norepstar(){
    let n = 5;
    let str = ""; let star = "*"; let space = "  ";
    for (let i = 1; i <= n; i++) {
        for (let j = 1; j <= i ; j++){
            str += star;

        }
        for (let k = 1; k <= n; k++){
            str += space;
        }
        str += "\n";
        
        
    }
    console.log(str);
}   


let pattern = [];
function num_patt(n) {
    let str = '';
    let space = '  ';
    for (let i = 1; i <= n; i++) {
        str = space.repeat(n - i);
        
        for (let j = 1; j <= i ; j++) {
            str += `${j} `;
        }

        for (let k = i - 1; k >= 1; k--) {
            str += `${k} `;
        }
        console.log(str);
        pattern.push(str);
    }
    // console.log(pattern)
    for (let i = pattern.length - 2; i >= 0; i --) {
        console.log(pattern[i]);
    }
}

// num_patt(5);

function my_coin(){
    /**
 * Finds the minimum number of coins required to make the target amount.
 * @param {number[]} coins - Array of available coin denominations.
 * @param {number} amount - The target amount.
 * @returns {number} Minimum number of coins, or -1 if the amount is unreachable.
 */
function minCoinChange(coins, amount) {
    // 1. Initialize DP array
    // dp[i] stores the minimum coins needed for amount i.
    // Fill with Infinity, as we are looking for the minimum.
    const dp = new Array(amount + 1).fill(Infinity);
    console.log(dp.length)
    
    // Base case: 0 coins needed for amount 0.
    dp[0] = 0; 
    
    // 2. Iterate through all amounts from 1 to the target
    for (let i = 1; i <= amount; i++) {
        
        // 3. For each amount 'i', iterate through all available coins 'c'
        for (const coin of coins) {
            
            // If the current coin can be used (i - coin is a valid previous amount)
            if (i - coin >= 0) {
                // Apply the recurrence relation:
                // The minimum coins for 'i' is the minimum of 
                // (coins needed for 'i' so far, OR coins for 'i - coin' + 1 coin)
                dp[i] = Math.min(dp[i], dp[i - coin] + 1);
                console.log(dp[i])
            }
        }
    }
    
    // 4. Return result
    // If dp[amount] is still Infinity, the amount is unreachable.
    console.log(dp)
    return dp[amount] === Infinity ? -1 : dp[amount];
}

// --- Usage Example ---
const denominations = [1, 5, 10, 25]; // Example coins
const targetAmount = 63; 

console.log(`Target Amount: $${targetAmount}`);
const minCoins = minCoinChange(denominations, targetAmount);

if (minCoins !== -1) {
    console.log(`Minimum coins needed: ${minCoins}`); // Output: 6
} else {
    console.log("Amount is unreachable.");
}

}

my_coin()