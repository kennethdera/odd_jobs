import React from 'react';
import TasksMap from './TasksMap/TasksMap';
import TaskDetails from './TaskDetails/TaskDetails';
import Spinner from '../UI/Spinner/Spinner';

import { Grid } from '@mui/material';

const TasksRight = ({ task, visible, width }) => {
  const styles = visible ? {} : { display: 'none' };

  styles.backgroundColor = 'white';

  if (task?.loading) {
    return (
      <Grid item xs={width} className='i-scroll' style={styles}>
        <div style={{ padding: '20px', textAlign: 'center' }}>
          <Spinner />
        </div>
      </Grid>
    );
  }

  if (task?.error) {
    return (
      <Grid item xs={width} className='i-scroll' style={styles}>
        <div style={{ padding: '20px', textAlign: 'center', color: 'red' }}>
          Error: {task.error}
        </div>
      </Grid>
    );
  }

  return (
    <Grid item xs={width} className='i-scroll' style={styles}>
      { task ? <TaskDetails task={task} /> : <TasksMap /> }         
    </Grid>
  );
};

export default TasksRight;
