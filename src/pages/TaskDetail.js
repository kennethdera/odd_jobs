import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  Container, Typography, Box, Grid, Card, CardContent, Chip, Button, Avatar, 
  Divider, Accordion, AccordionSummary, AccordionDetails, IconButton 
} from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import PlaceIcon from '@mui/icons-material/Place';
import EventIcon from '@mui/icons-material/Event';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import PersonIcon from '@mui/icons-material/Person';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
import Spinner from '../components/UI/Spinner/Spinner';
import TasksMap from '../components/TasksRight/TasksMap/TasksMap';
import TaskDetailSidebar from '../components/TaskDetailSidebar/TaskDetailSidebar';
import axios from '../util/axios-tasks';
import { useAuth } from '../contexts/AuthContext';
import Moment from 'moment';

const TaskDetail = () => {
  const { taskId } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [task, setTask] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [expanded, setExpanded] = useState(false);

  const handleMakeOffer = (offerData) => {
    console.log('Offer submitted:', { taskId, ...offerData });
    // TODO: axios.post(`/api/tasks/${taskId}/offers/`, offerData)
    alert('Offer submitted! (stub)');
  };

  useEffect(() => {
    if (taskId) {
      setLoading(true);
      axios.get(`api/tasks/${taskId}/`)
        .then(({ data }) => {
          setTask(data);
          setLoading(false);
        })
        .catch(err => {
          console.error(err);
          setError('Task not found');
          setLoading(false);
        });
    }
  }, [taskId]);

  if (loading) return <Spinner />;
  if (error || !task) return <Typography color="error">{error || 'No task'}</Typography>;

  const posterName = `${task.postedBy?.firstName || 'User'} ${task.postedBy?.lastName?.[0] || ''}.`;

  return (
    <Container maxWidth="xl" sx={{ py: 4 }}>
      {/* Header */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
        <Button variant="outlined" startIcon={<span>←</span>} onClick={() => navigate('/tasks')}>
          Back to Tasks
        </Button>
        <Chip label={task.status.toUpperCase()} color="primary" size="large" />
      </Box>

      {/* Main Grid */}
      <Grid container spacing={4}>
        {/* Left Sidebar */}
        <Grid item xs={12} md={3}>
          <TaskDetailSidebar task={task} onMakeOffer={handleMakeOffer} />
        </Grid>

        {/* Right Main Content */}
        <Grid item xs={12} md={9}>
          {/* Hero Section */}
          <Card sx={{ mb: 4 }}>
            <CardContent>
              <Box sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, alignItems: { sm: 'flex-start' }, gap: 2, mb: 3 }}>
                <Avatar sx={{ width: 56, height: 56, bgcolor: 'primary.main' }}>
                  <PersonIcon />
                </Avatar>
                <Box sx={{ flexGrow: 1 }}>
                  <Typography variant="h3" component="h1" gutterBottom sx={{ fontWeight: 700 }}>
                    {task.title}
                  </Typography>
                  <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
                    <Typography variant="body2" color="text.secondary">
                      Posted by {posterName}
                    </Typography>
                    <IconButton size="small"><AccessTimeIcon fontSize="small" /></IconButton>
                    <Typography variant="body2" color="text.secondary">
                      {Moment(task.createdAt).fromNow()}
                    </Typography>
                  </Box>
                </Box>
                <Chip
                  icon={<AttachMoneyIcon />}
                  label={`$${task.budget}`}
                  color="success"
                  size="large"
                  sx={{ fontSize: '1.1rem', fontWeight: 600 }}
                />
              </Box>

              {/* Metadata Grid */}
              <Grid container spacing={2} sx={{ mb: 3 }}>
                <Grid item xs={6}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <PlaceIcon color="action" />
                    <Typography variant="body1">{task.location?.city || task.location}, {task.location?.state}</Typography>
                  </Box>
                </Grid>
                <Grid item xs={6}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <EventIcon color="action" />
                    <Typography variant="body1">{Moment(task.date).format('MMM DD, YYYY')}</Typography>
                  </Box>
                </Grid>
              </Grid>
            </CardContent>
          </Card>

          {/* Description */}
          <Card sx={{ mb: 4 }}>
            <Accordion expanded={expanded} onChange={(e, isExpanded) => setExpanded(isExpanded)} sx={{ boxShadow: 'none' }}>
              <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                <Typography variant="h6">Task Description</Typography>
              </AccordionSummary>
              <AccordionDetails>
                <Typography variant="body1" sx={{ whiteSpace: 'pre-wrap' }}>
                  {task.description}
                </Typography>
              </AccordionDetails>
            </Accordion>
          </Card>

          {/* Map */}
          <Card sx={{ mb: 4 }}>
            <CardContent>
              <TasksMap task={task} />
            </CardContent>
          </Card>

          {/* Similar Tasks Teaser */}
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>Similar Tasks</Typography>
              <Box sx={{ display: 'flex', gap: 2, overflowX: 'auto' }}>
                {/* Placeholder cards */}
                {[...Array(3)].map((_, i) => (
                  <Box key={i} sx={{ minWidth: 200, p: 2, border: '1px solid', borderRadius: 1 }}>
                    <Typography variant="subtitle1">Similar Task {i+1}</Typography>
                    <Typography variant="body2">$150</Typography>
                  </Box>
                ))}
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Container>
  );
};

export default TaskDetail;

