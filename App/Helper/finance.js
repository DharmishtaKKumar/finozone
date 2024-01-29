// # tvm-financejs
//
// --------------------------------------------------------------------
// ## Variables:
//
// pv = present value
// fv = future value
// pmt = regular payment (must be equal in total value for all periods)
// nper = number of periods
// per = specific period
// rate = interest rate per the period
// type = when payments are due
//        0 = end of period (default)
//        1 = beginning of period
// guess = in the rate function, an estimate of the rate.  Guesses
//         typically improve the accuracy of the rate calculation.
//
// ---------------------------------------------------------------------
//


//Initialize a Finance Class
var Finance = function() {};

const DATA= [
    {age: 20, percentage: 10},  
    {age: 25, percentage: 15},
    {age: 30, percentage: 25},
    {age: 35, percentage: 25},
    {age: 40, percentage: 20},
    {age: 45, percentage: 15},
    {age: 50, percentage: 5},
    {age: 55, percentage: 0},
    {age: 60, percentage: -40},
    {age: 65, percentage: -45},
    {age: 70, percentage: -50},
    {age: 75, percentage: -55},
    {age: 80, percentage: -25},
]

const PERCENTAGE_DATA = [
  {age_diff: 5, percentage:	30.0},
  {age_diff: 10, percentage:	37.5},
  {age_diff: 15, percentage:	37.5},
  {age_diff: 20, percentage:	37.5},
  {age_diff: 25, percentage:	37.5},
  {age_diff: 30, percentage:	40.0},
  {age_diff: 35, percentage:	43.5},
  {age_diff: 40, percentage:	47.0},
]

// --------------------------------------------------------------------
// Calculates the present value based on rate, payment,
// and number of periods.  Future value and type
// (0 as in arrears, 1 as in advance) are optional fields.
//
// ## Math:
//
//          -fv + pmt*(1_rate*type) / ( (1+rate)^nper-1) / rate
//    pv = ------------------------------------------------------
//                         (1 + rate) ^ nper
//
// If rate equals zero, there is no time value of money
// Calculations needed, and the function returns:
//
//    pv = -fv - pmt * nper
//
// Returns a number.
// --------------------------------------------------------------------
//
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

// --------------------------------------------------------------------
// Calculates the number of periods based on rate, payment,
// present value (as a negative).  Future value and type
// (0 as in arrears, 1 as in advance) are optional fields.
//
// ## Math:
//
//                       -fv + pmt*(1_rate*type) / rate
//     (1+rate)^nper = ----------------------------------
//                        pv + pmt*(1+rate*type) / rate
//
// This output is then used in the log function.
//
// If rate equals zero, there is no time value of money
// Calculations needed, and the function returns:
//
//     nper = (-fv - pv) / pmt
//
// Returns either a number or error message (as string).
// --------------------------------------------------------------------
//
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

  // Test to ensure values fit within log() function
  if (tempVarFV < 0 && tempVarPV < 0) {
    tempVarFV = tempVarFV * -1;
    tempVarPV = tempVarPV * -1;
  } else if (tempVarFV <=0 || tempVarPV <= 0) {
    return "Error - Cannot Calculate NPER";
  }

  var tempVar2 = rate + 1;

  return (Math.log(tempVarFV) - Math.log(tempVarPV)) / Math.log(tempVar2);
};

