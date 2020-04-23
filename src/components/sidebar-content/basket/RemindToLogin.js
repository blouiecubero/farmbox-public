import React from "react"
import styled from "styled-components"
import { StyledText } from "../../../utils/text-styles"
import { rem } from "../../../utils/style-functions"
import { MenuClose } from "../../../utils/icons"

const RemindToLoginBody = styled.div`
  background: #fffaee;
  border: 1px solid #ffe8af;
  font-size: ${rem(14)};
  margin: ${rem(16)} 0;
  display: ${({ show }) => (show ? "block" : "none")};
  position: relative;
`

const CloseReminder = styled(MenuClose)`
  position: absolute;
  float: right;
  right: 5px;
  top: 5px;
`

const RemindToLogin = ({ show, onClick }) => (
  <RemindToLoginBody show={show}>
    <CloseReminder onClick={() => onClick()} />
    <StyledText
      style={{
        lineHeight: `${rem(24)}`,
        padding: `${rem(16)} ${rem(24)} ${rem(4)} ${rem(12)}`,
      }}
    >
      <u>
        <b>Create an account</b>
      </u>{" "}
      with us so we can save your delivery details in the future!
    </StyledText>
    <StyledText
      style={{
        lineHeight: `${rem(24)}`,
        padding: `${rem(4)} ${rem(24)} ${rem(16)} ${rem(12)}`,
      }}
    >
      If you already have an account,{" "}
      <u>
        <b>log in here.</b>
      </u>
    </StyledText>
  </RemindToLoginBody>
)

export default RemindToLogin
