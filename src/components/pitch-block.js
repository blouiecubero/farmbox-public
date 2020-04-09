import React from 'react';
import styled from 'styled-components';
import { device } from '../utils/device-sizes';
import { rem } from '../utils/style-functions';
import Image from '../components/image';

const PitchTextDiv = styled.div`
	display: flex;
	flex-direction: column;
	justify-content: flex-start;
	font-size: ${rem(16)};
	margin: ${rem(12)};
	grid-column: 1 / span 12;

	@media ${device('min', 'tablet')} and ${device('max', 'laptop')} {
		flex-direction: row;
		justify-content: space-evenly;
	}

	@media ${device('min', 'laptop')} {
		flex-direction: row;
		font-size: ${rem(20)};
		width: 80rem;
		margin: 0 auto ${rem(48)};
	}
`;

const PitchText = styled.div`
	display: flex;
	flex-direction: row;
	justify-content: flex-start;
	align-items: center;
	padding-bottom: ${rem(16)};
	p {
		margin: 0;
		padding-left: ${rem(16)};
	}
	@media ${device('min', 'laptop')} {
		justify-content: space-between;

		margin-right: ${rem(36)};
	}
`;

const PitchBlock = () => (
	<PitchTextDiv>
		<PitchText>
			<Image width={`${rem(40)}`} height={`${rem(40)}`} borderRadius={'100%'} imageName={'gatsby-icon.png'} />
			<p>100% Guaranteed Fresh</p>
		</PitchText>
		<PitchText>
			<Image width={`${rem(40)}`} height={`${rem(40)}`} borderRadius={'100%'} imageName={'gatsby-icon.png'} />
			<p>Affordable & Accessible</p>
		</PitchText>
		<PitchText>
			<Image width={`${rem(40)}`} height={`${rem(40)}`} borderRadius={'100%'} imageName={'gatsby-icon.png'} />
			<p>Support Local Farmers</p>
		</PitchText>
	</PitchTextDiv>
);

export default PitchBlock;
