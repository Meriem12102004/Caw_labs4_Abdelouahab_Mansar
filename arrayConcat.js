
function arrayToString(array) {
  return array.toString();
}

function arrayJoin(array) {
  return array.join();
}

function arrayJoinEmpty(array) {
  return array.join('');
}

module.exports = { 
  arrayToString, 
  arrayJoin, 
  arrayJoinEmpty 
};