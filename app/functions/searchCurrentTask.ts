function searchCurrentTask(tasks:any, taskId:any) {

    for (let a = 0; a < tasks.length; a++) {
        if (tasks[a].id === taskId) {
            return tasks[a];
        }
    }

}

export default searchCurrentTask;
