/**
 * 求和工具函数
 * @param {number[]} numbers - 要相加的数字数组
 * @returns {number} - 求和结果
 */
function sum(numbers) {
  if (!Array.isArray(numbers) || numbers.length === 0) {
    throw new Error('请提供至少一个数字');
  }

  const result = numbers.reduce((total, num) => {
    if (typeof num !== 'number' || isNaN(num)) {
      throw new Error(`无效的数字: ${num}`);
    }
    return total + num;
  }, 0);

  return result;
}

module.exports = {
  sum
};

