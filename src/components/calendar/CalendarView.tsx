import { DayPicker } from 'react-day-picker';
import 'react-day-picker/dist/style.css';
import { format } from 'date-fns';
import { ja } from 'date-fns/locale';
import { type Todo } from '@/types';
import { cn } from '@/lib/utils';

interface CalendarViewProps {
    selectedDate: Date;
    onSelectDate: (date: Date) => void;
    todos: Todo[];
}

export function CalendarView({ selectedDate, onSelectDate, todos }: CalendarViewProps) {
    // Create a map of dates with todos
    const todosByDate = todos.reduce((acc, todo) => {
        if (!acc[todo.date]) {
            acc[todo.date] = [];
        }
        acc[todo.date].push(todo);
        return acc;
    }, {} as Record<string, Todo[]>);

    // Function to render custom day cells with todo indicators
    const renderDay = (day: Date) => {
        const dateStr = format(day, 'yyyy-MM-dd');
        const dayTodos = todosByDate[dateStr] || [];
        const hasIncomplete = dayTodos.some(t => !t.completed);

        return (
            <>
                {dayTodos.length > 0 && (
                    <div className="flex gap-1 mt-0.5">
                        <div
                            className={cn(
                                "h-1.5 w-1.5 rounded-full",
                                hasIncomplete ? "bg-red-500" : "bg-emerald-500"
                            )}
                        />
                    </div>
                )}
            </>
        );
    };

    return (
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm h-full flex flex-col items-center">
            <DayPicker
                mode="single"
                selected={selectedDate}
                onSelect={(date) => date && onSelectDate(date)}
                locale={ja}
                modifiers={{
                    hasTodos: (date) => !!todosByDate[format(date, 'yyyy-MM-dd')],
                }}
                modifiersClassNames={{
                    hasTodos: "font-semibold",
                    selected: "bg-blue-600 text-white hover:bg-blue-600 hover:text-white rounded-md",
                    today: "bg-slate-100 text-slate-900 rounded-md",
                }}
                components={{
                    DayButton: (props: any) => {
                        const { day, modifiers, className, ...buttonProps } = props;
                        return (
                            <button {...buttonProps} className={cn(className, "relative w-full h-full flex flex-col items-center justify-center")}>
                                {props.children}
                                <div className="absolute bottom-1 pointer-events-none flex items-center justify-center">
                                    {renderDay(day.date)}
                                </div>
                            </button>
                        );
                    }
                }}
                className="mx-auto w-full max-w-sm"
                classNames={{
                    months: "flex flex-col sm:flex-row space-y-4 sm:space-x-4 sm:space-y-0 w-full",
                    month: "space-y-4 w-full",
                    caption: "flex justify-between pt-1 relative items-center px-4",
                    caption_label: "text-sm font-medium mx-auto",
                    nav: "space-x-1 flex items-center",
                    nav_button: cn(
                        "h-7 w-7 bg-transparent p-0 opacity-50 hover:opacity-100 flex items-center justify-center rounded-md border border-slate-200 hover:bg-slate-100"
                    ),
                    nav_button_previous: "absolute left-2",
                    nav_button_next: "absolute right-2",
                    table: "w-full border-collapse space-y-1",
                    head_row: "flex w-full",
                    head_cell: "text-slate-500 rounded-md w-12 font-normal text-[0.8rem] text-center",
                    cell: "text-center p-0 relative focus-within:relative focus-within:z-20 h-10",
                    day_button: cn(
                        "h-full w-full p-0 font-normal hover:bg-slate-100 rounded-md cursor-pointer transition-colors mx-auto flex flex-col items-center justify-center",
                    ),
                    day_selected:
                        "bg-blue-600 text-white hover:bg-blue-600 hover:text-white focus:bg-blue-600 focus:text-white",
                    day_today: "bg-slate-100 text-slate-900",
                    day_outside: "text-slate-400 opacity-50",
                    day_disabled: "text-slate-400 opacity-50",
                    day_hidden: "invisible",
                }}
            />
            <div className="mt-6 flex justify-center gap-4 text-xs text-slate-500 w-full px-4">
                <div className="flex items-center gap-1.5">
                    <div className="h-2 w-2 rounded-full bg-red-500" />
                    <span>未完了</span>
                </div>
                <div className="flex items-center gap-1.5">
                    <div className="h-2 w-2 rounded-full bg-emerald-500" />
                    <span>完了</span>
                </div>
            </div>
        </div>
    );
}
