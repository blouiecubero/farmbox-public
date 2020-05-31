import React from "react"
import { FiArrowLeft } from "react-icons/fi"
import {
  FaAngleDown,
  FaCheck,
  FaPhoneAlt,
  FaFacebookMessenger,
} from "react-icons/fa"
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

export const CheckBenefit = () => (
  <div>
    <svg
      width="22"
      height="23"
      viewBox="0 0 22 23"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M21 11.0801V12.0001C20.9988 14.1565 20.3005 16.2548 19.0093 17.9819C17.7182 19.7091 15.9033 20.9726 13.8354 21.584C11.7674 22.1954 9.55726 22.122 7.53447 21.3747C5.51168 20.6274 3.78465 19.2462 2.61096 17.4372C1.43727 15.6281 0.879791 13.4882 1.02168 11.3364C1.16356 9.18467 1.99721 7.13643 3.39828 5.49718C4.79935 3.85793 6.69279 2.71549 8.79619 2.24025C10.8996 1.76502 13.1003 1.98245 15.07 2.86011"
        stroke="#72C472"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        d="M21 4L11 14.01L8 11.01"
        stroke="#72C472"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  </div>
)

export const CheckIcon = () => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M12 24C5.38298 24 0 18.6168 0 12C0 5.38324 5.38298 0 12 0C18.617 0 24 5.38324 24 12C24 18.6168 18.617 24 12 24Z"
      fill="#72C472"
    />
    <path
      d="M10.6925 16.8704C10.2621 17.3008 9.5642 17.3008 9.13379 16.8704L5.00142 12.7378C4.59396 12.3304 4.59394 11.6697 5.00137 11.2622C5.40886 10.8547 6.0696 10.8546 6.47712 11.2622L9.91313 14.6982L17.523 7.08824C17.9306 6.68072 18.5913 6.68075 18.9988 7.08831C19.4062 7.49581 19.4062 8.15644 18.9987 8.56391L10.6925 16.8704Z"
      fill="white"
    />
  </svg>
)

export const Map = () => (
  <svg
    width="40"
    height="40"
    viewBox="0 0 40 40"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M37.4999 39.1667H2.49985C2.19265 39.1667 1.91025 38.9974 1.76499 38.7264C1.62013 38.4554 1.636 38.1266 1.80649 37.8711L8.47315 27.8711C8.62779 27.6392 8.8878 27.5 9.16652 27.5H30.8332C31.1119 27.5 31.3719 27.6392 31.5265 27.8711L38.1932 37.8711C38.3637 38.1266 38.3796 38.4554 38.2347 38.7264C38.0895 38.9974 37.8071 39.1667 37.4999 39.1667Z"
      fill="#9BCED3"
    />
    <path
      d="M20 0.833328C13.0965 0.833328 7.5 6.42974 7.5 13.3333C7.5 20.7909 16.9651 30.4139 19.4227 32.7867C19.7465 33.0993 20.2535 33.0993 20.5773 32.7867C23.0349 30.4139 32.5 20.7909 32.5 13.3333C32.5 6.42974 26.9035 0.833328 20 0.833328Z"
      fill="#D93B3B"
    />
    <path
      d="M19.9997 17.5C22.3009 17.5 24.1663 15.6345 24.1663 13.3333C24.1663 11.0321 22.3009 9.16666 19.9997 9.16666C17.6985 9.16666 15.833 11.0321 15.833 13.3333C15.833 15.6345 17.6985 17.5 19.9997 17.5Z"
      fill="white"
    />
  </svg>
)
