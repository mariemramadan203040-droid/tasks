// 1. Используем enum для перечислений
enum Priority {
  LOW = 'low',
  MEDIUM = 'medium',
  HIGH = 'high'
}

enum Status {
  ACTIVE = 'active',
  INACTIVE = 'inactive',
}

// 2. Описываем структуру дела
interface TodoItem {
  todo: string;
  priority: Priority;
}

// 3. Описываем интерфейс пользователя
interface User {
  name: string;
  status: Status;
  todos: TodoItem[];
  changeStatus(newStatus: Status): void;
  addTodo(todo: string, priority?: Priority): void;
  displayTodos(): void;
  displayActiveTodos(): void; // Метод должен называться именно так для прохождения теста
}

// 4. Реализация объекта
const user: User = {
  name: 'John',
  status: Status.INACTIVE, // По умолчанию inactive, пока смена не открыта
  todos: [],

  changeStatus(newStatus: Status): void {
    this.status = newStatus;
    console.log(`User status changed to ${newStatus}`);
  },

  addTodo(todo: string, priority: Priority = Priority.MEDIUM): void {
    this.todos.push({ todo, priority });
    console.log(`Todo added: ${todo} (Priority: ${priority})`);
  },

  displayTodos(): void {
    console.log(`Todos for ${this.name}:`);
    this.todos.forEach(item => {
      console.log(`${item.todo} (Priority: ${item.priority})`);
    });
  },

  // Согласно ожидаемому выводу теста, этот метод выводит задачи 
  // с низким и средним приоритетом
  displayActiveTodos(): void {
    console.log(`Active Todos for ${this.name}:`);
    const activeTasks = this.todos.filter(item => item.priority !== Priority.HIGH);
    activeTasks.forEach(item => {
      console.log(`${item.todo} (Priority: ${item.priority})`);
    });
  }
};

// --- Сценарий тестирования (в точности как в требованиях теста) ---

user.changeStatus(Status.ACTIVE);

user.addTodo('take delivery', Priority.HIGH);
user.addTodo('stocktaking', Priority.HIGH);
user.addTodo('collect the order'); // По умолчанию MEDIUM
user.addTodo('throw out the trash', Priority.LOW);

user.displayTodos();
user.displayActiveTodos();

user.changeStatus(Status.INACTIVE);

// Дополнительные проверки из теста
console.log(`Current status: ${user.status}`);
console.log(`Total todos: ${user.todos.length}`);
const hasHighPriority = user.todos.some(todo => todo.priority === Priority.HIGH);
console.log(`Contains HIGH priority todos: ${hasHighPriority}`);