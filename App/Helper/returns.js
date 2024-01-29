/*
*   File : returns.js
*   Author URI : https://evoqins.com
*   Description : helper function to get the returns
*   Integrations : null
*   Version : v1.1
*/
import Finance from './finance';

const finance = new Finance();

// function to get the finvesto returns value
export const _getFinvestoReturns = (sip_value, lumpsum_value, returns_p, tenure, step_sip) => {
    let finvesto_yearly_returns = returns_p; // value from API
    let calculated_sip = Number(sip_value);
    let yearly_return = 0;
    let final_return = 0;
    let total_lumpsum = lumpsum_value > 0 ? lumpsum_value : 0;

    for (let year = 1; year <= tenure; year++) {
        if (year != 1) {
            calculated_sip = calculated_sip * (Number(step_sip) / 100) + calculated_sip
        } else {
            yearly_return = 0
        }
        yearly_return = finance.FV(finvesto_yearly_returns / 100 / 12, 12, Number(calculated_sip) * -1, yearly_return * -1, 1);
        let temp_yearly_return = (yearly_return).toFixed(2);
        final_return = temp_yearly_return;

        let yearly = (total_lumpsum * finvesto_yearly_returns) / 100;
        total_lumpsum = parseFloat(total_lumpsum) + parseFloat(yearly);
    }
    return (parseFloat(final_return) + parseFloat(total_lumpsum)).toFixed();
}

// function to get the fd returns value
export const _getFdReturns = (sip, lumpsum, returns_p, tenure, step_sip) => {
    let fd_returns = returns_p;
    let calculated_sip = sip; // SIP variable for step calculation
    let total_fd_Retruns = 0;
    let current_fd_lumpsum = Number(lumpsum);
    let sip_value = 0; // sip variable for yearly data (calculated_sip * 12)
    for (let year_controller = tenure; year_controller > 0; year_controller--) {

        if (year_controller != tenure) {
            calculated_sip = (Number(calculated_sip) * Number(step_sip) / 100) + Number(calculated_sip)
        }
        // fd calculation
        sip_value += calculated_sip * 12;
        total_fd_Retruns = finance.FV((fd_returns / 12) / 100, 12, calculated_sip, total_fd_Retruns * -1, 1);
        if (lumpsum != 0) {
            let fd_lumpsum_interest = ((parseFloat(fd_returns) / 100) * Number(current_fd_lumpsum));
            current_fd_lumpsum = (Number(current_fd_lumpsum) + fd_lumpsum_interest).toFixed();
        }
    }

    total_fd_Retruns = ((total_fd_Retruns * -1) + Number(current_fd_lumpsum)).toFixed();
    return total_fd_Retruns;
}

// function to get the fd returns value
export const _getCorpus = (sip, lumpsum, tenure, stepSip) => {
    let calculated_sip = sip;
    let step_sip = stepSip;
    let lumpsum_value = lumpsum ? Number(lumpsum) : 0;
    let sip_value = 0;
    let total_investment = 0;

    for (let year = 1; year <= tenure; year++) {
        if (year != 1) {
            calculated_sip = (Number(calculated_sip) * Number(step_sip) / 100) + Number(calculated_sip)
        } else {
            sip_value = 0
        }
        sip_value += calculated_sip * 12;
    }
    total_investment = sip_value + lumpsum_value;

    return total_investment;
}