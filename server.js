import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { TodoList } from './todos.js';

const PAGE = new URL('./public/index.html', import.meta.url);

// The page at /, and the list as JSON at /api/todos.
export function createApp(todos = new TodoList()) {
  return createServer(async (request, response) => {
    const { pathname } = new URL(request.url, 'http://localhost');
    const id = Number(pathname.match(/^\/api\/todos\/(\d+)$/)?.[1]);
    try {
      if (request.method === 'GET' && pathname === '/') {
        response.writeHead(200, { 'content-type': 'text/html; charset=utf-8' });
        return response.end(await readFile(PAGE));
      }
      if (request.method === 'GET' && pathname === '/api/todos') return send(response, 200, todos.all());
      if (request.method === 'POST' && pathname === '/api/todos') {
        const { title } = await readJson(request);
        return send(response, 201, todos.add(title));
      }
      if (request.method === 'PATCH' && id) {
        const item = todos.toggle(id);
        return item ? send(response, 200, item) : send(response, 404, { error: 'No such to-do' });
      }
      if (request.method === 'DELETE' && id) {
        return todos.remove(id) ? send(response, 204) : send(response, 404, { error: 'No such to-do' });
      }
      send(response, 404, { error: 'Not found' });
    } catch {
      send(response, 400, { error: 'Bad request' });
    }
  });
}

function send(response, status, body) {
  if (body === undefined) return response.writeHead(status).end();
  response.writeHead(status, { 'content-type': 'application/json' });
  response.end(JSON.stringify(body));
}

async function readJson(request) {
  let text = '';
  for await (const chunk of request) text += chunk;
  return JSON.parse(text || '{}');
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const port = Number(process.env.PORT ?? 3000);
  createApp().listen(port, () => console.log(`To-do list on http://localhost:${port}`));
}
