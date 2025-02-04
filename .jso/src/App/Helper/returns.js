  var _interopRequireDefault = _$$_REQUIRE(_dependencyMap[0]);
  Object.defineProperty(exports, "__esModule", {
    value: true
  });
  exports._getFinvestoReturns = exports._getFdReturns = exports._getCorpus = undefined;
  var _finance = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[1]));
  var finance = new _finance.default();
  var _getFinvestoReturns = exports._getFinvestoReturns = function _getFinvestoReturns(sip_value, lumpsum_value, returns_p, tenure, step_sip) {
    var finvesto_yearly_returns = returns_p;
    var calculated_sip = Number(sip_value);
    var yearly_return = 0;
    var final_return = 0;
    var total_lumpsum = lumpsum_value > 0 ? lumpsum_value : 0;
    for (var year = 1; year <= tenure; year++) {
      if (year != 1) {
        calculated_sip = calculated_sip * (Number(step_sip) / 100) + calculated_sip;
      } else {
        yearly_return = 0;
      }
      yearly_return = finance.FV(finvesto_yearly_returns / 100 / 12, 12, Number(calculated_sip) * -1, yearly_return * -1, 1);
      var temp_yearly_return = yearly_return.toFixed(2);
      final_return = temp_yearly_return;
      var yearly = total_lumpsum * finvesto_yearly_returns / 100;
      total_lumpsum = parseFloat(total_lumpsum) + parseFloat(yearly);
    }
    return (parseFloat(final_return) + parseFloat(total_lumpsum)).toFixed();
  };
  var _getFdReturns = exports._getFdReturns = function _getFdReturns(sip, lumpsum, returns_p, tenure, step_sip) {
    var fd_returns = returns_p;
    var calculated_sip = sip;
    var total_fd_Retruns = 0;
    var current_fd_lumpsum = Number(lumpsum);
    var sip_value = 0;
    for (var year_controller = tenure; year_controller > 0; year_controller--) {
      if (year_controller != tenure) {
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
    return total_fd_Retruns;
  };
  var _getCorpus = exports._getCorpus = function _getCorpus(sip, lumpsum, tenure, stepSip) {
    var calculated_sip = sip;
    var step_sip = stepSip;
    var lumpsum_value = lumpsum ? Number(lumpsum) : 0;
    var sip_value = 0;
    var total_investment = 0;
    for (var year = 1; year <= tenure; year++) {
      if (year != 1) {
        calculated_sip = Number(calculated_sip) * Number(step_sip) / 100 + Number(calculated_sip);
      } else {
        sip_value = 0;
      }
      sip_value += calculated_sip * 12;
    }
    total_investment = sip_value + lumpsum_value;
    return total_investment;
  };
