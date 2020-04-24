import styled from 'styled-components';
import { device } from './device-sizes';
import { rem } from './style-functions';
import { Link } from "gatsby"
import { themeColors } from "./theme"

export const CustH3 = styled.h3`
	font-size: ${rem(20)};
	margin-bottom: ${rem(6)};
	font-weight: 800;
	@media ${device('min', 'laptop')} {
		font-size: ${rem(24)};
	}
`;
export const CustH4 = styled.h4`
	font-size: ${rem(16)};
	margin-bottom: ${rem(6)};
	font-weight: 800;

	${'' /* @media ${device('min', 'laptop')} {
		font-size: ${rem(16)};
	} */}
`;

export const CustLabel = styled.label`
	font-size: ${rem(16)};
	font-weight: 300;

	@media ${device('min', 'laptop')} {
		font-size: ${rem(20)};
	}
`;
export const CustSpan = styled.span`
	font-size: ${rem(14)};
	color: #555555;
`

export const PriceTag = styled.span`
	display: 'block';
	color: ${themeColors.main};
	font-weight: bold;
	font-size: ${rem(16)}
`

export const StyledText = styled.p`
  font-size: ${rem(16)};
  margin: 0;
  padding-left: ${rem(24)};
  display: flex;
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

export const BoldLabel = styled(CustLabel)`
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