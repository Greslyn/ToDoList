const { createApp } = Vue;

createApp({
    data() {
        return {
            tasks: [
                { id: 1, text: 'Aprender Vue.js', completed: true },
                { id: 2, text: 'Hacer tarea de Sebas', completed: false },
                { id: 3, text: 'Bombardear Perú', completed: false }
            ],
            newTaskText: '',
            nextTaskId: 4 
        }
    },
    methods: {
        addTask() {
            const trimmedText = this.newTaskText.trim();
            if (trimmedText === '') return;
            const newTask = {
                id: this.nextTaskId++,
                text: trimmedText,
                completed: false
            };
            this.tasks.unshift(newTask);
            this.newTaskText = '';
        },
        deleteTask(taskIdToDelete) {
            this.tasks = this.tasks.filter(task => task.id !== taskIdToDelete);
        }
    }
}).mount('#app');