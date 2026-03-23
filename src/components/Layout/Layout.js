import React from 'react';
import { AppBar, Toolbar, Typography } from '@mui/material';
import { Link } from 'react-router-dom';

const Layout = ({ children }) => {
  return (
    <>
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" component={Link} to="/" sx={{ textDecoration: 'none', color: 'inherit' }}>
            Fairtasker
          </Typography>
        </Toolbar>
      </AppBar>
      <div style={{ padding: '8px' }}>
        {children}
      </div>
    </>
  );
};

export default Layout;
