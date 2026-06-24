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

  // Auto-scroll to the row holding the currently-selected (or latest) year so
  // the list opens on the user's birth decade instead of pinned at the oldest
  // year. Captured via onLayout of the target row -> no hardcoded row height.
  const scrollRef = React.useRef(null);
  const targetOffsetRef = React.useRef(0);
  const targetYear = intialYear || currentYear || endYear;
  const targetRowIndex = Math.max(0, Math.floor((targetYear - startYear) / 5));

  const _scrollToTarget = (animated = false) => {
    scrollRef.current?.scrollTo({ y: targetOffsetRef.current, animated });
  };

  return (
    <ScrollView
      ref={scrollRef}
      style={styles.yearsWrapper}
      contentContainerStyle={{ paddingVertical: 4 }}
      onContentSizeChange={() => _scrollToTarget(false)}>
      { rows.map((rowYears, rowIndex) => (
        <View
          key={rowIndex}
          style={styles.yearsRow}
          onLayout={rowIndex === targetRowIndex ? (e) => {
            // Land a couple of rows above the target so it isn't flush at the top.
            targetOffsetRef.current = Math.max(0, e.nativeEvent.layout.y - 70);
            requestAnimationFrame(() => _scrollToTarget(false));
          } : undefined}>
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
