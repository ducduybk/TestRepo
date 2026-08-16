// time.js

const now = new Date();

const vietnamTime = now.toLocaleString('vi-VN', {
  timeZone: 'Asia/Ho_Chi_Minh',
  dateStyle: 'full',
  timeStyle: 'medium',
});

const tokyoTime = now.toLocaleString('ja-JP', {
  timeZone: 'Asia/Tokyo',
  dateStyle: 'full',
  timeStyle: 'medium',
});

console.log('VN    :', vietnamTime);
console.log('Tokyo :', tokyoTime);