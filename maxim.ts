// 1. Универсальный класс Стек (Stack) на дженериках
class Stack<T> {
  private items: T[] = [];

  // Поместить элемент наверх
  push(item: T): void {
    this.items.push(item);
  }

  // Достать элемент сверху
  pop(): T | undefined {
    return this.items.pop();
  }

  // Проверить верхний элемент, не доставая его
  peek(): T | undefined {
    return this.items[this.items.length - 1];
  }

  // Получить количество элементов в стеке
  size(): number {
    return this.items.length;
  }

  // Вспомогательный метод для очистки или инициализации
  clear(): void {
    this.items = [];
  }
}

// 2. Класс Ханойской башни
class HanoiTower<T> {
  private pegs: { [key: string]: Stack<T> };
  private pegNames: string[];

  constructor(first = "First", second = "Second", third = "Third") {
    this.pegNames = [first, second, third];
    this.pegs = {
      [first]: new Stack<T>(),
      [second]: new Stack<T>(),
      [third]: new Stack<T>(),
    };
  }

  // Метод для начального заполнения первого стержня дисками
  // Диски должны передаваться в порядке уменьшения: [большой, средний, маленький]
  addDisks(disks: T[]): void {
    const firstPeg = this.pegs[this.pegNames[0]];
    firstPeg.clear();
    for (const disk of disks) {
      firstPeg.push(disk);
    }
  }

  // Публичный метод для запуска решения
  solve(): void {
    const totalDisks = this.pegs[this.pegNames[0]].size();
    if (totalDisks === 0) {
      console.log("Нет дисков для перемещения!");
      return;
    }

    // Запускаем рекурсивный алгоритм
    // Переносим n дисков с 1-го стержня на 2-й, используя 3-й как вспомогательный
    this.moveTower(
      totalDisks,
      this.pegNames[0],
      this.pegNames[1],
      this.pegNames[2]
    );
  }

  // Рекурсивный метод решения
  private moveTower(
    n: number,
    fromPeg: string,
    toPeg: string,
    auxPeg: string
  ): void {
    if (n === 1) {
      this.moveSingleDisk(fromPeg, toPeg);
      return;
    }

    // Шаг 1: Перемещаем n-1 дисков на вспомогательный стержень
    this.moveTower(n - 1, fromPeg, auxPeg, toPeg);

    // Шаг 2: Перемещаем самый большой оставшийся диск на целевой стержень
    this.moveSingleDisk(fromPeg, toPeg);

    // Шаг 3: Перемещаем n-1 дисков со вспомогательного на целевой стержень
    this.moveTower(n - 1, auxPeg, toPeg, fromPeg);
  }

  // Логика перемещения одного диска между стеками с выводом в консоль
  private moveSingleDisk(fromPeg: string, toPeg: string): void {
    const disk = this.pegs[fromPeg].pop();
    if (disk !== undefined) {
      this.pegs[toPeg].push(disk);
      console.log(`Переместить диск ${disk} с ${fromPeg} на ${toPeg}`);
    }
  }
}