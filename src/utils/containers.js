
import styled from 'styled-components';
import { device } from './device-sizes';
import { rem } from './style-functions';


export const Container = styled.div`
  @media ${device("min", "laptop")} and ${device("max", "laptopL")} {
    display: flex;
    padding: ${rem(16)} ${rem(120)};
  }
  @media ${device("min", "laptopL")} {
    display: flex;
    padding: ${rem(16)} ${rem(320)};
  }
`


export const CheckoutList = styled.div`
  display: block;
  flex-direction: column;
  border-bottom: 0.5px solid #eeeeee;
  padding: ${rem(16)} 0;
  overflow-y: scroll;
  height: 100%;
  padding-bottom: 80px;
`

export const CheckoutListBody = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
`
