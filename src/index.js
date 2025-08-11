import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
// import App from './App';
import reportWebVitals from './reportWebVitals';
import Nav from './Nav';
import Home from './Home';
// import Login from './Login';
// import Auth from './Auth';
import {BrowserRouter,Routes,Route} from 'react-router-dom';
import List from './List';
import SingleProduct from './SingleProduct';
import Address from './Address';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>

    <BrowserRouter>
    <Routes>
      
        <Route path="/" Component={Home} ></Route>
        <Route path='/List'  Component={List}></Route>
        <Route path='/SingleProduct/:itemid' Component={SingleProduct}></Route>
        <Route path='/Address' Component={Address}></Route>
    </Routes>
    </BrowserRouter>
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
