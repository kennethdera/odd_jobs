import React, { useState, useEffect, useCallback, useRef } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { Container, Typography, Box, Grid, TextField, Chip, CircularProgress } from '@mui/material';
import TaskCard from '../components/TasksLeft/TaskCard/TaskCard';
import Spinner from '../components/UI/Spinner/Spinner';
import axios from '../util/axios-tasks';

const NUM_TASKS_TO_FETCH = 10;
const categories = ['Handyman', 'Cleaning', 'Delivery', 'Moving', 'Lawn Care', 'Plumbing', 'Painting', 'Assembly'];

function initDataLoad(params) {
  return axios.get('api/tasks/', { params });
}

const normalizeTasks = (data) => {
  if (!data) return [];
  if (Array.isArray(data)) return data.map(task => [task.id || `id_${Math.random()}`, task]);
  if (typeof data === 'object' && data !== null) {
    const entries = Object.entries(data).map(([id, task]) => [id, task]);
    return entries.reverse();
  }
  console.warn('Unexpected tasks data format:', data);
  return [];
};

const TasksList = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [tasks, setTasks] = useState([]);
  const [hasMore, setHasMore] = useState(true);
  const [isFetching, setIsFetching] = useState(false);
  const loadRef = useRef();
  const navigate = useNavigate();

  const query = searchParams.get('search') || '';
  const category = searchParams.get('category') || '';

  const params = {
    limit: NUM_TASKS_TO_FETCH,
    ...(query && { search: query }),
    ...(category && { category }),

  };

  useEffect(() => {
    setTasks([]);
    setHasMore(true);
    initDataLoad(params)
      .then(({data}) => {
        const rawData = data?.results || data;
        const fetchedTasks = normalizeTasks(rawData);
        setTasks(fetchedTasks);
      })
      .catch(err => console.error('Error loading tasks:', err));
  }, [searchParams]);

  useEffect(() => {
    if (!loadRef.current) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && hasMore && !isFetching) {
        loadMore();
      }
    }, { threshold: 1 });

    observer.observe(loadRef.current);
    return () => observer.disconnect();
  }, [hasMore, isFetching, tasks]);

  const loadMore = useCallback(() => {
    if (hasMore && !isFetching) {
      setIsFetching(true);
      const newParams = { ...params, limit: tasks.length + NUM_TASKS_TO_FETCH + 1 };      
      axios.get('api/tasks/', { params: newParams }).then(({data}) => {
        const rawNewData = data?.results || data;
        let newTasksArray = normalizeTasks(rawNewData);
        if (!Array.isArray(newTasksArray[0]) && newTasksArray.length > NUM_TASKS_TO_FETCH) {
          newTasksArray = newTasksArray.slice(-NUM_TASKS_TO_FETCH);
        }
        if (newTasksArray.length > tasks.length) {
          setTasks(newTasksArray);
          setHasMore(true);
        } else {
          setHasMore(false);
        }
        setIsFetching(false);
      }).catch(err => {
        console.error('Load more error:', err);
        setIsFetching(false);
      });
    }
  }, [hasMore, isFetching, tasks, params]);

  const updateSearch = (newQuery) => {
    if (newQuery !== query) {
      const newParams = newQuery ? { search: newQuery } : {};
      setSearchParams(newParams);
    }
  };

  const clearFilters = () => setSearchParams({});

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Typography variant="h3" gutterBottom align="center">
        Browse Odd Jobs
      </Typography>

      {/* Top Search & Filters */}
      <Box sx={{ mb: 4, p: 3, bgcolor: 'grey.100', borderRadius: 2 }}>
        <TextField
          fullWidth
          variant="outlined"
          placeholder="Search by keyword, location..."
          value={query}
          onChange={(e) => updateSearch(e.target.value)}
          sx={{ mb: 2 }}
        />
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
          {categories.map((cat) => (
            <Chip
              key={cat}
              label={cat}
              color={category === cat ? 'primary' : 'default'}
              onClick={() => setSearchParams({ category: cat })}
              clickable
            />
          ))}
          {(query || category) && (
            <Chip label="Clear" onClick={clearFilters} color="error" />
          )}
        </Box>
      </Box>

      {/* Tasks Grid */}
      <Grid container spacing={3}>
        {tasks.map(([id, task]) => (
          <Grid item xs={12} sm={6} md={4} key={id}>
            <TaskCard task={{...task, id}} />
          </Grid>
        ))}
      </Grid>

      {isFetching && (
        <Box sx={{ display: 'flex', justifyContent: 'center', py: 4 }}>
          <CircularProgress />
        </Box>
      )}

      {hasMore && (
        <Box ref={loadRef} sx={{ height: 20 }} />
      )}

      {!hasMore && tasks.length > 0 && (
        <Typography align="center" sx={{ mt: 4, color: 'text.secondary' }}>
          No more tasks
        </Typography>
      )}
    </Container>
  );
};

export default TasksList;

