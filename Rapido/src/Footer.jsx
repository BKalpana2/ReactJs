import React from 'react'
import GooglePlayStore from './assets/GooglePlayStore.png';
import AppStore from './assets/AppStore.png';
function Footer() {
  return (
    <div>
      <div className='footercontainer'>
        <div className='footer'>
        <div className="div1">
            <h2>Customer App</h2>
            <a href="https://apps.apple.com/in/app/rapido-bike-taxi-auto-cabs/id1198464606" target="_blank">
            <img src={GooglePlayStore} alt="GooglePlayStore Image" /><h1></h1></a>
            <a href="https://apps.apple.com/in/app/rapido-bike-taxi-auto-cabs/id1198464606" target='_blank'>
            <img src={AppStore} alt="AppStore"></img></a>
           </div>

           <div className='div2'>
            <h2>Captain App</h2>
            <a href="#">
                <img src={GooglePlayStore} alt="GooglePlayStore" />
            </a>         
        </div>

        <div className="div3">
        <a href="#"><li>Home</li></a><br />
        <a href="#"><li>About us</li></a><br />
        <a href="#"><li>Carrers</li></a><br />
        <a href="#"><li>Safety</li></a><br />
        <a href="#"><li>Blog</li></a><br />
        <a href="#"><li>Press</li></a><br />
        <a href="#"><li>Privacy Policy</li></a>                   
        </div>

        <div className="div4">
      <a href="#"><li>Customer Terms-Bike Taxi</li></a><br />
      <a href="#"><li>Customer Terms-Bike And Auto</li></a><br />
      <a href="#"><li>Corporate Affairs</li></a><br />
      <a href="#"><li>Captain Terms-Bike Taxi</li></a><br />
      <a href="#"><li>Captain Terms-Bike And Auto</li></a>
        </div>

        <div className="div5">
            <h2>Follow Us</h2>
            <a href="https://www.facebook.com/rapido4bike/" target="_blank"><i class="fa-brands fa-facebook-f"></i></a>
            <a href="https://x.com/rapidobikeapp/" target="_blank"><i class="fa-brands fa-twitter"></i></a>
            <a href="https://www.linkedin.com/company/rapido-bike/" target="_blank"><i class="fa-brands fa-linkedin"></i></a>
            <a href="https://www.instagram.com/rapidoapp/" target="_blank"><i class="fa-brands fa-instagram"></i></a>
        </div>
      </div>
     

        <hr className='hr'></hr>
    <div className="copy">
      <h2>© 2026 Roppen Transportation. All rights reserved</h2>
    </div>
    </div>
    </div>
  )
}

export default Footer