// --------------------------------------------------------------------
// Calculates the value of the payment based on rate, periods,
// present value (as a negative).  Future value and type
// (0 as in arrears, 1 as in advance) are optional fields.
//
// ## Math:
//
//                                          (1+rate)^nper - 1
//  pv * (1+rate)^nper + pmt*(1+rate*type)*------------------ + fv = 0
//                                                rate
// If rate equals zero:
// pv + pmt*nper + fv = 0
//
//           (-fv - pv*(1+rate)^nper) * rate
//  pmt = ---------------------------------------
//         (1+rate*type) * ( (1+rate)^nper - 1 )
//
// If rate equals zero::
//
//  pmt = (-fv - pv) / nper
//
// Returns a number.
// --------------------------------------------------------------------
//
Finance.prototype.PMT = function (rate, nper, pv, fv, type) {
  type = typeof type === "undefined" ? 0 : type;
  fv = typeof fv === "undefined" ? 0 : fv;
  
  if (rate === 0) {
    return (-fv - pv) / nper;
  } else {

    var tempVar = type !== 0 ? 1 + rate : 1;
    var tempVar2 = rate + 1;
    var tempVar3 = Math.pow(tempVar2, nper);

    return ((-fv - pv * tempVar3) / (tempVar * (tempVar3 - 1))) * rate;
  }
};

// --------------------------------------------------------------------
// This function returns the calculated future value given a set of
// transaction terms. It takes rate, number of periods, payment, and
// present value as inputs. Type is an optional input as well.
//
// ## Math:
//
//                                              (1+rate)^nper -1
//  fv = -pv*(1+rate)^nper - pmt*(1+rate*type)*------------------
//                                                   rate
//
// If rate equals 0, there is no time value of money consideration and
// fv = -pv - pmt * nper
//
// Returns a number.
// --------------------------------------------------------------------
//
Finance.prototype.FV = function (rate, nper, pmt, pv, type) {
  type = typeof type === "undefined" ? 0 : type;

  if (rate === 0) {
    return -pv - pmt * nper;
  } else {
    
    var tempVar = type !== 0 ? 1 + rate : 1;
    var tempVar2 = 1 + rate;
    var tempVar3 = Math.pow(tempVar2, nper);

    return -pv * tempVar3 - (pmt / rate) * tempVar * (tempVar3 - 1);
  }
};

// --------------------------------------------------------------------
// This function will calculate the interest portion of a payment
// for a given period of a set payment stream. It takes rate, the
// specific period, total number of periods, and present value as
// inputs.  It also has future value and type as optional inputs.
//
// The formula leverages the PMT and FV formulas. Essentially,
// it calculates what the future value is at the start of the target
// period. Since rate is constant for the period, fv * rate will
// provide the interest portion during that period.
// 
// If the period is set as 1 and payments are due in advance (type = 1)
// then no interest is due and the function returns 0.
//
// ## Math:
//
// IF payments are in arrears (type === 0), then:
//   IPMT = fv(per-1)*rate
// Else
//   IPMT = FV(per-2)*rate
//
// Returns either a number or error (as string).
// --------------------------------------------------------------------
//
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

// --------------------------------------------------------------------
// This function calculates the portion of a regular payment that is
// applied to principal based on rate, which period to calculate, the
// total number of periods, and the present value.  The future value and
// type are optional.
//
// ## Math:
//
// Since a regular payment is the essentially the Interest Payment plus
// the Principal Payment:
//
// ppmt = pmt - ipmt
//
// Returns either a number or error message (as string).
// --------------------------------------------------------------------
//
Finance.prototype.PPMT = function (rate, per, nper, pv, fv, type) {
  if (per <= 0 || per >= nper + 1) {
    return "Error - invalid Period";
  }

  var pmt = this.PMT(rate, nper, pv, fv, type);
  var tempVarIPMT = this.IPMT(rate, per, nper, pv, fv, type);

  return pmt - tempVarIPMT;
};

// --------------------------------------------------------------------
// This function calculates the net present value of a series of
// payments at a constant rate.  It uses the helper function, EVALNPV,
// to assist in determining the value.  Between this function and
// EVALNPV, the math is as follows:
//
// ## Math:
//
//         Value 1        Value 2             Value N
//  npv = ---------- + ------------- + ... -------------
//        (1 + rate)   (1 + rate)^2         (1 + rate)^N
//
// Returns either a number or error message (as string).
// --------------------------------------------------------------------
//
Finance.prototype.NPV = function (rate) {
  var values = Array.prototype.slice.call(arguments).slice(1);

  var lowerBound = 0;
  var upperBound = values.length -1;
  var tempVar = upperBound - lowerBound + 1;

  if (tempVar < 1) {
    return "Error - Invalid Values"
  }

  if (rate === -1) {
    return "Error - Invalid Rate"
  }

  return this.EVALNPV(rate, values, 0, lowerBound, upperBound);
};

