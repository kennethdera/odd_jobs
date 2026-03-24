import React, { useState } from 'react';
import { 
  AppBar, Toolbar, Typography, InputBase, Button, IconButton, Drawer, List, ListItem, 
  useMediaQuery, useTheme 
} from '@mui/material';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import MenuIcon from '@mui/icons-material/Menu';
import SearchIcon from '@mui/icons-material/Search';
import styled from '@mui/material/styles/styled';

const SearchContainer = styled('div')(({ theme }) => ({
  position: 'relative',
  backgroundColor: '#f5f5f5',
  borderRadius: theme.shape.borderRadius,
  marginLeft: 0,
  width: '100%',
  maxWidth: '400px',
  [theme.breakpoints.up('md')]: {
    marginLeft: theme.spacing(1),
    width: 'auto',
  },
}));

const SearchIconWrapper = styled('div')(({ theme }) => ({
  padding: theme.spacing(0, 2),
  height: '100%',
  position: 'absolute',
  pointerEvents: 'none',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
}));

const StyledInputBase = styled(InputBase)(({ theme }) => ({
  color: 'inherit',
  '& .MuiInputBase-input': {
    padding: theme.spacing(1, 1, 1, 0),
    paddingLeft: `calc(1em + ${theme.spacing(4)})`,
    transition: theme.transitions.create('width'),
    width: '100%',
    [theme.breakpoints.up('md')]: {
      width: '30ch',
    },
  },
}));

const NavLinks = () => {
  const { token, logout } = useAuth();
  const navigate = useNavigate();

  return (
  <List>
    <ListItem button component={Link} to="/tasks">Browse Tasks</ListItem>
    <ListItem button component={Link} to="/post-job">Post a Job</ListItem>
    {token ? (
      <>
        <ListItem button onClick={() => {
          logout();
          navigate('/');
        }}>Logout</ListItem>
      </>
    ) : (
      <ListItem button component={Link} to="/login">Login</ListItem>
    )}
  </List>
);
};

const Layout = ({ children }) => {
  const { token, logout } = useAuth();
  const navigate = useNavigate();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  const toggleDrawer = (open) => (event) => {
    if (event.type === 'keydown' && (event.key === 'Tab' || event.key === 'Shift')) return;
    setDrawerOpen(open);
  };

  return (
    <>
      <AppBar position="static">
        <Toolbar>
          <Typography 
            variant="h6" 
            component={Link} 
            to="/" 
            sx={{ textDecoration: 'none', color: 'inherit', flexGrow: 1 }}
          >
            Odd Jobs
          </Typography>
          
          <SearchContainer>
            <SearchIconWrapper>
              <SearchIcon />
            </SearchIconWrapper>
            <StyledInputBase
              placeholder="Search jobs (location, category)…"
              inputProps={{ 'aria-label': 'search' }}
            />
          </SearchContainer>

          {isMobile ? (
            <IconButton 
              edge="end" 
              color="inherit" 
              onClick={toggleDrawer(true)}
              sx={{ ml: 1 }}
            >
              <MenuIcon />
            </IconButton>
          ) : (
            <>
              <Button color="inherit" component={Link} to="/post-job" sx={{ mx: 1 }}>
                Post a Job
              </Button>
              {token ? (
                <Button color="inherit" onClick={() => {
                  logout();
                  navigate('/');
                }}>
                  Logout
                </Button>
              ) : (
                <Button color="inherit" component={Link} to="/login">
                  Login
                </Button>
              )}
            </>
          )}
        </Toolbar>
      </AppBar>

      <Drawer anchor="right" open={drawerOpen} onClose={toggleDrawer(false)}>
        <div role="presentation" onClick={toggleDrawer(false)} onKeyDown={toggleDrawer(false)}>
          <NavLinks />
        </div>
      </Drawer>

      <div style={{ padding: '20px' }}>
        {children}
      </div>
    </>  
  );
};

export default Layout;

