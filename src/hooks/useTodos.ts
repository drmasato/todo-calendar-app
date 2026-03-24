import { useState, useEffect, useCallback } from 'react';
import { type Todo, type TodoInput } from '../types';
import { supabase } from '../lib/supabase';

export function useTodos() {
    const [todos, setTodos] = useState<Todo[]>([]);
    const [isLoaded, setIsLoaded] = useState(false);

    // Fetch from Supabase
    const fetchTodos = useCallback(async () => {
        try {
            const { data, error } = await supabase
                .from('todos')
                .select('*')
                .order('createdAt', { ascending: true });

            if (error) throw error;

            if (data) {
        // Normalize dates from DB to always use hyphens (in case ChatGPT sends slashes)
        const normalizedData = data.map((todo: Todo) => ({
          ...todo,
          date: todo.date.replace(/\//g, '-')
        }));
        setTodos(normalizedData);
      }
        } catch (e) {
            console.error('Failed to fetch todos from Supabase', e);
        } finally {
            setIsLoaded(true);
        }
    }, []);

    useEffect(() => {
        fetchTodos();

        // Set up realtime subscription
        const subscription = supabase
            .channel('todos_changes')
            .on('postgres_changes', { event: '*', schema: 'public', table: 'todos' }, _payload => {
                // Optimistic UI updates handle local changes faster, but we can refetch or update state here
                // For simplicity and to ensure cross-device sync, we refetch everything on change
                fetchTodos();
            })
            .subscribe();

        return () => {
            subscription.unsubscribe();
        };
    }, [fetchTodos]);

    const addTodo = useCallback(async (input: TodoInput) => {
        // Generate an ID and timestamp immediately for optimistic UI
        const tempId = crypto.randomUUID();
        const newTodo: Todo = {
            ...input,
            id: tempId,
            completed: false,
            createdAt: Date.now(),
        };

        // Optimistic update
        setTodos((prev) => [...prev, newTodo]);

        try {
            const { error } = await supabase.from('todos').insert([newTodo]);
            if (error) {
                // Revert on error
                setTodos((prev) => prev.filter(t => t.id !== tempId));
                console.error('Error adding todo:', error);
            }
        } catch (e) {
            setTodos((prev) => prev.filter(t => t.id !== tempId));
            console.error('Error adding todo:', e);
        }

        return tempId;
    }, []);

    const toggleTodo = useCallback(async (id: string) => {
        const todoToToggle = todos.find(t => t.id === id);
        if (!todoToToggle) return;

        const newCompletedState = !todoToToggle.completed;

        // Optimistic update
        setTodos((prev) =>
            prev.map((t) => (t.id === id ? { ...t, completed: newCompletedState } : t))
        );

        try {
            const { error } = await supabase
                .from('todos')
                .update({ completed: newCompletedState })
                .eq('id', id);

            if (error) {
                // Revert on error
                setTodos((prev) =>
                    prev.map((t) => (t.id === id ? { ...t, completed: !newCompletedState } : t))
                );
                console.error('Error toggling todo:', error);
            }
        } catch (e) {
            setTodos((prev) =>
                prev.map((t) => (t.id === id ? { ...t, completed: !newCompletedState } : t))
            );
            console.error('Error toggling todo:', e);
        }
    }, [todos]);

    const deleteTodo = useCallback(async (id: string) => {
        const todoToDelete = todos.find(t => t.id === id);
        if (!todoToDelete) return;

        // Optimistic update
        setTodos((prev) => prev.filter((t) => t.id !== id));

        try {
            const { error } = await supabase.from('todos').delete().eq('id', id);
            if (error) {
                // Revert on error
                setTodos((prev) => [...prev, todoToDelete]);
                console.error('Error deleting todo:', error);
            }
        } catch (e) {
            setTodos((prev) => [...prev, todoToDelete]);
            console.error('Error deleting todo:', e);
        }
    }, [todos]);

    const getTodosByDate = useCallback((dateStr: string) => {
        return todos.filter((t) => t.date === dateStr);
    }, [todos]);

    return {
        todos,
        isLoaded,
        addTodo,
        toggleTodo,
        deleteTodo,
        getTodosByDate,
    };
}
