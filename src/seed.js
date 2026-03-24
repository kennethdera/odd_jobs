// ./seed.js

const axios = require("axios");
const faker = require('faker');
const tasksurl = 'http://127.0.0.1:8000/api/tasks/';
const tasks = Array(50).fill(0);

const TASK_STATUS = {
    ASSIGNED: 'assigned',
    COMPLETED: 'completed',
    OPEN: 'open',
}

const getStatus = (status) => {
    switch (status) {
        case 0: return TASK_STATUS.OPEN;
        case 1: return TASK_STATUS.ASSIGNED;
        default: return TASK_STATUS.COMPLETED
    }
}

const getTime = (times) => {
    let time = [];
    switch (times) { 
        case 4: time.unshift('Night');
        case 3: time.unshift('Afternoon');
        case 2: time.unshift('Lunch');
        case 1: time.unshift('Morning'); break;
        default: time = ['Anytime']; break;
    }

    return time.join(' / ');
}

function iterateSeries(collection, iteratorCallback) {

    var stoppingPoint = collection.length;

    function iterate(index) {

        if (index === stoppingPoint) {
            console.log('Database has been seeded');
            return;
        }

        iteratorCallback(index, () => {
            iterate(index + 1)
        })

    }

    iterate(0)
}

iterateSeries(tasks, (i, callback) => {
    
        const date = faker.date.future();
        const dateStr = date.toISOString().split('T')[0];
        const time = getTime(faker.random.number({min:0, max:4}));
        const location = JSON.stringify({
            city: faker.address.city(),
            state: faker.address.stateAbbr()
        });

        axios.post(tasksurl, {
            title: `Task ${i}`,
            description: faker.lorem.sentences(3),
            budget: faker.random.number({min:5, max:2000}),
            postedBy: 2,
            date: dateStr,
            time: time,
            location: location,
            status: getStatus(i % 3)
        }).then(() => { 
            console.log(`Seeded Task ${i}`);
            callback() 
        }).catch((err) => {console.log('Error seeding Task', i, err.response?.data || err.message)})
})
