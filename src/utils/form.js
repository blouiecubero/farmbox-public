import styled from 'styled-components';
import { device } from './device-sizes';
import { rem } from './style-functions';
import { Link } from "gatsby"
import { themeColors } from "./theme"
import { CustLabel } from "./text-styles"

export const FormContainer = styled.form`
    height: 100vh;
    overflow: scroll;
    padding-bottom: 8rem;
`
export const FormSelect = styled.select`
  background: #ffffff;
  border: 1px solid #aaaaaa;
  box-sizing: border-box;
  border-radius: 4px;
  height: 40px;
  padding: ${rem(10)} ${rem(12)};
  font-size: ${rem(14)};

  option {
    color: #aaaaaa;
  }
`
export const FormOption = styled.option`
  color: rgba(85, 85, 85, 0.5);
`

export const FormLabel = styled(CustLabel)`
	font-size: ${rem(12)};
`;

export const FormTextField = styled.input`
  background: #ffffff;
  border: 1px solid #aaaaaa;
  box-sizing: border-box;
  border-radius: 4px;
  height: 40px;
  padding: ${rem(10)} ${rem(12)};
  font-size: ${rem(14)};
`

export const FormFieldContainer = styled.div`
  display: flex;
  flex-direction: column;
  margin-top: ${rem(16)};
`