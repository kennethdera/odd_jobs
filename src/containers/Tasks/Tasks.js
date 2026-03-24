import React, { useState, useEffect, useCallback } from 'react';
import { useParams } from 'react-router-dom';
import TasksLeft from '../../components/TasksLeft/TasksLeft';
import TasksRight from '../../components/TasksRight/TasksRight';
import Grid from '@mui/material/Grid';
import MediaQuery from 'react-responsive';
import axios from '../../util/axios-tasks';

const NUM_TASKS_TO_FETCH = 10;

function initDataLoad() {
        return axios.get('api/tasks/', {
        params: {
             limit: NUM_TASKS_TO_FETCH
        }
    })
}

function loadTask(taskId) {
    return axios.get(`api/tasks/${taskId}/`)
}

const normalizeTasks = (data) => {
    if (!data) return [];
    if (Array.isArray(data)) return data.map(task => [task.id || `id_${Math.random()}`, task]);
    if (typeof data === 'object' && data !== null) {
        const entries = Object.entries(data).map(([id, task]) => [id, task]);
        return entries.reverse(); // preserve existing reverse behavior
    }
    console.warn('Unexpected tasks data format:', data);
    return [];
};

const Tasks = () => {
    const { taskId } = useParams();
    const [hasMore, setHasMore] = useState(true);
    const [isFetching, setIsFetching] = useState(false);
    const [taskError, setTaskError] = useState(null);
    const [taskLoading, setTaskLoading] = useState(false);
    const [taskIds, setTaskIds] = useState([]);
    const [selectedTask, setSelectedTask] = useState(null);
    const [tasks, setTasks] = useState([]);

    // Initial list load (independent of taskId)
    useEffect(() => {
        initDataLoad()
            .then(({data}) => {
                const rawData = data?.results || data;
                const fetchedTasks = normalizeTasks(rawData);
                setTasks(fetchedTasks);
                setTaskIds(fetchedTasks.map(([id]) => id));
            })
            .catch(err => {
                console.error('Error loading task list:', err);
                setTasks([]);
            });
    }, []); 

    // Fetch/update selectedTask when taskId changes
    useEffect(() => {
        if (!taskId) {
            setSelectedTask(null);
            setTaskError(null);
            return;
        }

        setTaskLoading(true);
        setTaskError(null);

        loadTask(taskId)
            .then(({data}) => {
                setSelectedTask(data);
                setTaskLoading(false);
            })
            .catch(err => {
                console.error('Error loading task detail:', err);
                setTaskError('Task not found');
                setSelectedTask(null);
                setTaskLoading(false);
            });
    }, [taskId]);

    const loadMoreTasks = useCallback(() => {
        if (hasMore && !isFetching && tasks) {
            setIsFetching(true);

            axios.get('api/tasks/', {
                params: {
                    limit: (tasks.length + NUM_TASKS_TO_FETCH + 1)
                }
            }).then(({data}) => {
                const rawNewData = data?.results || data;
                let newTasksArray = normalizeTasks(rawNewData);
                
                // Preserve slice logic for non-array-of-arrays
                if (!Array.isArray(newTasksArray[0]) && newTasksArray.length > NUM_TASKS_TO_FETCH) {
                    newTasksArray = newTasksArray.slice(-NUM_TASKS_TO_FETCH);
                }
                
                const newTaskIds = newTasksArray.map(([id]) => id);
                
                if (newTasksArray.length > tasks.length) {
                    setTasks(newTasksArray);
                    setTaskIds(newTaskIds);
                    setHasMore(newTasksArray.length > tasks.length);
                } else {
                    setHasMore(false);
                }
                setIsFetching(false);
            }).catch(err => {
                console.error('Error loading more tasks:', err);
                setIsFetching(false);
            });
        }
    }, [hasMore, isFetching, tasks]);

    const currentTasks = tasks;
    const currentSelectedTask = taskLoading ? { loading: true } : (taskError ? { error: taskError } : selectedTask);

    return ( 
        <Grid container spacing={16} justify="center">
            <MediaQuery maxWidth={880}>
                {(matches) =>{
                    let leftVisible =  true;
                    let rightVisible = true;
                    let leftWidth = 3;
                    let rightWidth = 5;                            

                    if (matches) {
                        rightVisible = currentSelectedTask !== null;
                        leftVisible = !rightVisible;
                        leftWidth = 6;
                        rightWidth = 10;
                    }                        

                    return  <>
                        <TasksLeft tasks={currentTasks} visible={leftVisible} width={leftWidth} loadMore={loadMoreTasks}/>
                        <TasksRight task={currentSelectedTask} visible={rightVisible} width={rightWidth}/>
                    </>
                } }
            </MediaQuery>
        </Grid>
    );
}

export default Tasks;

