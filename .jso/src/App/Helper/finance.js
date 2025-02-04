  var Finance = function Finance() {};
  var DATA = [{
    age: 20,
    percentage: 10
  }, {
    age: 25,
    percentage: 15
  }, {
    age: 30,
    percentage: 25
  }, {
    age: 35,
    percentage: 25
  }, {
    age: 40,
    percentage: 20
  }, {
    age: 45,
    percentage: 15
  }, {
    age: 50,
    percentage: 5
  }, {
    age: 55,
    percentage: 0
  }, {
    age: 60,
    percentage: -40
  }, {
    age: 65,
    percentage: -45
  }, {
    age: 70,
    percentage: -50
  }, {
    age: 75,
    percentage: -55
  }, {
    age: 80,
    percentage: -25
  }];
  var PERCENTAGE_DATA = [{
    age_diff: 5,
    percentage: 30.0
  }, {
    age_diff: 10,
    percentage: 37.5
  }, {
    age_diff: 15,
    percentage: 37.5
  }, {
    age_diff: 20,
    percentage: 37.5
  }, {
    age_diff: 25,
    percentage: 37.5
  }, {
    age_diff: 30,
    percentage: 40.0
  }, {
    age_diff: 35,
    percentage: 43.5
  }, {
    age_diff: 40,
    percentage: 47.0
  }];
  Finance.prototype.PV = function (rate, nper, pmt, fv, type) {
    type = typeof type === "undefined" ? 0 : type;
    fv = typeof fv === "undefined" ? 0 : fv;
    if (rate === 0) {
      return -pmt * nper - fv;
    } else {
      var tempVar = type !== 0 ? 1 + rate : 1;
      var tempVar2 = 1 + rate;
      var tempVar3 = Math.pow(tempVar2, nper);
      return -(fv + pmt * tempVar * ((tempVar3 - 1) / rate)) / tempVar3;
    }
  };
  Finance.prototype.NPER = function (rate, pmt, pv, fv, type) {
    type = typeof type === "undefined" ? 0 : type;
    fv = typeof fv === "undefined" ? 0 : fv;
    if (rate === 0) {
      if (pmt === 0) {
        return "Error - Payment cannot be 0";
      } else {
        return -(pv + fv) / pmt;
      }
    } else {
      var tempVar = type !== 0 ? pmt * (1 + rate) / rate : pmt / rate;
    }
    var tempVarFV = -fv + tempVar;
    var tempVarPV = pv + tempVar;
    if (tempVarFV < 0 && tempVarPV < 0) {
      tempVarFV = tempVarFV * -1;
      tempVarPV = tempVarPV * -1;
    } else if (tempVarFV <= 0 || tempVarPV <= 0) {
      return "Error - Cannot Calculate NPER";
    }
    var tempVar2 = rate + 1;
    return (Math.log(tempVarFV) - Math.log(tempVarPV)) / Math.log(tempVar2);
  };
  Finance.prototype.PMT = function (rate, nper, pv, fv, type) {
    type = typeof type === "undefined" ? 0 : type;
    fv = typeof fv === "undefined" ? 0 : fv;
    if (rate === 0) {
      return (-fv - pv) / nper;
    } else {
      var tempVar = type !== 0 ? 1 + rate : 1;
      var tempVar2 = rate + 1;
      var tempVar3 = Math.pow(tempVar2, nper);
      return (-fv - pv * tempVar3) / (tempVar * (tempVar3 - 1)) * rate;
    }
  };
  Finance.prototype.FV = function (rate, nper, pmt, pv, type) {
    type = typeof type === "undefined" ? 0 : type;
    if (rate === 0) {
      return -pv - pmt * nper;
    } else {
      var tempVar = type !== 0 ? 1 + rate : 1;
      var tempVar2 = 1 + rate;
      var tempVar3 = Math.pow(tempVar2, nper);
      return -pv * tempVar3 - pmt / rate * tempVar * (tempVar3 - 1);
    }
  };
  Finance.prototype.IPMT = function (rate, per, nper, pv, fv, type) {
    type = typeof type === "undefined" ? 0 : type;
    fv = typeof fv === "undefined" ? 0 : fv;
    var tempVar = type !== 0 ? 2 : 1;
    if (per <= 0 || per >= nper + 1) {
      return "Error - invalid Period";
    }
    if (type !== 0 && per === 1) {
      return 0;
    }
    var pmt = this.PMT(rate, nper, pv, fv, type);
    pv = type !== 0 ? pv + pmt : pv;
    var tempVarFV = this.FV(rate, per - tempVar, pmt, pv);
    return tempVarFV * rate;
  };
  Finance.prototype.PPMT = function (rate, per, nper, pv, fv, type) {
    if (per <= 0 || per >= nper + 1) {
      return "Error - invalid Period";
    }
    var pmt = this.PMT(rate, nper, pv, fv, type);
    var tempVarIPMT = this.IPMT(rate, per, nper, pv, fv, type);
    return pmt - tempVarIPMT;
  };
  Finance.prototype.NPV = function (rate) {
    var values = Array.prototype.slice.call(arguments).slice(1);
    var lowerBound = 0;
    var upperBound = values.length - 1;
    var tempVar = upperBound - lowerBound + 1;
    if (tempVar < 1) {
      return "Error - Invalid Values";
    }
    if (rate === -1) {
      return "Error - Invalid Rate";
    }
    return this.EVALNPV(rate, values, 0, lowerBound, upperBound);
  };
  Finance.prototype.IRR = function (values, guess) {
    guess = typeof guess === "undefined" ? 0.1 : guess;
    var epslMax = 0.0000001;
    var step = 0.00001;
    var iterMax = 39;
    if (guess <= -1) {
      return "Error - invalid guess";
    }
    if (values.length < 1) {
      return null;
    }
    var tempVar = values[0] > 0 ? values[0] : values[0] * -1;
    var i = 0;
    while (i < values.length) {
      if (Math.abs(values[i]) > tempVar) {
        tempVar = Math.abs(values[i]);
      }
      i++;
    }
    tempNpvEpsl = tempVar * epslMax * 0.01;
    tempRate0 = guess;
    tempNpv0 = this.InternalPV(values, tempRate0);
    var tempRate1 = tempNpv0 > 0 ? tempRate0 + step : tempRate0 - step;
    if (tempRate1 <= -1) {
      return "Error - invalid values";
    }
    var tempNpv1 = this.InternalPV(values, tempRate1);
    var i = 0;
    while (i <= iterMax) {
      if (tempNpv1 === tempNpv0) {
        tempRate0 = tempRate1 > tempRate0 ? tempRate0 - step : tempRate0 + step;
        tempNpv0 = this.InternalPV(values, tempRate0);
        if (tempNpv1 === tempNpv0) {
          return "Error - invalid values";
        }
      }
      tempRate0 = tempRate1 - (tempRate1 - tempRate0) * tempNpv1 / (tempNpv1 - tempNpv0);
      if (tempRate0 <= -1) {
        tempRate0 = (tempRate1 - 1) * 0.5;
      }
      tempNpv0 = this.InternalPV(values, tempRate0);
      tempVar = tempRate0 > tempRate1 ? tempRate0 - tempRate1 : tempRate1 - tempRate0;
      var tempVar2 = tempNpv0 > 0 ? tempNpv0 : tempNpv0 * -1;
      if (tempVar2 < tempNpvEpsl && tempVar < epslMax) {
        return tempRate0;
      }
      tempVar = tempNpv0;
      tempNpv0 = tempNpv1;
      tempNpv1 = tempVar;
      tempVar = tempRate0;
      tempRate0 = tempRate1;
      tempRate1 = tempVar;
      i++;
    }
    return "Error - iterMax exceeded";
  };
  Finance.prototype.RATE = function (nper, pmt, pv, fv, type, guess) {
    type = typeof type === "undefined" ? 0 : type;
    fv = typeof fv === "undefined" ? 0 : fv;
    guess = typeof guess === "undefined" ? 0.1 : guess;
    if (nper <= 0) {
      return "Error - invalid Period";
    }
    var epslMax = 0.0000001;
    var step = 0.00001;
    var iterMax = 128;
    var Rate0 = guess;
    var Y0 = this.EVALRATE(Rate0, nper, pmt, pv, fv, type);
    var Rate1 = Y0 > 0 ? Rate0 / 2 : Rate0 * 2;
    var Y1 = this.EVALRATE(Rate1, nper, pmt, pv, fv, type);
    var i = 0;
    while (i < iterMax) {
      if (Y1 === Y0) {
        Rate0 = Rate0 < Rate1 ? Rate0 - step : Rate0 - -0.00001;
        Y0 = this.EVALRATE(Rate0, nper, pmt, pv, fv, type);
      }
      if (Y1 === Y0) {
        return "#NUM!";
      }
      Rate0 = Rate1 - (Rate1 - Rate0) * Y1 / (Y1 - Y0);
      Y0 = this.EVALRATE(Rate0, nper, pmt, pv, fv, type);
      if (Math.abs(Y0) < epslMax) {
        return Rate0;
      } else {
        var tempVar = Y0;
        Y0 = Y1;
        Y1 = tempVar;
        tempVar = Rate0;
        Rate0 = Rate1;
        Rate1 = tempVar;
      }
      i++;
    }
  };
  Finance.prototype.EVALRATE = function (rate, nper, pmt, pv, fv, type) {
    if (rate === 0) {
      return pv + pmt * nper + fv;
    } else {
      var tempVar3 = rate + 1;
      var tempVar = Math.pow(tempVar3, nper);
      var tempVar2 = type !== 0 ? 1 + rate : 1;
      return pv * tempVar + pmt * tempVar2 * (tempVar - 1) / rate + fv;
    }
  };
  Finance.prototype.EVALNPV = function (rate, values, npvType, lowerBound, upperBound) {
    var tempVar = 1;
    var tempTotal = 0;
    var i = lowerBound;
    while (i <= upperBound) {
      var tempVar2 = values[i];
      tempVar = tempVar + tempVar * rate;
      if (!(npvType > 0 && tempVar2 > 0) || !(npvType < 0 && tempVar2 < 0)) {
        tempTotal = tempTotal + tempVar2 / tempVar;
      }
      i++;
    }
    return tempTotal;
  };
  Finance.prototype.InternalPV = function (values, guess) {
    guess = typeof guess === "undefined" ? 0.1 : guess;
    var lowerBound = 0;
    var upperBound = values.length - 1;
    var tempTotal = 0;
    var divRate = 1 + guess;
    while (lowerBound <= upperBound && values[lowerBound] === 0) {
      lowerBound++;
    }
    var i = upperBound;
    var step = -1;
    while (i >= lowerBound) {
      tempTotal = tempTotal / divRate;
      tempTotal = tempTotal + values[i];
      i = i + step;
    }
    return tempTotal;
  };
  Finance.prototype.SIP = function (year, miraReturns, total, stepSIP, status, lumpsum) {
    var caculated_lumpsum = [];
    if (lumpsum > 0) {
      var total_lumpsum = lumpsum;
      for (var tenure = 1; tenure <= year; tenure++) {
        var x = year - tenure <= 5 ? year - tenure : 5;
        var returns = miraReturns[x];
        var SI = parseFloat(returns) / 100 * Number(total_lumpsum);
        total_lumpsum = Number(SI) + Number(total_lumpsum);
        caculated_lumpsum.push(total_lumpsum);
      }
    } else {
      caculated_lumpsum = [0];
    }
    var sip = _getSipGenFunc(year, miraReturns, total, stepSIP, status, caculated_lumpsum);
    var result = sip._invoke();
    if (result.done == false) {
      return 0;
    } else {
      return parseInt(result.value);
    }
  };
  function* _getSipGenFunc(year, miraReturns, total, stepSIP, status, lumpsum) {
    if (status == true) {
      yield 0;
    } else if (total > 0) {
      var approximate_retruns_percentage = 0;
      for (var y = 1; y <= year; y++) {
        approximate_retruns_percentage = miraReturns[y < 6 ? y - 1 : 5] + approximate_retruns_percentage;
      }
      approximate_retruns_percentage = approximate_retruns_percentage / (year != 1) ? year : 2;
      var approximate_retruns_amount = total * (approximate_retruns_percentage / 100);
      var min = Math.round((total - approximate_retruns_amount) / (year * 12));
      var amount_index = min.toString().length;
      amount_index = amount_index * (amount_index * 10);
      var value = _binarySortSIP(min, year, stepSIP, total, miraReturns, lumpsum);
      return value;
    } else {
      return 0;
    }
  }
  Finance.prototype.CORPUS = function (expense, myAge, age, inflation, status) {
    var corpus = _getCorpusGenFunc(expense, myAge, age, inflation, status);
    var result = corpus._invoke();
    if (result.done == false) {
      return 0;
    } else {
      return result.value;
    }
  };
  Finance.prototype.LUMPSUM = function (lumpsum, miraReturns, tenure) {
    if (lumpsum > 0) {
      var total_lumpsum = lumpsum;
      for (var year = 1; year <= tenure; year++) {
        var selected_year = tenure - year > 5 ? 5 : tenure - year;
        var yearly_returns = miraReturns[selected_year];
        var SI = parseFloat(yearly_returns) / 100 * Number(total_lumpsum);
        total_lumpsum = (Number(SI) + Number(total_lumpsum)).toFixed();
      }
      return total_lumpsum;
    } else {
      return 0;
    }
  };
  function* _getCorpusGenFunc(expense, myAge, age, inflation, status) {
    if (status == true) {
      yield 0;
    } else {
      var yearly_expense = expense;
      var total_expense_increse = 0;
      if (expense != 0) {
        var corpus = 0;
        var _loop = function* _loop(age_controller) {
          var age_level = 2 + inflation;
          if (age_controller % 5 === 0) {
            var index = DATA.findIndex(function (item) {
              return item.age == age_controller;
            });
            if (index != -1) {
              age_level += DATA[index].percentage;
            }
          }
          total_expense_increse = age_level;
          total_expense_increse = (total_expense_increse + 100) / 100;
          yearly_expense = yearly_expense * total_expense_increse;
          if (age_controller >= age) {
            corpus = Number(corpus) + Number(yearly_expense.toFixed(2));
          }
        };
        for (var age_controller = myAge + 1; age_controller <= 80; age_controller++) {
          yield* _loop(age_controller);
        }
        var value = corpus.toFixed();
        return value;
      } else {
        return 0;
      }
    }
  }
  Finance.prototype.RETIREMENT_CORPUS = function (corpus, retirement_age, inflation) {
    var updated_corpus = 0;
    if (corpus > 0) {
      var until_age = 80;
      var year = until_age - Number(retirement_age);
      var percentage = 0;
      for (var index = 0; index < PERCENTAGE_DATA.length; index++) {
        if (PERCENTAGE_DATA[index].age_diff <= year && index != PERCENTAGE_DATA.length - 1 && PERCENTAGE_DATA[index + 1] != undefined && PERCENTAGE_DATA[index + 1].age_diff > year) {
          percentage = PERCENTAGE_DATA[index].percentage;
        } else if (year >= PERCENTAGE_DATA[PERCENTAGE_DATA.length - 1].age_diff) {
          percentage = PERCENTAGE_DATA[PERCENTAGE_DATA.length - 1].percentage;
        }
      }
      var compound_interest = 1 + inflation / 100;
      var temp = Math.pow(compound_interest, year * (percentage / 100));
      updated_corpus = corpus / temp;
    } else {}
    return updated_corpus.toFixed(0);
  };
  function _getSipAmount(amount, year, sp, total, miraReturns, lumpsum) {
    var finance = new Finance();
    var sip_amount = amount;
    var yearly_return = 0;
    var returns = 0;
    for (var inv_year = 1; inv_year <= year; inv_year++) {
      var step_sip = (100 + sp) / 100;
      if (inv_year == 1) {
        sip_amount = sip_amount * -1;
      } else {
        sip_amount = sip_amount * step_sip;
      }
      var x = year - inv_year < 5 ? year - inv_year : 5;
      returns = miraReturns[x];
      yearly_return = finance.FV(returns / 12 / 100, 12, sip_amount, yearly_return * -1, 1);
      if (total < yearly_return) {
        return yearly_return;
      }
    }
    return yearly_return;
  }
  ;
  function _binarySortSIP(sip_controller, year, stepSIP, total, miraReturns, lumpsum) {
    var _data = _getSipAmount(sip_controller / 1.05, year, stepSIP, total, miraReturns, lumpsum);
    if (Number(_data) > Number(total)) {
      return _binarySortSIP(sip_controller / 1.05, year, stepSIP, total, miraReturns, lumpsum);
    } else {
      for (var final_iteration = Number(sip_controller / 1.05); final_iteration <= sip_controller + 1; final_iteration = final_iteration + 1) {
        var new_data = _getSipAmount(final_iteration, year, stepSIP, total, miraReturns, lumpsum);
        if (new_data > total) {
          var remain_value = final_iteration.toFixed(0) % 10;
          final_iteration = final_iteration.toFixed(0);
          if (remain_value > 0) {
            var add_value = 10 - remain_value;
            return Number(final_iteration) + Number(add_value);
          } else {
            return final_iteration;
          }
        }
      }
    }
    return 0;
  }
  Finance.prototype.CHARTDATA = function (year, returns_data, sip, lumpsum, step_sip, i) {
    var finance = new Finance();
    if (lumpsum.length == 0) {
      lumpsum = 0;
    }
    var fd_returns = year > 5 ? returns_data["6"].fd : returns_data[year.toString()].fd;
    var calculated_sip = sip;
    var total_fd_Retruns = 0;
    var total_nifty_Retruns = 0;
    var current_fd_lumpsum = Number(lumpsum);
    var sip_value = 0;
    for (var year_controller = year; year_controller > 0; year_controller--) {
      if (year_controller != year) {
        calculated_sip = Number(calculated_sip) * Number(step_sip) / 100 + Number(calculated_sip);
      }
      sip_value += calculated_sip * 12;
      total_fd_Retruns = finance.FV(fd_returns / 12 / 100, 12, calculated_sip, total_fd_Retruns * -1, 1);
      if (lumpsum != 0) {
        var fd_lumpsum_interest = parseFloat(fd_returns) / 100 * Number(current_fd_lumpsum);
        current_fd_lumpsum = (Number(current_fd_lumpsum) + fd_lumpsum_interest).toFixed();
      }
    }
    total_fd_Retruns = (total_fd_Retruns * -1 + Number(current_fd_lumpsum)).toFixed();
    return {
      total_fd_Retruns: total_fd_Retruns,
      total_nifty_Retruns: total_nifty_Retruns
    };
  };
  module.exports = Finance;
