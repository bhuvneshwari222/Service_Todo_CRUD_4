import { Component, OnInit } from '@angular/core';
import { Itodo } from '../../models/todos';
import { TodoService } from '../../services/todo.service';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { GetConfirmComponent } from '../get-confirm/get-confirm.component';
import { SnackBarService } from '../../services/snackbar.service';

@Component({
  selector: 'app-todo-list',
  templateUrl: './todo-list.component.html',
  styleUrls: ['./todo-list.component.scss']
})
export class TodoListComponent implements OnInit {
  todosArr: Itodo[] = []

  constructor(
    private _todoService: TodoService,
    private _matDialog: MatDialog,
    private _snackBar: SnackBarService
  ) { }

  ngOnInit(): void {
    this._todoService.fetchTodosArr()
      .subscribe({
        next: resp => {
          this.todosArr = resp;
        },
        error: err => {
          console.log(err);
        }
      })
  }

  trackByTodoID(index: number, todo: Itodo) {
    return todo.todoID;
  }

  onRemove(removeId: string) {
    let config = new MatDialogConfig();
    config.data = `Are you sure to remove this todoITem`;
    config.width = '400px';
    config.disableClose = true;
    let dialogRef = this._matDialog.open(GetConfirmComponent, config);
    dialogRef.afterClosed()
      .subscribe({
        next: resp => {
          if (resp) {
            this._todoService.removeTodo(removeId)
              .subscribe({
                next: resp => {
                  this._snackBar.openSnackBar(resp.msg);
                }
              })
          }
        }
      })
  }

  onEdit(editTodo: Itodo){
    this._todoService.editTodoSub$.next(editTodo);
  }
}
