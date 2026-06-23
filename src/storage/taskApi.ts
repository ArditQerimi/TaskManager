const BASE = 'https://jsonplaceholder.typicode.com/todos';

export const fetchTasks = async () => {
  const res = await fetch(`${BASE}?_limit=10`);
  if (!res.ok) throw new Error('Failed to fetch tasks');
  const data: {id: number; title: string; completed: boolean}[] = await res.json();
  return data.map(item => ({
    id: item.id.toString(),
    title: item.title.charAt(0).toUpperCase() + item.title.slice(1),
    completed: item.completed,
  }));
};

export const createTask = async (title: string, completed: boolean) => {
  const res = await fetch(BASE, {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify({title, completed, userId: 1}),
  });
  if (!res.ok) throw new Error('Failed to create task');
  return res.json();
};

export const updateTask = async (id: string, title: string, completed: boolean) => {
  const res = await fetch(`${BASE}/${id}`, {
    method: 'PUT',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify({id, title, completed, userId: 1}),
  });
  if (!res.ok) throw new Error('Failed to update task');
  return res.json();
};

export const deleteTask = async (id: string) => {
  const res = await fetch(`${BASE}/${id}`, {method: 'DELETE'});
  if (!res.ok) throw new Error('Failed to delete task');
};
