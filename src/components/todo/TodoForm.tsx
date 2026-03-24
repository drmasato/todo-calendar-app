import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { format } from 'date-fns';
import { Plus } from 'lucide-react';
import { type TodoInput } from '@/types';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

const todoSchema = z.object({
    title: z.string().min(1, 'タイトルは必須です'),
    description: z.string().optional(),
    date: z.string().min(1, '日付は必須です'),
});

type TodoFormValues = z.infer<typeof todoSchema>;

interface TodoFormProps {
    selectedDate: Date;
    onSubmit: (data: TodoInput) => void;
}

export function TodoForm({ selectedDate, onSubmit }: TodoFormProps) {
    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm<TodoFormValues>({
        resolver: zodResolver(todoSchema),
        defaultValues: {
            title: '',
            description: '',
            date: format(selectedDate, 'yyyy-MM-dd'),
        },
    });

    // Update form date when selectedDate changes
    // useEffect(() => {
    //   reset({ date: format(selectedDate, 'yyyy-MM-dd') }, { keepValues: true });
    // }, [selectedDate, reset]);

    const onValidSubmit = (data: TodoFormValues) => {
        onSubmit(data);
        reset({ ...data, title: '', description: '' }); // Keep the selected date
    };

    return (
        <form onSubmit={handleSubmit(onValidSubmit)} className="space-y-4 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
            <h3 className="text-lg font-medium text-slate-900 flex items-center gap-2">
                <Plus className="h-5 w-5 text-blue-500" />
                新しいタスク
            </h3>
            <div>
                <Input
                    placeholder="タスクを入力..."
                    {...register('title')}
                    className={errors.title ? 'border-red-500 focus-visible:ring-red-500' : ''}
                />
                {errors.title && <p className="mt-1 text-xs text-red-500">{errors.title.message}</p>}
            </div>
            <div>
                <Input
                    placeholder="詳細 (任意)"
                    {...register('description')}
                />
            </div>
            <div className="flex items-center gap-3">
                <Input
                    type="date"
                    {...register('date')}
                    className="flex-1"
                />
                <Button type="submit" variant="default" className="w-24">
                    追加
                </Button>
            </div>
        </form>
    );
}
