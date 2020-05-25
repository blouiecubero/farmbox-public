import React from 'react'
import { FiArrowLeft } from "react-icons/fi"
import { FaAngleDown,FaCheck, FaPhoneAlt, FaFacebookMessenger } from "react-icons/fa"
import { MdMenu, MdShoppingBasket, MdClose, MdEmail } from "react-icons/md"
import styled from "styled-components"
import { rem } from "./style-functions"

export const ArrowDown = styled(FaAngleDown)`
  display: block;
  margin-left: 0.5rem;
`

export const MenuBtn = styled(MdMenu)`
  display: flex;
  align-items: center;
  font-size: ${rem(24)};
`

export const MenuClose = styled(MdClose)`
  font-size: ${rem(24)};
`

export const BasketBtn = styled(MdShoppingBasket)`
  font-size: ${rem(24)};
`

export const ArrowLeft = styled(FiArrowLeft)`
  font-size: ${rem(24)};
`

export const SuccessCheck = styled(FaCheck)`
  font-size: ${rem(20)};
  color: white;
  margin: auto;
`

export const Phone = styled(FaPhoneAlt)`
  font-size: ${rem(20)};
  margin: auto;
`

export const Messenger = styled(FaFacebookMessenger)`
  font-size: ${rem(20)};
  margin: auto;
`

export const Email = styled(MdEmail)`
  font-size: ${rem(20)};
  margin: auto;
`

export const CheckBenefit = ({style}) => (
  <div>
  <svg width="22" height="23" viewBox="0 0 22 23" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M21 11.0801V12.0001C20.9988 14.1565 20.3005 16.2548 19.0093 17.9819C17.7182 19.7091 15.9033 20.9726 13.8354 21.584C11.7674 22.1954 9.55726 22.122 7.53447 21.3747C5.51168 20.6274 3.78465 19.2462 2.61096 17.4372C1.43727 15.6281 0.879791 13.4882 1.02168 11.3364C1.16356 9.18467 1.99721 7.13643 3.39828 5.49718C4.79935 3.85793 6.69279 2.71549 8.79619 2.24025C10.8996 1.76502 13.1003 1.98245 15.07 2.86011" stroke="#72C472" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M21 4L11 14.01L8 11.01" stroke="#72C472" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>
  </div>
)






