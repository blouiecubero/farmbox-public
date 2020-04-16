import styled from 'styled-components';
import {device} from './device-sizes';
import { rem } from './style-functions';


export const SideBar = styled.div`
	height: 100%;
    width: 100%;
    background: white;
	position: fixed;
	z-index: 99;
    transition: transform 0.3s ease-in-out;
    -webkit-transition: transform 0.3s ease-in-out;
    transform: ${({ show }) => show ? 'translateX(0)' : 'translateX(-100%)'};

    @media ${device('min', 'laptop')} and ${device('max', 'desktop')} {
		width: 40%;
	}
`;