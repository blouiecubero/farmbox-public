/**
 * Implement Gatsby's Browser APIs in this file.
 *
 * See: https://www.gatsbyjs.org/docs/browser-apis/
 */

// You can delete this file if you're not using it
import Amplify, { API } from 'aws-amplify';
import awsconfig from './src/aws-exports';

console.log('configuring amplify')
Amplify.configure(awsconfig);

export { default as wrapRootElement } from './src/state/ReduxWrapper';