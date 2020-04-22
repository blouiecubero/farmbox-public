import React from "react"
import styled from "styled-components"
import { rem } from "./style-functions"
import { themeColors } from "./theme"
import { NavText } from "./text-styles"
import { ArrowLeft } from './icons'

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
`

const PrimaryBtnTxt = styled(NavText)`
  display: flex;
  align-items: center;
  margin: auto;
  padding: 0;
  height: 100%;
`

const BackLinkContainer = styled.div`
  color: #3b7ad9;
  display: flex;
  cursor: pointer;
  align-items: center;
`

export const PrimaryBtn = ({ text }) => (
  <PrimaryBtnContainer>
    <PrimaryBtnTxt>{text}</PrimaryBtnTxt>
  </PrimaryBtnContainer>
)

export const BackBtnLink = ({ style, onClick=() => {}, text }) => (
  <BackLinkContainer style={style} onClick={() => onClick()}>
    <ArrowLeft />
    <NavText style={{paddingLeft: `${rem(8)}`}}>{text}</NavText>
  </BackLinkContainer>
)
