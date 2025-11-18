/**
 * 计算工时工具函数
 * 公式：出勤天数 * 4.26
 * @param {number} attendanceDays - 出勤天数
 * @returns {number} - 工时（小时）
 */
function calculateWorkHours(attendanceDays) {
  if (typeof attendanceDays !== 'number' || isNaN(attendanceDays)) {
    throw new Error('出勤天数必须是数字');
  }

  if (attendanceDays < 0) {
    throw new Error('出勤天数不能为负数');
  }

  const workHours = attendanceDays * 4.26;
  
  // 保留两位小数
  return Math.round(workHours * 100) / 100;
}

module.exports = {
  calculateWorkHours
};

