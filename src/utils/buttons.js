import React from "react"
import styled from "styled-components"
import { rem } from "./style-functions"
import { themeColors } from "./theme"
import { StyledText } from "./text-styles"
import { ArrowLeft } from './icons'
import { device } from './device-sizes';


export const PlusMinusBtn = styled.button`
  display: flex;
  justify-content: center;
  align-items: center;
  justify-self: ${({ position }) => position || "auto"};
  width: ${rem(40)};
  height: ${rem(40)};
  color: ${themeColors.btnDarkGreen};
  font-size: ${rem(25)};
  background-color: ${themeColors.btnLightGreen};
  border: none;
  border-radius: ${rem(4)};
  cursor: pointer;
`

const PrimaryBtnContainer = styled.div`
  display: flex;
  margin: auto;
  border-radius: 4px;
  color: white;
  background: #8dc63f;
  font-size: ${rem(14)};
  height: 100%;
  width: 100%;
  cursor: pointer;
`

const PrimaryBtnTxt = styled(StyledText)`
  display: flex;
  align-items: center;
  margin: auto;
  padding: 0;
  height: 100%;
  text-transform: uppercase; 


  @media ${device("min", "mobileS")} and ${device("max", "laptop")} {
    font-size: ${rem(12)};
  }
`

const SecondaryBtnContainer = styled(PrimaryBtnContainer)`
  border: 1px solid #8dc63f;
  color: #8dc63f;
  background: white;
`

const BackLinkContainer = styled.div`
  display: flex;
  cursor: pointer;
  align-items: center;
`

export const PrimaryBtn = ({ text, onClick=() => {}, style}) => (
  <PrimaryBtnContainer onClick={() => onClick()} style={style}>
    <PrimaryBtnTxt>{text}</PrimaryBtnTxt>
  </PrimaryBtnContainer>
)

export const SecondaryBtn = ({ text, onClick=() => {}, style}) => (
  <SecondaryBtnContainer onClick={() => onClick()} style={style}>
    <PrimaryBtnTxt>{text}</PrimaryBtnTxt>
  </SecondaryBtnContainer>
)

export const BackBtnLink = ({ style, onClick=() => {}, text }) => (
  <BackLinkContainer style={style} onClick={() => onClick()}>
    <ArrowLeft style={{fontSize: `${rem(12)}`}} />
    <StyledText style={{fontSize: `${rem(12)}`,paddingLeft: `${rem(8)}`, fontWeight: 'bold'}}>{text}</StyledText>
  </BackLinkContainer>
)
