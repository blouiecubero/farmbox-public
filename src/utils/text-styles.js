import styled from 'styled-components';
import { device } from './device-sizes';
import { rem } from './style-functions';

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

	@media ${device('min', 'laptop')} {
		font-size: ${rem(14)};
	}
`;

export const CustLabel = styled.label`
	font-size: ${rem(16)};
	font-weight: 300;

	@media ${device('min', 'laptop')} {
		font-size: ${rem(20)};
	}
`;
