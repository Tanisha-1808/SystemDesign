
package com.example.todo.TodoService;

import java.util.List;

import org.springframework.stereotype.Service;

import com.example.todo.dto.TodoRequest;
import com.example.todo.model.TodoModel;
import com.example.todo.repository.TodoRepository;

@Service
public class TodoServiceImplementation implements TodoService {

    protected final TodoRepository todoRepository;

    public TodoServiceImplementation(TodoRepository todoRepository) {
        this.todoRepository = todoRepository;
    }

    // POST - Add Todo
    @Override
    public TodoModel postTodo(TodoRequest request) {

        TodoModel todoModel = new TodoModel();

        todoModel.setTitle(request.title());
        todoModel.setDescription(request.description());
        todoModel.setCompleted(request.completed());

        return todoRepository.save(todoModel);
    }

    // GET - Get All Todos
    @Override
    public List<TodoModel> getAllTodo() {

        return todoRepository.findAll();
    }

    // GET - Get Todo By ID
    @Override
    public TodoModel getTodoById(Long id) {

        return todoRepository.findById(id).orElse(null);
    }

    // PUT - Update Todo
    @Override
    public TodoModel updateTodo(Long id, TodoRequest request) {

        TodoModel todoModel = todoRepository.findById(id).orElse(null);

        if (todoModel != null) {

            todoModel.setTitle(request.title());
            todoModel.setDescription(request.description());

            if (request.completed() != null) {
                todoModel.setCompleted(request.completed());
            }

            return todoRepository.save(todoModel);
        }

        return null;
    }

    // DELETE - Delete Todo
    @Override
    public void deleteTodo(Long id) {

        todoRepository.deleteById(id);
    }
}
