/* @refresh reload */
import { render } from 'solid-js/web'
import './index.css'
import App from './App.jsx'
import { Route, Router } from '@solidjs/router'
import PrivacyPolicy from "./pages/PrivacyPolicy";
import TermsAndConditions from "./pages/TermsAndConditions";
import ShortLink from './pages/ShortLink.jsx'
import QrCode from './pages/QrCode.jsx'
import concernt from './pages/concernt.jsx'


const root = document.getElementById('root')

render(() =>(
   <Router>
    <Route path="/privacy-policy" component={PrivacyPolicy} />
    <Route path="/terms-and-conditions" component={TermsAndConditions} />
    <Route component={App}>
        <Route path={"/"} component={ShortLink}></Route>
        <Route path={"/shortLink"} component={ShortLink}></Route>
        <Route path={"/qrcode"} component={QrCode}></Route>
        <Route path={"/concernt"} component={concernt}></Route>
    </Route>
   </Router> 

), root)
