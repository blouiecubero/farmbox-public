import styled from 'styled-components';
import { device } from './device-sizes';
import { rem } from './style-functions';
import { Link } from "gatsby"
import { themeColors } from "./theme"

export const H3 = styled.h3`
	font-size: ${rem(20)};
	margin-bottom: ${rem(6)};
	font-weight: 800;
	@media ${device('min', 'laptop')} {
		font-size: ${rem(24)};
	}
`;
export const H4 = styled.h4`
	font-size: ${rem(16)};
	margin-bottom: ${rem(6)};
	font-weight: 800;

	${'' /* @media ${device('min', 'laptop')} {
		font-size: ${rem(16)};
	} */}
`;

export const H5 = styled.h5`
	font-size: ${rem(14)};
	margin-bottom: ${rem(6)};
	font-weight: 800;

	${'' /* @media ${device('min', 'laptop')} {
		font-size: ${rem(16)};
	} */}
`;


export const Label = styled.label`
	font-size: ${rem(16)};
	font-weight: 300;
	color: ${props => props.highlighted ? themeColors.main : 'black'};
	display: ${props => props.hide ? 'none' : 'block'};

	@media ${device('min', 'laptop')} {
		font-size: ${rem(20)};
	}
`;
export const Span = styled.span`
	font-size: ${rem(14)};
	color: #555555;
`

export const PriceTag = styled.span`
	display: 'block';
	color: ${themeColors.main};
	font-weight: bold;
	font-size: ${rem(16)};
`

export const StyledText = styled.p`
  font-size: ${rem(16)};
  margin: 0;
  padding-left: ${rem(24)};
  align-items: center;
  line-height: ${rem(48)};
  display: inline-block;
`

export const NavLink = styled(Link)`
  color: ${themeColors.white};
	text-decoration: none;
	
	@media ${device("min", "tablet")} and ${device("max", "desktopL")} {
		color: ${themeColors.text};
	}
`

export const BoldLabel = styled(Label)`
  &&{font-size: ${rem(12)};
  font-weight: bold;
  margin-bottom: ${rem(8)};
  display: block;}
`


export const LogoH1 = styled.h1`
	font-size: ${rem(24)};
	margin: 0;
	padding-left: ${rem(48)};

	@media ${device("min", "laptop")} and ${device("max", "desktop")} {
		padding-left: 0;
	}
`

export const CustLabel = styled(Label)`
  text-align: center;
  display: block;
  padding: 0 ${rem(8)};
`