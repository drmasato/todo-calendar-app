import { useState } from 'react';
import { CalendarView } from '@/components/calendar/CalendarView';
import { TodoForm } from '@/components/todo/TodoForm';
import { TodoList } from '@/components/todo/TodoList';
import { useTodos } from '@/hooks/useTodos';
import { CheckSquare } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

function LoginScreen({ onLogin }: { onLogin: (password: string) => void }) {
  const [password, setPassword] = useState('');
  const [error, setError] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === import.meta.env.VITE_APP_PASSWORD?.trim()) {
      onLogin(password);
    } else {
      setError(true);
      setPassword('');
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
      <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-200 max-w-md w-full">
        <h1 className="text-2xl font-bold text-slate-800 text-center mb-6">🔑 Todo Calendar</h1>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">パスワードを入力してください</label>
            <Input 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={error ? 'border-red-500' : ''}
              autoFocus
            />
            {error && <p className="text-red-500 text-sm mt-1">パスワードが間違っています</p>}
          </div>
          <Button type="submit" className="w-full">ログイン</Button>
        </form>
      </div>
    </div>
  );
}

function App() {
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const { todos, addTodo, toggleTodo, deleteTodo, isLoaded } = useTodos();
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    // If no password is set in env, bypass auth
    if (!import.meta.env.VITE_APP_PASSWORD?.trim()) return true;
    return localStorage.getItem('app_auth') === import.meta.env.VITE_APP_PASSWORD?.trim();
  });

  const handleLogin = (password: string) => {
    localStorage.setItem('app_auth', password);
    setIsAuthenticated(true);
  };

  if (!isAuthenticated) {
    return <LoginScreen onLogin={handleLogin} />;
  }

  if (!isLoaded) {
    return <div className="flex h-screen items-center justify-center bg-slate-50">Loading...</div>;
  }


  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-blue-200">
      {/* Header */}
      <header className="sticky top-0 z-10 border-b border-slate-200 bg-white/80 backdrop-blur-md px-6 py-4 shadow-sm">
        <div className="mx-auto flex max-w-6xl items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white shadow-sm shadow-blue-200">
            <CheckSquare className="h-6 w-6" />
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-800">
            Todo <span className="text-slate-400 font-normal">Calendar</span>
          </h1>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-6xl p-6">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">

          {/* Left Column: Calendar & Add Form */}
          <div className="lg:col-span-5 xl:col-span-4 flex flex-col gap-6">
            <div className="sticky top-[88px]">
              <CalendarView
                selectedDate={selectedDate}
                onSelectDate={setSelectedDate}
                todos={todos}
              />
              <div className="mt-6">
                <TodoForm
                  selectedDate={selectedDate}
                  onSubmit={addTodo}
                />
              </div>
            </div>
          </div>

          {/* Right Column: Todo List */}
          <div className="lg:col-span-7 xl:col-span-8 h-[calc(100vh-140px)]">
            <TodoList
              todos={todos}
              selectedDate={selectedDate}
              onToggle={toggleTodo}
              onDelete={deleteTodo}
            />
          </div>

        </div>
      </main>
    </div>
  );
}

export default App;
