import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Itodo } from '../../models/todos';
import { TodoService } from '../../services/todo.service';
import { SnackBarService } from '../../services/snackbar.service';

@Component({
  selector: 'app-todo-form',
  templateUrl: './todo-form.component.html',
  styleUrls: ['./todo-form.component.scss']
})
export class TodoFormComponent implements OnInit {
  isInEditMode: boolean = false;
  @ViewChild('todoForm') todoForm !: NgForm
  editTodoObj !: Itodo

  constructor(
    private _todoService: TodoService,
    private _snackBar: SnackBarService
  ) { }

  ngOnInit(): void {
    this.patchEditTodo()
  }

  patchEditTodo() {
    this._todoService.editTodoSub$.subscribe({
      next: resp => {
        this.todoForm.form.patchValue(resp);
        this.isInEditMode = true
        this.editTodoObj = resp;
      },
      error: err => {
        console.log(err.msg);
      }
    })
  }

  onSubmit() {
    if (this.todoForm.valid) {
      let newTodo: Itodo = { ...this.todoForm.value, todoID: Date.now().toString() }
      this._todoService.addTodo(newTodo)
        .subscribe({
          next: resp => {
            this._snackBar.openSnackBar(resp.msg);
            this.todoForm.resetForm();
          },
          error: err => {
            this._snackBar.openSnackBar(err.msg);
          }
        })
    }
  }

  onUpdate() {
    if(this.todoForm.valid){
      let updatedTodo : Itodo = {
        ...this.todoForm.form.value,
        todoID : this.editTodoObj.todoID
      }
      this._todoService.updateTodo(updatedTodo)
      .subscribe({
        next: resp =>{
          this._snackBar.openSnackBar(resp.msg);
          this.isInEditMode = false;
          this.todoForm.resetForm();
        }
      })
    }
  }

}
