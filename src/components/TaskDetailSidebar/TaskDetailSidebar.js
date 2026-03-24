import React, { useState } from 'react';
import { Box, Button, TextField, Typography, Divider, Paper, Chip, Avatar } from '@mui/material';
import { useAuth } from '../../contexts/AuthContext';

const TaskDetailSidebar = ({ task, onMakeOffer }) => {
  const { user } = useAuth();
  const [offerAmount, setOfferAmount] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmitOffer = (e) => {
    e.preventDefault();
    if (onMakeOffer) {
      onMakeOffer({ amount: parseFloat(offerAmount), message });
    }
    setOfferAmount('');
    setMessage('');
  };

  return (
    <Paper elevation={2} sx={{ p: 3, height: 'fit-content', position: { md: 'sticky', mdTop: 24 } }}>
      {/* Quick Actions */}
      <Box sx={{ mb: 3 }}>
        <Typography variant="h6" gutterBottom>Quick Actions</Typography>
        <Button 
          variant="contained" 
          fullWidth 
          size="large" 
          sx={{ mb: 2 }}
          onClick={() => onMakeOffer({ amount: task.budget * 0.9, message: 'Interested!' })}
        >
          Make an Offer
        </Button>
      </Box>

      {/* Quick Apply Form */}
      <Divider sx={{ mb: 3 }} />
      <Typography variant="h6" gutterBottom>Quick Apply</Typography>
      <form onSubmit={handleSubmitOffer}>
        <TextField
          label="Your Offer"
          type="number"
          fullWidth
          value={offerAmount}
          onChange={(e) => setOfferAmount(e.target.value)}
          sx={{ mb: 2 }}
          inputProps={{ min: 0, max: task.budget }}
        />
        <TextField
          label="Message (optional)"
          multiline
          rows={3}
          fullWidth
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          sx={{ mb: 2 }}
        />
        <Button type="submit" variant="outlined" fullWidth>
          Send Offer
        </Button>
      </form>

      {/* Stats */}
      <Divider sx={{ mt: 3, mb: 2 }} />
      <Box>
        <Typography variant="subtitle1" sx={{ mb: 2 }}>Task Stats</Typography>
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
          <Chip label="5 Offers" size="small" sx={{ mr: 1 }} />
          <Chip label="12 Views" size="small" color="secondary" />
        </Box>
        {user && (
          <Box sx={{ mt: 2 }}>
            <Typography variant="caption">You applied: No</Typography>
          </Box>
        )}
      </Box>
    </Paper>
  );
};

export default TaskDetailSidebar;

