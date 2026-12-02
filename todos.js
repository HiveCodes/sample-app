// The to-do list, kept in memory. Each item is { id, title, done }.
export class TodoList {
  #items = [];
  #nextId = 1;

  all() {
    return this.#items.map(item => ({ ...item }));
  }

  add(title) {
    const item = { id: this.#nextId++, title: String(title ?? '').trim(), done: false };
    this.#items.push(item);
    return { ...item };
  }

  toggle(id) {
    const item = this.#items.find(item => item.id === id);
    if (!item) return null;
    item.done = !item.done;
    return { ...item };
  }

  remove(id) {
    const before = this.#items.length;
    this.#items = this.#items.filter(item => item.id !== id);
    return this.#items.length < before;
  }
}
