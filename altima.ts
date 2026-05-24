class User {
    // 1. Обращение только через User.userName (статическое свойство)
    static userName: string;

    // 2. Доступно только внутри класса User
    private surname: string;

    // 3. Доступно в классе User и классах-наследниках
    protected age: number;

    constructor(userName: string, surname: string, age: number) {
        // Установка статического свойства через имя класса
        User.userName = userName;
        this.surname = surname;
        this.age = age;
    }

    // 4. Доступны без ограничений (public по умолчанию, но указываем явно)
    public setAge(age: number): void {
        this.age = age;
    }

    public getAge(): number {
        return this.age;
    }
}

// --- Проверка (для самоконтроля) ---

const john = new User("John123", "Doe", 30);

console.log(User.userName); // Работает: John123
// console.log(john.surname); // Ошибка: Property 'surname' is private
// console.log(john.age);     // Ошибка: Property 'age' is protected

console.log(john.getAge());   // Работает: 30
john.setAge(31);
console.log(john.getAge());   // Работает: 31