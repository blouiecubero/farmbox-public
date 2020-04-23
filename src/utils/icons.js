import { FiArrowLeft } from "react-icons/fi"
import { FaAngleDown } from "react-icons/fa"
import { MdMenu, MdShoppingBasket, MdClose } from "react-icons/md"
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