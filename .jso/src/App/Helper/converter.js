  Object.defineProperty(exports, "__esModule", {
    value: true
  });
  exports._amountFormat = _amountFormat;
  exports._getAge = exports._formatToRupees = exports._amountInWords = undefined;
  var _formatToRupees = exports._formatToRupees = function _formatToRupees(val) {
    var amount = Number(val).toFixed();
    amount = amount.toString();
    var last_three = amount.substring(amount.length - 3);
    var other_numbers = amount.substring(0, amount.length - 3);
    if (other_numbers != '') last_three = ',' + last_three;
    var res = other_numbers.replace(/\B(?=(\d{2})+(?!\d))/g, ",") + last_three;
    return res;
  };
  function _amountFormat(val) {
    var value = Math.floor(val * 100) / 100;
    value = value.toString().split('.');
    var lastThree = value[0].substring(value[0].length - 3);
    var otherNumbers = value[0].substring(0, value[0].length - 3);
    var decimalValue = value[1] != undefined ? Number('0.' + value[1]).toFixed(2).replace(/^0+/, '') : '.00';
    if (otherNumbers != '' && otherNumbers != '-') lastThree = ',' + lastThree;
    var res = otherNumbers.replace(/\B(?=(\d{2})+(?!\d))/g, ",") + lastThree + decimalValue;
    return res;
  }
  ;
  var _amountInWords = exports._amountInWords = function _amountInWords(val) {
    if (val >= 10000000) {
      val = (val / 10000000).toFixed() + ' crore';
    } else if (val >= 100000) {
      val = (val / 100000).toFixed() + ' Lac';
    } else if (val >= 1000) {
      val = (val / 1000).toFixed() + ' k';
    }
    return val;
  };
  var _getAge = exports._getAge = function _getAge(dateString) {
    var today = new Date();
    var birthDate = new Date(dateString);
    var age = today.getFullYear() - birthDate.getFullYear();
    var m = today.getMonth() - birthDate.getMonth();
    if (m < 0 || m === 0 && today.getDate() < birthDate.getDate()) {
      age--;
    }
    return age;
  };
