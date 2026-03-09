const nums = [1, 2, 2, 3];
const target = 4;
const len = nums.length;

const dp = Array.from({ length: len }, () =>
    Array(target + 1).fill(0)
);

function solve(ind, target) {
    if (target === 0) return 1;

    if (ind === 0) return nums[0] === target ? 1 : 0;

    if (dp[ind][target] !== 0) return dp[ind][target];

    let take = 0;

    if (nums[ind] <= target) {
        take = solve(ind - 1, target - nums[ind]);
    }

    const skip = solve(ind - 1, target);

    dp[ind][target] = take + skip

    return dp[ind][target]
}

console.log(solve(len - 1, target));
console.log(dp);