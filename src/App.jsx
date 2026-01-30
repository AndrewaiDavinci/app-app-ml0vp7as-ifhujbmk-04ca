import { useState, useCallback, useEffect } from 'react';
import { Plus, Check, Trash2, Circle, CheckCircle2 } from 'lucide-react';
import { cn } from './lib/utils';

const FILTERS = {
  ALL: 'all',
  ACTIVE: 'active',
  COMPLETED: 'completed'
};

function App() {
  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem('todos');
    return saved ? JSON.parse(saved) : [];
  });
  const [input, setInput] = useState('');
  const [filter, setFilter] = useState(FILTERS.ALL);

  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  const addTodo = useCallback((e) => {
    e.preventDefault();
    if (!input.trim()) return;
    
    setTodos(prev => [...prev, {
      id: Date.now(),
      text: input.trim(),
      completed: false,
      createdAt: new Date().toISOString()
    }]);
    setInput('');
  }, [input]);

  const toggleTodo = useCallback((id) => {
    setTodos(prev => prev.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  }, []);

  const deleteTodo = useCallback((id) => {
    setTodos(prev => prev.filter(todo => todo.id !== id));
  }, []);

  const filteredTodos = todos.filter(todo => {
    if (filter === FILTERS.ACTIVE) return !todo.completed;
    if (filter === FILTERS.COMPLETED) return todo.completed;
    return true;
  });

  const stats = {
    total: todos.length,
    active: todos.filter(t => !t.completed).length,
    completed: todos.filter(t => t.completed).length
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50">
      <div className="container mx-auto px-4 py-8 max-w-2xl">
        {/* Header */}
        <div className="text-center mb-8 animate-in fade-in slide-in-from-top duration-700">
          <h1 className="text-5xl font-bold bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent mb-2">
            할 일 관리
          </h1>
          <p className="text-gray-600">오늘 할 일을 계획하고 완료하세요</p>
        </div>

        {/* Add Todo Form */}
        <form 
          onSubmit={addTodo}
          className="mb-6 animate-in fade-in slide-in-from-top duration-700 delay-150"
        >
          <div className="flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="새로운 할 일을 입력하세요..."
              className="flex-1 px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-indigo-500 focus:outline-none transition-colors bg-white/80 backdrop-blur-sm"
            />
            <button
              type="submit"
              className="px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg hover:from-indigo-700 hover:to-purple-700 transition-all hover:scale-105 active:scale-95 shadow-lg hover:shadow-xl flex items-center gap-2 font-medium"
            >
              <Plus className="w-5 h-5" />
              추가
            </button>
          </div>
        </form>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-3 mb-6 animate-in fade-in slide-in-from-top duration-700 delay-300">
          <div className="bg-white/80 backdrop-blur-sm rounded-lg p-4 text-center shadow-sm">
            <div className="text-2xl font-bold text-indigo-600">{stats.total}</div>
            <div className="text-sm text-gray-600">전체</div>
          </div>
          <div className="bg-white/80 backdrop-blur-sm rounded-lg p-4 text-center shadow-sm">
            <div className="text-2xl font-bold text-purple-600">{stats.active}</div>
            <div className="text-sm text-gray-600">진행중</div>
          </div>
          <div className="bg-white/80 backdrop-blur-sm rounded-lg p-4 text-center shadow-sm">
            <div className="text-2xl font-bold text-pink-600">{stats.completed}</div>
            <div className="text-sm text-gray-600">완료</div>
          </div>
        </div>

        {/* Filter Buttons */}
        <div className="flex gap-2 mb-6 animate-in fade-in slide-in-from-top duration-700 delay-500">
          {Object.entries(FILTERS).map(([key, value]) => (
            <button
              key={value}
              onClick={() => setFilter(value)}
              className={cn(
                "flex-1 px-4 py-2 rounded-lg font-medium transition-all",
                filter === value
                  ? "bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg"
                  : "bg-white/80 backdrop-blur-sm text-gray-700 hover:bg-white hover:shadow-md"
              )}
            >
              {value === FILTERS.ALL && '전체'}
              {value === FILTERS.ACTIVE && '진행중'}
              {value === FILTERS.COMPLETED && '완료'}
            </button>
          ))}
        </div>

        {/* Todo List */}
        <div className="space-y-2">
          {filteredTodos.length === 0 ? (
            <div className="text-center py-16 animate-in fade-in duration-500">
              <div className="text-gray-400 mb-2">
                <Circle className="w-16 h-16 mx-auto opacity-30" />
              </div>
              <p className="text-gray-500">
                {filter === FILTERS.ACTIVE && '진행중인 할 일이 없습니다'}
                {filter === FILTERS.COMPLETED && '완료된 할 일이 없습니다'}
                {filter === FILTERS.ALL && '할 일을 추가해보세요!'}
              </p>
            </div>
          ) : (
            filteredTodos.map((todo, index) => (
              <div
                key={todo.id}
                className="group bg-white/80 backdrop-blur-sm rounded-lg p-4 shadow-sm hover:shadow-md transition-all animate-in fade-in slide-in-from-left duration-300"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => toggleTodo(todo.id)}
                    className={cn(
                      "flex-shrink-0 w-6 h-6 rounded-full border-2 transition-all hover:scale-110 active:scale-95",
                      todo.completed
                        ? "bg-gradient-to-r from-indigo-600 to-purple-600 border-indigo-600"
                        : "border-gray-300 hover:border-indigo-400"
                    )}
                  >
                    {todo.completed && <Check className="w-full h-full text-white p-0.5" />}
                  </button>
                  
                  <span
                    className={cn(
                      "flex-1 transition-all",
                      todo.completed
                        ? "line-through text-gray-400"
                        : "text-gray-800"
                    )}
                  >
                    {todo.text}
                  </span>
                  
                  <button
                    onClick={() => deleteTodo(todo.id)}
                    className="flex-shrink-0 p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all opacity-0 group-hover:opacity-100 hover:scale-110 active:scale-95"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {todos.length > 0 && (
          <div className="mt-8 text-center text-sm text-gray-500 animate-in fade-in duration-700 delay-700">
            <p>총 {stats.total}개의 할 일 중 {stats.completed}개 완료</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;