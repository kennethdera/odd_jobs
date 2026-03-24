import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Container, Typography, Box, TextField, Button, Grid, Chip, MenuItem } from '@mui/material';
import axios from '../util/axios-tasks';
import { TASK_STATUS } from '../util/constants';

const PostJob = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    budget: '',
    city: '',
    state: '',
    date: '',
    time: [],
    status: TASK_STATUS.OPEN
  });
  const [times, setTimes] = useState(['Morning', 'Afternoon', 'Evening']);
  const [selectedTimes, setSelectedTimes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleTimeToggle = (time) => {
    setSelectedTimes(prev => 
      prev.includes(time) ? prev.filter(t => t !== time) : [...prev, time]
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const taskData = {
        title: formData.title,
        description: formData.description,
        budget: parseFloat(formData.budget),
        location: { city: formData.city, state: formData.state },
        date: formData.date,
        time: selectedTimes,
        status: formData.status,
      };
      await axios.post('api/tasks/', taskData);
      setMessage('Job posted successfully!');
      setTimeout(() => navigate('/tasks'), 1500);
    } catch (err) {
      setMessage('Error posting job: ' + (err.response?.data || err.message));
    }
    setLoading(false);
  };

  return (
    <Container maxWidth="md" sx={{ py: 6 }}>
      <Typography variant="h3" gutterBottom align="center">
        Post a New Job
      </Typography>
      
      {message && (
        <Box sx={{ p: 2, mb: 3, bgcolor: message.includes('Error') ? 'error.light' : 'success.light', borderRadius: 1 }}>
          <Typography>{message}</Typography>
        </Box>
      )}

      <Box component="form" onSubmit={handleSubmit}>
        <Grid container spacing={3}>
          <Grid item xs={12}>
            <TextField
              fullWidth
              label="Job Title"
              name="title"
              value={formData.title}
              onChange={handleChange}
              required
            />
          </Grid>
          <Grid item xs={12}>
            <TextField
              fullWidth
              label="Description"
              name="description"
              multiline
              rows={4}
              value={formData.description}
              onChange={handleChange}
              required
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              label="Budget ($)"
              name="budget"
              type="number"
              value={formData.budget}
              onChange={handleChange}
              required
            />
          </Grid>
          <Grid item xs={12} sm={3}>
            <TextField
              fullWidth
              label="City"
              name="city"
              value={formData.city}
              onChange={handleChange}
              required
            />
          </Grid>
          <Grid item xs={12} sm={3}>
            <TextField
              fullWidth
              label="State"
              name="state"
              value={formData.state}
              onChange={handleChange}
              required
            />
          </Grid>
          <Grid item xs={12}>
            <TextField
              fullWidth
              label="Date"
              name="date"
              type="date"
              value={formData.date}
              onChange={handleChange}
              InputLabelProps={{ shrink: true }}
              required
            />
          </Grid>
          <Grid item xs={12}>
            <Typography variant="subtitle1" gutterBottom>Available Times</Typography>
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
              {times.map((time) => (
                <Chip
                  key={time}
                  label={time}
                  onClick={() => handleTimeToggle(time)}
                  color={selectedTimes.includes(time) ? 'primary' : 'default'}
                  clickable
                />
              ))}
            </Box>
          </Grid>
        </Grid>
        
        <Box sx={{ mt: 4, textAlign: 'center' }}>
          <Button type="submit" variant="contained" size="large" disabled={loading}>
{loading ? 'Posting...' : 'Post Job'}
          </Button>
        </Box>
      </Box>
    </Container>
  );
};

export default PostJob;

