function mean(scores) {
  
  if (scores.length === 0) {
    return 0;
  }
  
  
  const sum = scores.reduce((accumulator, currentValue) => {
    return accumulator + currentValue;
  }, 0);  
  
  
  return sum / scores.length;
}
module.exports = { mean };