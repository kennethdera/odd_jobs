import React, { useEffect, useRef } from 'react';
import TaskCard from "./TaskCard/TaskCard";
import { Grid } from '@mui/material';
import Spinner from '../UI/Spinner/Spinner';

const TasksLeft = ({ tasks, visible, width, loadMore }) => {
  const ref = useRef();

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        loadMore();
      }
    }, { threshold: 1 });

    const currentRef = ref.current;
    if (currentRef) observer.observe(currentRef);

    return () => {
      if (currentRef) observer.unobserve(currentRef);
    };
  }, [loadMore]);

  let taskCards = null;
    
  if (tasks) {
    taskCards = tasks.map(([id, task]) => {
      task.id = id;
      return <TaskCard key={id} task={task} />
    });
    
    taskCards.splice(-2, 0, <div key="watched" ref={ref} />);
  }

  const display = visible ? {} : { display: 'none' };

  return (
    <Grid item xs={width} className="i-scroll tlc-width" style={display}>
      {taskCards || <Spinner /> }
    </Grid>
  );
};

export default TasksLeft;
