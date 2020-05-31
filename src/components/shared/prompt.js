import React from "react"
import styled from "styled-components"
import { StyledText } from "../../utils/text-styles"
import { rem } from "../../utils/style-functions"
import { CheckIcon } from "../../utils/icons"

const PromptBody = styled.div`
  background: white;
  display: flex;
  box-shadow: 0px 4px 4px rgba(0, 0, 0, 0.25);
  border-radius: 4px;
  margin: auto;
  align-items: center;
  justify-content: space-between;
  width: 90%;
  padding: ${rem(16)};
`

const iconType = {
  success: <CheckIcon />,
}

const LeftBlock = styled.div`
  display: flex;
  align-items: center;
`

const RightBlock = styled.div`
  display: block;
  cursor: pointer;
  color: #3B7AD9;
`

const CustomStyledText = styled(StyledText)`
    line-height: 0;
    font-size: ${rem(14)};
`

const Prompt = ({ type = "success", text = "", redirectText="VIEW", onClickRedirect = () => {} }) => (
  <PromptBody>
    <LeftBlock>
      {iconType[type]}
      <CustomStyledText>{text}</CustomStyledText>
    </LeftBlock>
    <RightBlock>
        <CustomStyledText onClick={() => onClickRedirect()}>{redirectText}</CustomStyledText>
    </RightBlock>
  </PromptBody>
)

export default Prompt
