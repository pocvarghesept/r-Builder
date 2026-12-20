import React from 'react'
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import Tooltip from '@mui/material/Tooltip';
import { Link } from 'react-router-dom';

function Header() {
  const aboutus ="AI Rbuilder (AI Rebuilder) is an AI-powered tool that helps users create and rebuild websites or applications using artificial intelligence. It allows users to generate website layouts, components, and designs from simple text prompts, reducing the need to write code manually."
  return (
     <Box sx={{ flexGrow: 1 }}>
      <AppBar position="static" style={{backgroundColor:'#1f1612'}}>
        <Toolbar>
          <IconButton
            size="large"
            edge="start"
            color="inherit"
            aria-label="menu"
            sx={{ mr: 2 }}
          >
            <img width={"40px"} src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSkqF_jb7B-tLkALcNfd2JMBtZrYIn-vcYuLWE9Vh2aPzcHiDogKOiwcSox&s=10" alt="icon" />
          </IconButton>
          <Typography variant="h5" component="div" sx={{ flexGrow: 1, fontFamily:'Lato',fontWeight: 600 }}>
           <Link to={'/'} className="text-light text-decoration-none"> AI RBuider</Link>
          </Typography>
          <Tooltip title={aboutus}><Button color="inherit" className='fs-6' sx={{fontFamily:'Lato'}}>Login</Button></Tooltip>
        </Toolbar>
      </AppBar>
    </Box>
  )
}

export default Header