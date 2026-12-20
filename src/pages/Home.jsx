import React from 'react'
import { Link } from 'react-router-dom'

function Home() {
  return (
    <>
    {/* landing page */}
    <div style={{height:'100vh',backgroundImage:'url("/landing.png")',backgroundSize:'cover',backgroundAttachment:'fixed'}} className='d-flex justify-content-center align-items-center'>
    <div style={{backgroundColor:'#2823212f'}} className='w-50 p-5 rounded-4 text-light text-center'>
      <h3>Designe to get hired. Your skills, Your storys, Your net job-All in one.</h3>
      <Link to={'/resume'} style={{backgroundColor:'#86886e'}} className='btn text-light mt-3'>Make your resume with AI</Link>
    </div>
    </div>
    {/* About */}
    <div className='container my-5'>
      <h3 className='text-center mb-5'>What's AI RBuilder</h3>
      <div className="row">
        <div className="col-lg-1"></div>
        <div className="col-lg-5">
          <h5>Resume</h5>
          <p>An AI Resume Builder is a smart web application that uses Artificial Intelligence to help users create professional and ATS-friendly resumes effortlessly.</p>
          <h5>Cover Letters</h5>
          <p>Easily write professional cover letters.</p>
          <h5>Jobs</h5>
          <p>Automatically receive new and relevant job postings.</p>
          <h5>Applications</h5>
          <p>Effortlessly manage and track your job applications in an organized manner.</p>
        </div>
        <div className="col-lg-1"></div>
        <div className="col-lg-5">
          <img width={'100%'} height={'380px'} src="/about.png" alt="resume" />
        </div>
      </div>
    </div>
    {/* Banner session */}
    <div style={{height:'80vh',backgroundImage:'url("/banner.png")',backgroundSize:'cover',backgroundAttachment:'fixed',backgroundPosition:'center'}}></div>
    {/* testimony */}
    <div className='container my-5'>
      <h3 className='text-center mb-5'>Testimony</h3>
      <div className='row align-items-center'>
        <div className="col-lg-1"></div>
        <div className="col-lg-5">
          <h5 className='mb-4'>Trusted by professionals worldwide.</h5>
          <p style={{textAlign:'justify'}}>At LiveCareer, we don't just help you create résumés - We help you land the job. Whether you're a seasoned professional or just starting out, our tools are designed to get results.</p>
          <p style={{textAlign:'justify'}}>In fact, users who used LiveCareer reported getting hired an average of 48 days faster.</p>
          <p style={{textAlign:'justify'}}>Join thousands of job-seekers who've fast-tracked their careers with a résumé that truly stands out.</p>
        </div>
        <div className="col-lg-1"></div>
        <div className="col-lg-5">
          <div className="row g-2">
            <div className="col-md-3 col-sm-4">
              <img className='img-fluid' src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" alt="testimony" />
            </div>
            <div className="col-md-3 col-sm-4">
              <img className='img-fluid' src="https://images.unsplash.com/photo-1641260783083-a0af6cf964ca?q=80&w=1092&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" alt="testimony" />
            </div>
            <div className="col-md-3 col-sm-4">
              <img className='img-fluid' src="https://plus.unsplash.com/premium_photo-1664298528358-790433ba0815?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" alt="testimony" />
            </div>
            <div className="col-md-3 col-sm-4">
              <img className='img-fluid' src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" alt="testimony" />
            </div>
            <div className="col-md-3 col-sm-4">
              <img className='img-fluid' src="https://plus.unsplash.com/premium_photo-1664298528358-790433ba0815?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" alt="testimony" />
            </div>
            <div className="col-md-3 col-sm-4">
              <img className='img-fluid' src="https://plus.unsplash.com/premium_photo-1688350808212-4e6908a03925?q=80&w=1169&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" alt="testimony" />
            </div>
            <div className="col-md-3 col-sm-4">
              <img className='img-fluid' src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" alt="testimony" />
            </div>
            <div className="col-md-3 col-sm-4">
              <img className='img-fluid' src="https://images.unsplash.com/photo-1619895862022-09114b41f16f?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" alt="testimony" />
            </div>
            <div className="col-md-3 col-sm-4">
              <img className='img-fluid' src="https://plus.unsplash.com/premium_photo-1688350808212-4e6908a03925?q=80&w=1169&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" alt="testimony" />
            </div>
            <div className="col-md-3 col-sm-4">
              <img className='img-fluid' src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" alt="testimony" />
            </div>
            <div className="col-md-3 col-sm-4">
              <img className='img-fluid' src="https://plus.unsplash.com/premium_photo-1682433049239-01534ad1eca8?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" alt="testimony" />
            </div>
            <div className="col-md-3 col-sm-4">
              <img className='img-fluid' src="https://plus.unsplash.com/premium_photo-1688350808212-4e6908a03925?q=80&w=1169&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" alt="testimony" />
            </div>
          </div>
        </div>
      </div>
    </div>
    </>
  )
}

export default Home