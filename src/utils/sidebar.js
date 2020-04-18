import styled from "styled-components"
import { connect } from "react-redux"
import { device } from "./device-sizes"

const SideBar = styled.div`
	height: 100%;
    width: 100%;
    background: white;
    top: 0;
	position: fixed;
	z-index: 99;
    transition: transform 0.3s ease-in-out;
    -webkit-transition: transform 0.3s ease-in-out;
    transform: ${({ controls }) => (controls.openSideBar ? "translateX(0)" : "translateX(-100%)")};

    @media ${device("min", "laptop")} and ${device("max", "desktop")} {
		width: 40%;
	}
`
const mapStateToProps = ({controls}) => {
	return {controls}
}
export default connect(mapStateToProps)(SideBar)