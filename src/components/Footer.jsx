import React from 'react'
import { AiOutlineMail } from 'react-icons/ai'
import { CiFacebook, CiTwitter } from 'react-icons/ci'
import { IoLogoInstagram } from 'react-icons/io'
import { MdOutlineLocalPhone } from 'react-icons/md'

function Footer() {
  return (
    <div style={{height:'370px',backgroundColor:'#1f1612'}} className='container-fluid p-5 text-light'>
      <div className='row'>
         <div className="col-lg-4">
          <h4>AI RBuilder</h4>
          <p style={{textAlign:'justify'}}>Lorem ipsum dolor sit amet consectetur adipisicing elit. Perferendis facere, temporibus omnis eaque, ab cumque ratione earum quo, culpa id tempora fuga aliquid? Temporibus possimus id corporis expedita ad accusantium. lorem, ipsum dolor sit amet consectetur adipisicing elit. Recusandae quibusdam rem ipsa! Commodi pariatur minus tempore fuga obcaecati, dolorem, dolorum natus molestiae reprehenderit quod aliquid repellendus rem ad repudiandae modi.</p>
         </div>
         <div className="col-lg-4"></div>
         <div className="col-lg-4">
            <h4>Contact US</h4>
            <p><AiOutlineMail /> resumeBuilder@gmail.com</p>
            <p><MdOutlineLocalPhone /> +91 9654382270</p>
            <h5 className='my-3'>Connect with us</h5>
            <div className="fs-5">
              <CiFacebook />
              <IoLogoInstagram className='mx-2' />
              <CiTwitter />
            </div>
         </div>
      </div>
      <h5 className='text-center my-3'>Designe and Build with react</h5>
    </div>
  )
}

export default Footer