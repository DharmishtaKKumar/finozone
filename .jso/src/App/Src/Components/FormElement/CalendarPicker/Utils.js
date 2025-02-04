  Object.defineProperty(exports, "__esModule", {
    value: true
  });
  exports.Utils = undefined;
  var Utils = exports.Utils = {
    START_DATE: 'START_DATE',
    END_DATE: 'END_DATE',
    WEEKDAYS: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
    MONTHS: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
    MAX_ROWS: 7,
    MAX_COLUMNS: 7,
    FIRST_DAY_OFFSETS: [0, -1, 5, 4, 3, 2, 1],
    getDaysInMonth: function getDaysInMonth(month, year) {
      var lastDayOfMonth = new Date(year, month + 1, 0);
      return lastDayOfMonth.getDate();
    },
    isSameMonthAndYear: function isSameMonthAndYear(date, month, year) {
      if (date) {
        return date.month() === month && date.year() === year;
      }
      return false;
    },
    shallowDiff: function shallowDiff(a, b) {
      var exclusions = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : [];
      var diffs = [];
      for (var key of Object.keys(a)) {
        if (exclusions.includes(key)) {
          continue;
        }
        if (a[key] !== b[key]) {
          diffs.push(key);
        }
      }
      return diffs;
    },
    compareDates: function compareDates(a, b, granularity) {
      if (!a && !b) {
        return true;
      }
      return !!a && !!b && a.isSame(b, granularity);
    },
    getWeekdays: function getWeekdays() {
      var firstDay = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : 0;
      var from = firstDay;
      var weekdays = [];
      for (var i = 0; i < Utils.WEEKDAYS.length; i++) {
        weekdays.push(Utils.WEEKDAYS[from]);
        from = from >= Utils.WEEKDAYS.length - 1 ? 0 : from + 1;
      }
      return weekdays;
    },
    getISOWeekdaysOrder: function getISOWeekdaysOrder() {
      var firstDay = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : 0;
      var from = firstDay === 0 ? 7 : firstDay;
      var order = [];
      for (var i = 0; i < Utils.WEEKDAYS.length; i++) {
        order.push(from);
        from = from >= Utils.WEEKDAYS.length ? 1 : from + 1;
      }
      return order;
    }
  };
