// import { StrictMode } from 'react'
// import { createRoot } from 'react-dom/client'
// import './index.css'
// import App from './App.jsx'

// createRoot(document.getElementById('root')).render(
//   <StrictMode>
//     <App />
//   </StrictMode>,
// )
import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
// import App from './App';
import App from './miniprojet/app';
// import { store } from "./miniprojet/store";
// import { createStore } from "redux"
// import reducer from "./redux/reduxImmer/store"
// import {Provider} from "react-redux"
// const store = createStore(reducer)
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
 
  <App />
 

);