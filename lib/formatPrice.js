export const formatToJPY = (price) => {
  if (typeof price !== 'number' || isNaN(price)) {
    return '¥0';
  }
  
  const jpyPrice = Math.round(price * 150);
  
  return `¥${jpyPrice.toLocaleString('ja-JP')}`;
};
