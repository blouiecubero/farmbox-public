export const breakpoints = {
	mobile: '375px',
	tablet: '768px',
	desktop: '1023px'
};

const columns = {
	mobile: 4,
	desktop: 12
};

const columnWidths = {
	mobile: 70,
	desktop: 54
};

const gaps = {
	mobile: 16,
	desktop: 24
};
/*------------------------------------------------------------------*\
  Rem
  converts px to rem value
  example usages: rem(14)
\*------------------------------------------------------------------*/

export const rem = (px) => {
	return `${px / 12}rem`;
};

//-----------------------------------------------------------------------
// GRID Related Functions
//-----------------------------------------------------------------------

export const column = (breakpoint) => columns[breakpoint];
export const gap = (breakpoint) => gaps[breakpoint];
export const columnWidth = (breakpoint) => columnWidths[breakpoint];
export const contentWidth = (breakpoint, columnNum = null) => {
	if (columnNum === null) {
		return column(breakpoint);
	} 
	
	return columnWidth(breakpoint) * columnNum + gap(breakpoint) * (columnNum - 1);
};

/*------------------------------------------------------------------*\
  Set Grid Column
  example usages: grid-column: setColumns(1, 2);
\*------------------------------------------------------------------*/

export const setColumns = (start, span) => {
	return `${start} /span ${span}`;
};

/*------------------------------------------------------------------*\
  GET-GAP
  returns 1 gap width in percentage
  example usages: width: getGap('mobile', 4);
\*------------------------------------------------------------------*/

export const getGap = (breakpoint, parent = null, percentage = false) => {
	if (percentage === true) {
		return `${gap(breakpoint) / contentWidth(breakpoint, parent) * 100}%`;
	}
	return rem(gap(breakpoint));
};

/*------------------------------------------------------------------*\
  GET-COLUMN
  returns 1 column width in percentage
  example usages: 
    width: getColumn('mobile', 4);
\*------------------------------------------------------------------*/

export const getColumn = (breakpoint, parent = null) =>
	`${columnWidth(breakpoint) / contentWidth(breakpoint, parent) * 100}%`;

/*------------------------------------------------------------------*\
  SPAN-WIDTH
  returns no of columns in percentage
  example usages: width: spanWidth('mobile', 4, 6);
\*------------------------------------------------------------------*/

export const spanWidth = (breakpoint, column, parent = null) =>
	`${contentWidth(breakpoint, column) / contentWidth(breakpoint, parent) * 100}`;
