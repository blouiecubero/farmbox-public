import styled from "styled-components"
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

    @media ${device("min", "laptop")} and ${device("max", "desktop")} {
        width: 30%;
    }

`

export default SideBar