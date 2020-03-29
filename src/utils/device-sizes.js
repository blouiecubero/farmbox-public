import styled from "styled-components"

const size = {
  mobileS: "0px",
  mobileM: "375px",
  mobileL: "425px",
  tablet: "768px",
  laptop: "1023px",
  laptopL: "1439px",
  desktop: "2560px",
}


export const device = (minOrMax, specificDeviceSize) =>  {
  
  const deviceSizes = {
    mobileS: `(${minOrMax}-width: ${size.mobileS})`,
    mobileM: `(${minOrMax}-width: ${size.mobileM})`,
    mobileL: `(${minOrMax}-width: ${size.mobileL})`,
    tablet: `(${minOrMax}-width: ${size.tablet})`,
    laptop: `(${minOrMax}-width: ${size.laptop})`,
    laptopL: `(${minOrMax}-width: ${size.laptopL})`,
    desktop: `(${minOrMax}-width: ${size.desktop})`,
    desktopL: `(${minOrMax}-width: ${size.desktop})`,
  }
 
  return deviceSizes[specificDeviceSize]
  
}

export const MobileMenu = styled.div`
  @media  ${device("min", "laptop") } {
    display: none;
  }

  @media ${device("min", "mobileS")} and ${device("max", "tablet")} {
    display: block;
  }
`

export const DesktopMenu = styled.div`
  @media  ${device("min", "laptop")} {
    display: block;
  }

  @media ${device("min", "mobileS")} and ${device("max", "laptop")} {
    display: none;
  }
`