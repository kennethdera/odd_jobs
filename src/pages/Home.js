import React, { useState, useEffect } from 'react';
import { Container, Typography, Box, Chip, Grid, Button } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import axios from '../util/axios-tasks';
import TaskCard from '../components/TasksLeft/TaskCard/TaskCard';

const categories = [
  'Handyman', 'Cleaning', 'Delivery', 'Moving', 'Lawn Care', 'Plumbing', 'Painting', 'Assembly'
];

const Home = () => {
  const [featuredTasks, setFeaturedTasks] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    axios.get('api/tasks/', { params: { limit: 6, status: 'OPEN' } })
      .then(({ data }) => {
        const tasks = data.results || Object.values(data).slice(0, 6);
        setFeaturedTasks(tasks);
      })
      .catch(console.error);
  }, []);

  const handleSearch = (searchTerm) => {
    navigate(`/tasks?search=${encodeURIComponent(searchTerm)}`);
  };

  const handleCategory = (cat) => {
    navigate(`/tasks?category=${encodeURIComponent(cat)}`);
  };

  return (
    <Container maxWidth="lg">
      {/* Hero */}
      <Box sx={{ textAlign: 'center', py: 8, bgcolor: '#f8f9fa' , borderRadius: 2, mt: 4 }}>
        <Typography variant="h2" gutterBottom>
          Find Local Odd Jobs Near You
        </Typography>
        <Typography variant="h5" color="text.secondary" paragraph>
          Connect with trusted locals for quick jobs. Post or browse today!
        </Typography>
        <Button 
          variant="contained" 
          size="large" 
          sx={{ mt: 2, px: 4 }}
          onClick={() => navigate('/post-job')}
        >
          Post a Job
        </Button>
      </Box>

      {/* Categories */}
      <Box sx={{ py: 6 }}>
        <Typography variant="h4" gutterBottom align="center">
          Popular Categories
        </Typography>
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, justifyContent: 'center' }}>
          {categories.map((cat) => (
            <Chip 
              key={cat} 
              label={cat} 
              onClick={() => handleCategory(cat)}
              clickable 
              sx={{ fontSize: '1.1rem' }}
            />
          ))}
        </Box>
      </Box>

      {/* Featured Tasks */}
      <Box sx={{ py: 6 }}>
        <Typography variant="h4" gutterBottom align="center">
          Featured Jobs
        </Typography>
        <Grid container spacing={3}>
          {featuredTasks.map((task, idx) => (
            <Grid item xs={12} sm={6} md={4} key={task.id || idx}>
              <TaskCard task={task} />
            </Grid>
          ))}
        </Grid>
        <Box sx={{ textAlign: 'center', mt: 4 }}>
          <Button variant="outlined" size="large" onClick={() => navigate('/tasks')}>
            View All Jobs
          </Button>
        </Box>
      </Box>
    </Container>
  );
};

export default Home;

