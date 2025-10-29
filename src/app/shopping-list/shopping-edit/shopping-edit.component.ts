import {
  Component,
  DestroyRef,
  inject,
  OnInit,
  ViewChild,
} from '@angular/core';
import { Ingredient } from '../../shared/ingredient-model';
import { ShoppingListService } from '../shopping-list.service';
import { FormsModule, NgForm } from '@angular/forms';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-shopping-edit',
  imports: [FormsModule],
  templateUrl: './shopping-edit.component.html',
  styleUrl: './shopping-edit.component.css',
})
export class ShoppingEditComponent implements OnInit {
  @ViewChild('shoppingListForm', { static: false }) shoppingListForm!: NgForm;
  public shoppingListService = inject(ShoppingListService);
  public onDestroy = inject(DestroyRef);
  public editMode = false;
  public editedItemIndex!: number;
  public editedItem!: Ingredient;

  ngOnInit(): void {
    this.shoppingListService.startedEditing
      .pipe(takeUntilDestroyed(this.onDestroy))
      .subscribe((index: number) => {
        this.editedItemIndex = index;
        this.editMode = true;
        this.editedItem = this.shoppingListService.getIngredient(index);
        this.shoppingListForm.setValue({
          name: this.editedItem.name,
          amount: this.editedItem.amount,
        });
      });
  }

  public onAddItem(form: NgForm): void {
    const value = form.value;
    const newIngredient = new Ingredient(value.name, value.amount);
    if (this.editMode) {
      this.shoppingListService.updateIngredient(
        this.editedItemIndex,
        newIngredient
      );
    } else {
      this.shoppingListService.addIngredient(newIngredient);
    }
    this.editMode = false;
    this.shoppingListForm.reset();
  }

  public onClearItem(): void {
    this.shoppingListForm.reset();
    this.editMode = false;
  }

  public onDeleteItem(): void {
    this.shoppingListService.deleteItem(this.editedItemIndex);
    this.onClearItem();
  }
}
