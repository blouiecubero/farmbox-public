/**
 * Implement Gatsby's SSR (Server Side Rendering) APIs in this file.
 *
 * See: https://www.gatsbyjs.org/docs/ssr-apis/
 */
import React from 'react'

 // You can delete this file if you're not using it
export { default as wrapRootElement } from './src/state/ReduxWrapper';

const onRenderBody = ({ setPostBodyComponents }) => {
    setPostBodyComponents([
        <div key="sidebar" id="sidebar" style={{top: 0, position: "fixed", zIndex: 1}}/>,
        <div key="single-modal" id="single-modal" />
    ]);
};
   
export { onRenderBody };