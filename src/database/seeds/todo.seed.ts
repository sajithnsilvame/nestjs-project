import { AppDataSource } from '../data-source';
import { Todo } from '../../todos/entities/todo.entity';

async function seed() {
  await AppDataSource.initialize();

  const todoRepo = AppDataSource.getRepository(Todo);

  const existing = await todoRepo.count();
  if (existing > 0) {
    console.log('Already seeded. Skipping.');
    await AppDataSource.destroy();
    return;
  }

  const todos = todoRepo.create([
    {
      title: 'Buy groceries',
      description: 'Milk, eggs, bread',
      isCompleted: false,
    },
    {
      title: 'Walk the dog',
      description: 'Evening walk at the park',
      isCompleted: false,
    },
    {
      title: 'Read a book',
      description: 'Finish the current chapter',
      isCompleted: true,
    },
  ]);

  await todoRepo.save(todos);
  console.log('Seeded 3 todos successfully.');
  await AppDataSource.destroy();
}

seed().catch((err) => {
  console.error('Seed failed:', err);
  process.exit(1);
});
