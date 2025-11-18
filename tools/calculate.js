/**
 * 计算表达式工具函数
 * 注意：使用 eval 有安全风险，仅用于演示
 * 生产环境应使用更安全的表达式解析库
 * @param {string} expression - 数学表达式，如 "1+2*3"
 * @returns {number} - 计算结果
 */
function calculate(expression) {
  if (!expression || typeof expression !== 'string') {
    throw new Error('表达式不能为空');
  }

  // 移除所有空格
  const cleanExpression = expression.replace(/\s/g, '');

  // 验证表达式只包含数字和运算符
  if (!/^[0-9+\-*/().\s]+$/.test(cleanExpression)) {
    throw new Error('表达式包含非法字符，只支持数字和 +、-、*、/、() 运算符');
  }

  try {
    // 使用 Function 构造函数比 eval 稍微安全一些
    const result = Function(`"use strict"; return (${cleanExpression})`)();
    
    if (typeof result !== 'number' || isNaN(result) || !isFinite(result)) {
      throw new Error('计算结果无效');
    }

    return result;
  } catch (error) {
    throw new Error(`表达式计算失败: ${error.message}`);
  }
}

module.exports = {
  calculate
};

