import styled from 'styled-components';
import { rem } from './style-functions';
import { themeColors } from './theme';

export const PlusMinusBtn = styled.button`
	display: flex;
	justify-content: center;
	align-items: center;
	justify-self: ${({ position }) => position || 'auto'};
	width: ${rem(40)};
	height: ${rem(40)};
	color: ${themeColors.btnDarkGreen};
	font-size: ${rem(25)};
	background-color: ${themeColors.btnLightGreen};
	border: none;
	border-radius: ${rem(4)};
`;
