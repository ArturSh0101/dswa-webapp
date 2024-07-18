import React from 'react'
import LogoSvg from '@/assets/svg/logo'
import Facebook from '@/assets/svg/facebook'
import Instagram from '@/assets/svg/instagram'
import Linkedin from '@/assets/svg/linkedin'
import Mail from '@/assets/svg/mail'
import Youtube from '@/assets/svg/youtube'
import Twitter from '@/assets/svg/twitter'

const Homefooter:React.FC = () => {
  return (
    <div style={{backgroundColor:'#5f66ff',paddingTop:'60px'}}>
        <div style={{backgroundColor:'#4749f7',width:"80%",margin: '30px auto',height:'200px',marginTop:'60px' }} ><h3 className='h3-homefooter'>So What is Next?</h3>
        <h3 className='h3-homefooter-2'> Are You Ready? LET'S WORK</h3>
        <button className="menuinfo-btn1">READ MORE</button></div>
    <div className='homefooter-div1'>
        <div className='homefooter-div1-par'>
            <LogoSvg/><p className='p-digi-homefooter'>Diginnovain</p>
            <p className='div2-homeinfo-p' style={{width:'60%'}}>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Doloremque amet illo quasi quas et perferendis dolores deserunt, velit officia, nemo cumque perspiciatis repudiandae architecto culpa voluptatum ea aperiam quia similique! Eos, a! Vitae dolorem veniam voluptate! Sunt quibusdam iure in.</p>
            <div className='div-a-homefooter'>
            <a href="#" className='a-homefooter'><Facebook /></a>
            <a href="#" className='a-homefooter'><Instagram/></a>
            <a href="#" className='a-homefooter'><Linkedin/></a>
            <a href="#" className='a-homefooter'><Mail/></a>
            <a href="#" className='a-homefooter'><Youtube/></a>
            <a href="#" className='a-homefooter'><Twitter/></a>
            </div>
            </div>
            <div className='div2-homefooter-parent2'>
                <div className='div-homefooter-parent' style={{width:'40%'}}><p className='p-divpar-homefooter'>PRIVACY & TOS</p><p className='div2-homeinfo-p'>Advertiser Agreement</p><p className='div2-homeinfo-p'>Acceptable Use Policy</p><p className='div2-homeinfo-p'> Privacy Policy </p><p className='div2-homeinfo-p'> Technology Privacy </p><p className='div2-homeinfo-p'> Developer Agreement</p></div>
                <div className='div-homefooter-parent'><p className='p-divpar-homefooter'>NAVIGATE</p><p className='div2-homeinfo-p'>Advertisers</p> <p className='div2-homeinfo-p'> Developers </p><p className='div2-homeinfo-p'>Resources </p><p className='div2-homeinfo-p'> Company</p><p className='div2-homeinfo-p'>Connect</p></div>
                <div className='div-homefooter-parent'><p className='p-divpar-homefooter'>CONTACT US</p><p className='div2-homeinfo-p'>diginnovain@gmail.com</p></div>
            </div>  
            </div>     
    </div>
  )
}

export default Homefooter