// --------------------------------------------------------------------
// This function calculates the Internal Rate of Return (IRR) of a
// series of regular cash flows.  Negative values represent
// investments, and positive values represent returns.
//
// ## Math:
//
// Essentially, the algorithm uses the secant method to find a rate
// where the net present value is equal to 0, stepping through the
// calculations iteratively.  Once the rate is within the Epsilon
// tolerance, the approximate rate is returned.
//
// Returns either a number or error message (as string).
// --------------------------------------------------------------------
//
Finance.prototype.IRR = function(values, guess) {
  guess = typeof guess === "undefined" ? 0.1 : guess;

  var epslMax = 0.0000001;
  var step = 0.00001;
  var iterMax = 39;

  //Check for valid inputs
  if (guess <= -1) {
    return "Error - invalid guess";
  }

  if (values.length < 1) {
    return null;
  }

  //Scale up the Epsilon Max based on cash flow values
  var tempVar = values[0] > 0 ? values[0] : values[0] * -1;
  var i = 0;

  while (i < values.length) {
    if (Math.abs(values[i]) > tempVar) {
      tempVar = Math.abs(values[i]);
    }
    i++;
  }

  tempNpvEpsl = tempVar * epslMax * 0.01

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

    //Secant method
    if (tempRate0 <= -1) {
      tempRate0 = (tempRate1 - 1) * 0.5;
    }

    //Give the algorithm a second chance...
    tempNpv0 = this.InternalPV(values, tempRate0);
    tempVar = tempRate0 > tempRate1 ? tempRate0 - tempRate1 : tempRate1 - tempRate0;
    
    var tempVar2 = tempNpv0 > 0 ? tempNpv0 : tempNpv0 * -1;

    //Test for npv = 0 and rate convergence
    if (tempVar2 < tempNpvEpsl && tempVar < epslMax) {
      return tempRate0;
    }
    //Transfer values and try again...
    tempVar = tempNpv0;
    tempNpv0 = tempNpv1;
    tempNpv1 = tempVar;
    tempVar = tempRate0;
    tempRate0 = tempRate1;
    tempRate1 = tempVar;

    i++;

  }
  return "Error - iterMax exceeded"
};
// --------------------------------------------------------------------
// This function returns the estimated contract rate based on the
// Number of periods, the regular payment, and the present value.
// Future value, type, and guess (an estimate for the rate) are
// optional.
//
// This function is not as simple as the other functions, since it
// is not possible to solve for rate algebraically. The formula
// leverages a secant method of approximation using guess (either
// provided by the user or defaulted to 10%) as a starting point.
//
// ## Math:
//
// Use Guess to determine Rate0 and Rate1.  Use the helper function
// EVALRATE to determine Y0 and Y1 respectively.
//
//  Iterate through:
//                                             Y0
//   New Rate0 = Rate1 - (Rate1 - Rate0) * -----------
//                                          (Y1 - Y0)
//
// Get new Y0.  Move New Rate0 to Rate1 and repeat.
// Stop when the absolute value of Y0 < epsilon max tolerance.
//
// Returns either a number or an error (as string).
// --------------------------------------------------------------------
//
Finance.prototype.RATE = function(nper, pmt, pv, fv, type, guess) {
  type = typeof type === "undefined" ? 0 : type;
  fv = typeof fv === "undefined" ? 0 : fv;
  guess = typeof guess === "undefined" ? 0.1 : guess;

  if (nper <= 0) {
    return "Error - invalid Period"
  }

  // Variables for epsilon max and step from Microsoft reference docs.
  var epslMax = 0.0000001;
  var step = 0.00001;
  // Microsoft reference docs show 40 iterations (i = 0 to 39)
  // But I was running into undefined errors when the Guess was
  // Far off the actual Rate.  Increasing the iterations to 129
  // (i = 0 to 128) allowed enough iterations to get rates
  // Within 8 decimal places of Excel for my test suite.
  var iterMax = 128;

  var Rate0 = guess;
  var Y0 = this.EVALRATE(Rate0, nper, pmt, pv, fv, type);

  var Rate1 = Y0 > 0 ? Rate0 / 2 : Rate0 * 2;
  var Y1 = this.EVALRATE(Rate1, nper, pmt, pv, fv, type);

  var i = 0;

  while (i < iterMax) {
    if (Y1 === Y0) {
      Rate0 = Rate0 < Rate1 ? Rate0 - step : Rate0 - step * -1;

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

// --------------------------------------------------------------------
// EVALRATE is a local helper function for the
// RATE calculation.  It follows a similar
// Pattern to the PMT formula above.
// --------------------------------------------------------------------
//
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

// --------------------------------------------------------------------
// EVALNPV is a local helper function for the
// NPV calculation.
// --------------------------------------------------------------------
//
Finance.prototype.EVALNPV = function (rate, values, npvType, lowerBound, upperBound) {
  var tempVar = 1;
  var tempTotal = 0;
  var i = lowerBound;

  while (i <= upperBound) {
    var tempVar2 = values[i];
    tempVar = tempVar + tempVar * rate;

    if (! (npvType > 0 &&  tempVar2 > 0) || ! (npvType < 0 && tempVar2 < 0)) {
      tempTotal = tempTotal + tempVar2 / tempVar;
    }
    i++
  }
  return tempTotal
};

// --------------------------------------------------------------------
// InternalPV is a local helper function for the
// IRR calculation.
// --------------------------------------------------------------------
//
Finance.prototype.InternalPV = function (values, guess) {
	guess = typeof guess === "undefined" ? 0.1 : guess;

	var lowerBound = 0;
	var upperBound = values.length - 1;

	var tempTotal = 0
	var divRate = 1 + guess;

	while (lowerBound <= upperBound && values[lowerBound] === 0) {
		lowerBound++;
	}

	var i = upperBound;
	var step = -1

	while (i >= lowerBound) {
		tempTotal = tempTotal / divRate;
		tempTotal = tempTotal + values[i];
		i = i + step;
	}
	return tempTotal;
}

// SIP
// year, miraReturns, total, stepSIP, false, 100
Finance.prototype.SIP = function (year, miraReturns, total, stepSIP, status, lumpsum) {
	let caculated_lumpsum = []
	if (lumpsum > 0) {
    	let total_lumpsum = lumpsum;
		
  		for (let tenure= 1; tenure <= year; tenure ++) {
      		let x = (year - tenure) <= 5 ? year-tenure: 5;
      		var returns = miraReturns[x];
      		let SI = ((parseFloat(returns) /100) * Number(total_lumpsum)) 
      		total_lumpsum = Number(SI) + Number(total_lumpsum);
			caculated_lumpsum.push(total_lumpsum)
  		}
  } else {
		caculated_lumpsum = [0]
	}
  	const sip = _getSipGenFunc(year, miraReturns, total, stepSIP, status, caculated_lumpsum);
  	let result= sip._invoke();

  	if (result.done == false) {
    	return 0
  	} else {
    	return (parseInt(result.value));
  	}
}

function * _getSipGenFunc(year, miraReturns, total , stepSIP, status, lumpsum) {
	if (status == true) {
		yield 0
	} else if (total > 0) {
		let approximate_retruns_percentage = 0;
		for (let y= 1; y <= year; y++) {
			approximate_retruns_percentage = miraReturns[y < 6 ? y-1 : 5] + approximate_retruns_percentage;
		}
		approximate_retruns_percentage = approximate_retruns_percentage/(year != 1)? year : 2 ;
		let approximate_retruns_amount = total * (approximate_retruns_percentage/100);
		let min = Math.round((total - approximate_retruns_amount) / (year * 12));
		let amount_index = min.toString().length;
		amount_index = amount_index * (amount_index * 10);
    	let value=  _binarySortSIP(min, year, stepSIP, total, miraReturns, lumpsum)
    	return (value);
	}  else {
		return (0)
	}
}

// corpus
Finance.prototype.CORPUS = function (expense, myAge, age, inflation, status) {

  const corpus = _getCorpusGenFunc(expense, myAge, age, inflation, status);
  let result= corpus._invoke();
  if (result.done == false) {
    return 0
  } else {
    return (result.value);
  }
}

Finance.prototype.LUMPSUM = function  (lumpsum, miraReturns, tenure) {
  	if (lumpsum > 0) {
    	let total_lumpsum = lumpsum;
  		for (let year=1; year <= tenure; year ++) {
      		let selected_year = (tenure - year) > 5 ? 5 : tenure - year;
      		let yearly_returns = miraReturns[selected_year];

      		let SI = ((parseFloat(yearly_returns) /100) * Number(total_lumpsum)) 
      		total_lumpsum =( Number(SI) + Number(total_lumpsum)).toFixed();
  		}
	  	return total_lumpsum;
  	} else {
    	return 0;
  	}
}

function * _getCorpusGenFunc(expense, myAge, age, inflation, status) { 
	if (status == true) {
		yield 0 
	} else {
		let yearly_expense= expense;
		let total_expense_increse= 0;
		// let yearly_increment= 2.5;
    
		if (expense != 0) {
			let corpus = 0;
			for (let age_controller= myAge+1; age_controller <= 80; age_controller++) {
				let age_level= 2 + inflation;

				if (age_controller % 5 === 0) {
					let index = DATA.findIndex((item)=> item.age == age_controller);
					if (index != -1) {
						age_level +=  DATA[index].percentage;
					}
				}
				// total_expense_increse= inflation+yearly_increment+age_level;
				// total_expense_increse = inflation+age_level;

				total_expense_increse = age_level;
				total_expense_increse= (total_expense_increse+100)/100;
				yearly_expense = yearly_expense*(total_expense_increse);
				if (age_controller >= age) {
				  corpus = Number(corpus) + Number(yearly_expense.toFixed(2));
				}
			}

			let value= corpus.toFixed()
			return (value);

		} else {
			return (0);
		}
  	}
}

Finance.prototype.RETIREMENT_CORPUS = function  (corpus, retirement_age, inflation) {
let updated_corpus = 0;
if (corpus > 0) {
	let until_age = 80;
	let year = until_age - Number(retirement_age);
	let percentage= 0;
	
	for (let index = 0; index < PERCENTAGE_DATA.length; index++) {
		if (PERCENTAGE_DATA[index].age_diff <= year &&( index != PERCENTAGE_DATA.length -1 && (PERCENTAGE_DATA[index + 1] != undefined && PERCENTAGE_DATA[index + 1].age_diff > year)) ) {
			percentage= PERCENTAGE_DATA[index].percentage;
		} else if (year >= PERCENTAGE_DATA[PERCENTAGE_DATA.length -1].age_diff) {
			percentage = PERCENTAGE_DATA[PERCENTAGE_DATA.length -1].percentage
		}		
	}
    let compound_interest = (1+inflation/100);
    let temp = Math.pow(compound_interest, ((year*(percentage/100))))
    updated_corpus = corpus/temp;
  } else {
    // console.log("corpus is less than 0", corpus);
  }
  return updated_corpus.toFixed(0);
}



// function _getTotalLumpsum (lumpsum, miraReturns, tenure) {
// 	let total_lumpsum = lumpsum;
//   	for (let year=tenure; year > 0; year --) {
//     	let tenure  = year - 1;
//     	if (year > 6) {
//       		tenure = 5
//     	}
//     	let yearly_retruns = miraReturns[tenure];
// 		total_lumpsum = Number((Number(yearly_retruns)) * total_lumpsum/100) + total_lumpsum
//   	}
// 	return total_lumpsum
// }

// get sip amount - helper function
function _getSipAmount (amount, year, sp, total, miraReturns, lumpsum) {
	const finance = new Finance();
	let sip_amount = amount;
	let yearly_return = 0;
	let returns = 0;
	for (let inv_year = 1; inv_year <= year; inv_year++) {
		
		let step_sip = (100+sp)/100;
		if (inv_year == 1) {
			sip_amount = sip_amount * -1;
		} else {
			sip_amount = (sip_amount * step_sip);
		}

    	let x = (year - inv_year) < 5 ? year - inv_year: 5;
		returns = miraReturns[x];
    	yearly_return = finance.FV(((returns/12)/100), 12, sip_amount, yearly_return * -1, 1);
		if (total  < yearly_return) {
			return yearly_return
		}
	}
	return yearly_return
};

function _binarySortSIP(sip_controller, year, stepSIP, total, miraReturns, lumpsum) {
	let _data=  _getSipAmount(sip_controller/1.05, year, stepSIP, total, miraReturns, lumpsum);
	// console.log('_data :: ',_data, sip_controller, total)
	if (Number(_data) > Number(total)) {
		// console.log('True block')
		return(_binarySortSIP(sip_controller/1.05, year, stepSIP, total, miraReturns, lumpsum));
	} else {
		// console.log('False block') 
		for (let final_iteration =  Number(sip_controller/1.05) ; final_iteration <=  sip_controller+1; final_iteration = final_iteration +1) {
			let new_data = _getSipAmount(final_iteration, year, stepSIP, total, miraReturns, lumpsum);    
			// console.log('False block',new_data, total, final_iteration)  
			if (new_data > total) {
				let remain_value= final_iteration.toFixed(0) % 10;
				final_iteration= final_iteration.toFixed(0);
				if (remain_value > 0) {                                         // ceiling value to 10
					let add_value = 10 - remain_value;                             // ceiling value to 10
					return Number(final_iteration) + Number(add_value);            // ceiling value to 10
				} else {                                                        // ceiling value to 10
					return(final_iteration)
				}   
			}
		}
	}
	return 0
}

// get chart return 
Finance.prototype.CHARTDATA = function (year, returns_data, sip, lumpsum, step_sip, i) {

	const finance = new Finance();
	if (lumpsum.length == 0) {
		lumpsum = 0;	
	}
	let fd_returns =  (year > 5)? returns_data["6"].fd : returns_data[year.toString()].fd;
	let calculated_sip = sip; // SIP variable for step calculation
	let total_fd_Retruns = 0; 
	let total_nifty_Retruns = 0;
	let current_fd_lumpsum = Number(lumpsum);
	let sip_value = 0; // sip variable for yearly data (calculated_sip * 12)
    for (let year_controller= year; year_controller > 0; year_controller--) {
        
        if (year_controller != year) {
          calculated_sip = (Number(calculated_sip) * Number(step_sip)/100) + Number(calculated_sip)
        }
        // fd calculation
        sip_value +=  calculated_sip * 12;
        total_fd_Retruns = finance.FV((fd_returns /12)/100, 12, calculated_sip, total_fd_Retruns * -1, 1);
      if (lumpsum != 0) {
        let fd_lumpsum_interest = ((parseFloat(fd_returns) /100) * Number(current_fd_lumpsum));  
        current_fd_lumpsum = (Number(current_fd_lumpsum) + fd_lumpsum_interest).toFixed();
      }
    }

	total_fd_Retruns = ((total_fd_Retruns * -1 ) + Number(current_fd_lumpsum)).toFixed();
	return ({total_fd_Retruns, total_nifty_Retruns});
}

module.exports = Finance;