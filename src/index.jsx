/* @refresh reload */
import { render } from 'solid-js/web'
import './index.css'
import App from './App.jsx'
import { Route, Router } from '@solidjs/router'
import ShortLink from './pages/ShortLink.jsx'
import QrCode from './pages/QrCode.jsx'


const root = document.getElementById('root')

render(() =>(
   <Router>
    <Route component={App}>
        <Route path={"/"} component={ShortLink}></Route>
        <Route path={"/shortLink"} component={ShortLink}></Route>
        <Route path={"/qrcode"} component={QrCode}></Route>
    </Route>
   </Router> 

), root)
