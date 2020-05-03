import styled from "styled-components"
import { rem } from "./style-functions"
import { Label } from "./text-styles"

export const FormContainer = styled.form`
  height: 100vh;
  overflow: scroll;
  padding-bottom: 8rem;
`
export const FormSelect = styled.select`
  background: #ffffff;
  border: 1px solid ${({error}) => error ? '#ff0000' : '#aaaaaa'};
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

export const FormLabel = styled(Label)`
  font-size: ${rem(12)};
`

export const FormTextField = styled.input`
  background: #ffffff;
  border: 1px solid  #aaaaaa;
  box-sizing: border-box;
  border-radius: 4px;
  height: 40px;
  padding: ${rem(10)} ${rem(12)};
  font-size: ${rem(14)};

  &::-webkit-outer-spin-button,
  &::-webkit-inner-spin-button {
    -webkit-appearance: none;
    margin: 0;
  }

  &[type="text"] {
    -webkit-transition: all 0.3s ease-in-out;
    -moz-transition: all 0.3s ease-in-out;
    -ms-transition: all 0.3s ease-in-out;
    -o-transition: all 0.3s ease-in-out;
    outline: none;
  }

  &[type="text"],
  &[type="number"]  {
    border: 1px solid ${({error}) => error ? '#ff0000' : '#aaaaaa'};
  }
`

export const FormFieldContainer = styled.div`
  display: flex;
  flex-direction: column;
  margin-top: ${rem(16)};
`

export const FormErrorIndicator = styled.p`
  font-size: ${rem(12)};
  display: ${({error}) => error ? 'inline-block' : 'none'};
  color: red;
  margin-bottom: 0;
  margin-top: ${rem(8)};
`
