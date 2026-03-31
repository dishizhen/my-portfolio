const { createCanvas } = require('canvas');

// 创建 400x400 的画布
const canvas = createCanvas(400, 400);
const ctx = canvas.getContext('2d');

// 渐变背景
const gradient = ctx.createLinearGradient(0, 0, 400, 400);
gradient.addColorStop(0, '#6366f1'); // Indigo-500
gradient.addColorStop(0.5, '#a855f7'); // Purple-500
gradient.addColorStop(1, '#ec4899'); // Pink-500

// 绘制圆形背景
ctx.beginPath();
ctx.arc(200, 200, 200, 0, 2 * Math.PI);
ctx.fillStyle = gradient;
ctx.fill();

// 绘制简化的头像剪影
ctx.fillStyle = '#ffffff';
ctx.beginPath();

// 头部
ctx.arc(200, 160, 60, 0, 2 * Math.PI);

// 肩膀
ctx.moveTo(140, 220);
ctx.quadraticCurveTo(200, 320, 260, 220);
ctx.quadraticCurveTo(260, 220, 260, 260);
ctx.quadraticCurveTo(200, 340, 140, 260);
ctx.quadraticCurveTo(140, 220, 140, 220);

ctx.fill();

// 保存图片
const buffer = canvas.toBuffer('image/jpeg', { quality: 0.9 });

// 写入文件
const fs = require('fs');
fs.writeFileSync('public/avatar.jpg', buffer);

console.log('头像已生成: public/avatar.jpg');
