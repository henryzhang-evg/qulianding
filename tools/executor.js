const { sum } = require('./sum');
const { calculate } = require('./calculate');
const { calculateWorkHours } = require('./workHours');

/**
 * 解析命令并执行对应的工具函数
 * @param {string} command - 用户输入的命令
 * @returns {Promise<string>} - 执行结果
 */
async function parseAndExecuteTool(command) {
  if (!command || typeof command !== 'string') {
    throw new Error('命令不能为空');
  }

  const trimmedCommand = command.trim().toLowerCase();

  // 解析求和命令: "求和 1,2,3" 或 "sum 1,2,3"
  if (trimmedCommand.startsWith('求和') || trimmedCommand.startsWith('sum')) {
    const numbersStr = trimmedCommand.replace(/^(求和|sum)\s*/i, '').trim();
    const numbers = parseNumbers(numbersStr);
    
    if (numbers.length === 0) {
      throw new Error('请提供要计算的数字，例如: 求和 1,2,3');
    }
    
    const result = sum(numbers);
    return `计算结果: ${numbers.join(' + ')} = ${result}`;
  }

  // 解析计算命令: "计算 1+2*3" 或 "calculate 1+2*3"
  if (trimmedCommand.startsWith('计算') || trimmedCommand.startsWith('calculate')) {
    const expression = trimmedCommand.replace(/^(计算|calculate)\s*/i, '').trim();
    
    if (!expression) {
      throw new Error('请提供要计算的表达式，例如: 计算 1+2*3');
    }
    
    try {
      const result = calculate(expression);
      return `计算结果: ${expression} = ${result}`;
    } catch (error) {
      throw new Error(`计算失败: ${error.message}`);
    }
  }

  // 解析工时计算命令: "工时 20" 或 "workhours 20" 或 "计算工时 20"
  if (trimmedCommand.startsWith('工时') || 
      trimmedCommand.startsWith('workhours') || 
      trimmedCommand.startsWith('计算工时')) {
    const daysStr = trimmedCommand.replace(/^(工时|workhours|计算工时)\s*/i, '').trim();
    
    if (!daysStr) {
      throw new Error('请提供出勤天数，例如: 工时 20');
    }
    
    const attendanceDays = parseFloat(daysStr);
    
    if (isNaN(attendanceDays)) {
      throw new Error(`无效的出勤天数: ${daysStr}`);
    }
    
    try {
      const workHours = calculateWorkHours(attendanceDays);
      return `工时计算: 出勤天数 ${attendanceDays} 天 × 4.26 = ${workHours} 小时`;
    } catch (error) {
      throw new Error(`工时计算失败: ${error.message}`);
    }
  }

  // 如果没有匹配的工具，返回帮助信息
  return `可用工具:
1. 求和 - 格式: 求和 1,2,3 或 sum 1,2,3
2. 计算 - 格式: 计算 1+2*3 或 calculate 1+2*3
3. 工时 - 格式: 工时 20 或 workhours 20 或 计算工时 20

示例:
- @工具小助手 求和 1,2,3
- @工具小助手 计算 10+20*2
- @工具小助手 工时 20`;
}

/**
 * 解析数字字符串
 * @param {string} numbersStr - 数字字符串，如 "1,2,3" 或 "1 2 3"
 * @returns {number[]} - 数字数组
 */
function parseNumbers(numbersStr) {
  // 支持逗号、空格、中文逗号分隔
  const numbers = numbersStr
    .split(/[,，\s]+/)
    .map(num => num.trim())
    .filter(num => num !== '')
    .map(num => {
      const parsed = parseFloat(num);
      if (isNaN(parsed)) {
        throw new Error(`无效的数字: ${num}`);
      }
      return parsed;
    });
  
  return numbers;
}

module.exports = {
  parseAndExecuteTool
};

