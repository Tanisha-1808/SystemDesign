
package com.example.todo.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.todo.TodoService.TodoService;
import com.example.todo.dto.TodoRequest;
import com.example.todo.model.TodoModel;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/todos")
public class TodoController {

    private final TodoService todoService;

    // Constructor
    public TodoController(TodoService todoService) {
        this.todoService = todoService;
    }

    // POST API - Add Todo
    @PostMapping("/posttodo")
    public ResponseEntity<TodoModel> postTodo(
            @Valid @RequestBody TodoRequest request) {

        TodoModel todo = todoService.postTodo(request);

        return ResponseEntity.status(HttpStatus.CREATED).body(todo);
    }

    // GET API - Get All Todos
    @GetMapping("/getalltodo")
    public ResponseEntity<List<TodoModel>> getAllTodos() {

        return ResponseEntity.ok(todoService.getAllTodo());
    }

    // GET API - Get Todo By ID
    @GetMapping("/gettodo/{id}")
    public ResponseEntity<TodoModel> getTodoById(@PathVariable Long id) {

        return ResponseEntity.ok(todoService.getTodoById(id));
    }

    // PUT API - Update Todo
    @PutMapping("/updatetodo/{id}")
    public ResponseEntity<TodoModel> updateTodo(
            @PathVariable Long id,
            @Valid @RequestBody TodoRequest request) {

        TodoModel updatedTodo = todoService.updateTodo(id, request);

        return ResponseEntity.ok(updatedTodo);
    }

    // DELETE API - Delete Todo
    @DeleteMapping("/deletetodo/{id}")
    public ResponseEntity<Void> deleteTodo(@PathVariable Long id) {

        todoService.deleteTodo(id);

        return ResponseEntity.noContent().build();
    }
}
