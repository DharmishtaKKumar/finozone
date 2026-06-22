import React from 'react';
import { View, ScrollView } from 'react-native';
import PropTypes from 'prop-types';
import Year from './Year';


export default function YearsGridView(props) {
  const {
    intialYear,
    currentMonth,
    currentYear,
    styles,
    onSelectYear,
    textStyle,
    minDate,
    maxDate,
  } = props;

  // Build the full selectable year range so a birth year can be reached by
  // scrolling, instead of a fixed 25-year window that needs many header taps.
  const thisYear = new Date().getFullYear();
  const startYear = minDate ? minDate.year() : thisYear - 100;
  const endYear = maxDate ? maxDate.year() : thisYear;

  const years = [];
  for (let y = startYear; y <= endYear; y++) {
    years.push(y);
  }

  // Chunk into rows of 5 to keep the existing grid layout/cell styling.
  const rows = [];
  for (let i = 0; i < years.length; i += 5) {
    rows.push(years.slice(i, i + 5));
  }

  return (
    <ScrollView style={styles.yearsWrapper} contentContainerStyle={{ paddingVertical: 4, justifyContent: 'center' }}>
      { rows.map((rowYears, rowIndex) => (
        <View key={rowIndex} style={styles.yearsRow}>
          { rowYears.map(year => (
            <Year
              key={year}
              year={year}
              currentMonth={currentMonth}
              currentYear={currentYear}
              styles={styles}
              onSelectYear={onSelectYear}
              minDate={minDate}
              maxDate={maxDate}
              textStyle={textStyle}
            />
          )) }
        </View>
      )) }
    </ScrollView>
  );
}

YearsGridView.propTypes = {
  styles: PropTypes.shape(),
  intialYear: PropTypes.number.isRequired,
  onSelectYear: PropTypes.func,
};
