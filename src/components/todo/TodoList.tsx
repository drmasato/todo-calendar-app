import { CheckCircle2, Circle, Trash2, CalendarDays } from 'lucide-react';
import { format } from 'date-fns';
import { ja } from 'date-fns/locale';
import { type Todo } from '@/types';
import { Button } from '@/components/ui/button';

interface TodoListProps {
    todos: Todo[];
    selectedDate: Date;
    onToggle: (id: string) => void;
    onDelete: (id: string) => void;
}

export function TodoList({ todos, selectedDate, onToggle, onDelete }: TodoListProps) {
    const selectedDateStr = format(selectedDate, 'yyyy-MM-dd');
    const filteredTodos = todos.filter(t => t.date === selectedDateStr);

    const incompleteTodos = filteredTodos.filter(t => !t.completed).sort((a, b) => b.createdAt - a.createdAt);
    const completedTodos = filteredTodos.filter(t => t.completed).sort((a, b) => b.createdAt - a.createdAt);

    const displayTodos = [...incompleteTodos, ...completedTodos];

    return (
        <div className="rounded-xl border border-slate-200 bg-white shadow-sm flex flex-col h-full">
            <div className="flex items-center gap-3 border-b border-slate-100 p-4 bg-slate-50 rounded-t-xl">
                <CalendarDays className="h-6 w-6 text-slate-500" />
                <h2 className="text-xl font-semibold text-slate-800">
                    {format(selectedDate, 'yyyy年M月d日 (E)', { locale: ja })}
                </h2>
                <div className="ml-auto rounded-full bg-white px-3 py-1 text-sm font-medium text-slate-600 shadow-sm border border-slate-200">
                    全 {filteredTodos.length} 件 / ミッション {incompleteTodos.length} 件
                </div>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-3">
                {displayTodos.length === 0 ? (
                    <div className="flex h-40 flex-col items-center justify-center text-slate-400">
                        <p className="text-sm">予定はありません</p>
                        <p className="text-xs mt-1">新しいタスクを追加してください</p>
                    </div>
                ) : (
                    displayTodos.map((todo) => (
                        <div
                            key={todo.id}
                            className={`group flex items-start justify-between gap-4 rounded-lg border p-4 transition-all hover:shadow-md ${todo.completed
                                ? 'border-slate-100 bg-slate-50 opacity-75'
                                : 'border-slate-200 bg-white'
                                }`}
                        >
                            <div className="flex items-start gap-4 flex-1">
                                <button
                                    onClick={() => onToggle(todo.id)}
                                    className="mt-0.5 flex-shrink-0 text-slate-400 hover:text-emerald-500 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 rounded-full"
                                    aria-label={todo.completed ? '未完了にする' : '完了にする'}
                                >
                                    {todo.completed ? (
                                        <CheckCircle2 className="h-6 w-6 text-emerald-500" />
                                    ) : (
                                        <Circle className="h-6 w-6" />
                                    )}
                                </button>
                                <div className="space-y-1 w-full">
                                    <h4
                                        className={`font-medium transition-all ${todo.completed
                                            ? 'text-slate-500 line-through'
                                            : 'text-slate-900'
                                            }`}
                                    >
                                        {todo.title}
                                    </h4>
                                    {todo.description && (
                                        <p className={`text-sm ${todo.completed ? 'text-slate-400' : 'text-slate-600'}`}>
                                            {todo.description}
                                        </p>
                                    )}
                                    {todo.date !== selectedDateStr && (
                                        <p className="text-xs text-blue-500 font-medium">
                                            予定日: {todo.date}
                                        </p>
                                    )}
                                </div>
                            </div>
                            <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => onDelete(todo.id)}
                                className="opacity-0 group-hover:opacity-100 transition-opacity text-slate-400 hover:text-red-500 flex-shrink-0"
                                aria-label="削除"
                            >
                                <Trash2 className="h-5 w-5" />
                            </Button>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}
