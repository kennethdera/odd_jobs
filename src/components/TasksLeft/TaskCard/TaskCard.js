import React from 'react';
import { Card, CardContent, Avatar, Typography } from '@mui/material';
import { styled } from '@mui/material/styles';
import { NavLink } from 'react-router-dom';
import { TASK_STATUS } from '../../../util/constants';
import LocationOnOutlinedIcon from '@mui/icons-material/LocationOnOutlined';
import EventIcon from '@mui/icons-material/Event';
import WatchLaterOutlinedIcon from '@mui/icons-material/WatchLaterOutlined';
import Moment from "moment";

const StyledCard = styled(Card, {
  shouldForwardProp: (prop) => prop !== 'status',
})(({ status }) => ({
  borderLeft: "3px solid",
  margin: '8px 0',
  height: '100%',
  transition: 'box-shadow 0.2s, transform 0.2s',
  '&:hover': {
    boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
    transform: 'translateY(-2px)',
  },
  [`&.${TASK_STATUS.ASSIGNED}`]: {
    borderLeftColor: '#f4be36',
    '& .bottomRow .status': {
      color: '#f4be36',
      textTransform: 'uppercase'
    }
  },
  [`&.${TASK_STATUS.COMPLETED}`]: {
    borderLeftColor: '#545a77',
    '& .bottomRow .status': {
      color: '#545a77',
      textTransform: 'uppercase'
    }
  },
  [`&.${TASK_STATUS.OPEN}`]: {
    borderLeftColor: 'limegreen',
    '& .bottomRow .status': {
      color: 'limegreen',
      textTransform: 'uppercase'
    }
  },
  '& .bottomRow': {
    fontSize: 11
  },
  '& .content span': {
    color: '#545a77',
    margin: '3px 0'
  },
  '& > div:first-of-type': {
    padding: "6px 12px"
  },
}));

const TaskCard = ({ task }) => {
  return (
    <NavLink 
to={'/tasks/' + task.id}
      style={{ textDecoration: 'none' }}
      activeStyle={{
        backgroundColor: '#f5f5f5',
        borderRadius: '4px',
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
      }}
    >
      <StyledCard className={task.status}>
        <CardContent>
          <div className="heading">
            <Typography variant="subtitle1" component="span">
              {task.title}
            </Typography>
            <Typography variant="h5" component="span">
              ${task.budget}
            </Typography>
          </div>
          <div className='content'>
            <Avatar sx={{ width: 34, height: 34, float: 'right' }}>{task.postedBy.firstName[0]}</Avatar>
            <Typography variant="caption">
              <LocationOnOutlinedIcon sx={{ fontSize: 16, verticalAlign: 'middle' }} /> {`${task.location.city}, ${task.location.state}`}</Typography>
            <Typography variant="caption">
              <EventIcon sx={{ fontSize: 16, verticalAlign: 'middle' }} /> {Moment(task.date).format('ddd, D MMM')}</Typography>
            <Typography variant="caption">
              <WatchLaterOutlinedIcon sx={{ fontSize: 16, verticalAlign: 'middle' }} /> {task.time.length > 4 ? task.time : task.time.join(', ')}</Typography>
          </div>
          <hr />
          <Typography variant="caption" className="bottomRow">
            <span className="status">{task.status}</span> - 1 offers
          </Typography>
        </CardContent>
      </StyledCard>
    </NavLink>
  );
};

export default TaskCard;
