import { Injectable } from "@angular/core";
import { Itodo, ItodoResp } from "../models/todos";
import { Observable, of, Subject } from "rxjs";


@Injectable({
    providedIn: 'root'
})
export class TodoService {
    todosArr4 : Itodo[] = [
        {
            todoItem: "Water the plants",
            todoID: "TD501"
        },
        {
            todoItem: "Organize documents",
            todoID: "TD502"
        },
        {
            todoItem: "Learn Angular services",
            todoID: "TD503"
        },
        {
            todoItem: "Fix form validation",
            todoID: "TD504"
        },
        {
            todoItem: "Plan weekly schedule",
            todoID: "TD505"
        }
    ];
    editTodoSub$ : Subject<Itodo> = new Subject<Itodo>();

    fetchTodosArr():Observable<Itodo[]>{
        return of(this.todosArr4)
    }

    addTodo(newTodo: Itodo): Observable<ItodoResp<Itodo>>{
        this.todosArr4.push(newTodo);
        return of({
            msg: `The todoItem ${newTodo.todoItem} is added successfully!!!`,
            data: newTodo
        })
    }

    removeTodo(removeID: string):Observable<ItodoResp<string>>{
        let getIndex = this.todosArr4.findIndex(t => t.todoID === removeID);
        let removedTodo = this.todosArr4.splice(getIndex,1);
        return of({
            msg: `The todoItem ${removedTodo[0].todoItem} is removed!!!`,
            data: removeID
        })
    }

    updateTodo(updatedTodo: Itodo):Observable<ItodoResp<Itodo>>{
        let getIndex = this.todosArr4.findIndex(t => t.todoID === updatedTodo.todoID);
        this.todosArr4[getIndex] = updatedTodo;
        return of({
            msg: `The todoItem ${updatedTodo.todoItem} is updated!!!`,
            data: updatedTodo
        })
    }
}