import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';
import { Ingredient } from '../shared/ingredient-model';
/**
 * @description
 * Service responsible for managing the state of the shopping list.
 * It provides methods to retrieve, add, update, and delete ingredients.
 * It uses RxJS Subjects to notify subscribing components about changes to the ingredient list
 * and when an ingredient starts being edited.
 */

@Injectable({ providedIn: 'root' })
export class ShoppingListService {
  /**
   * @description
   * Subject that emits the updated array of ingredients whenever the shopping list changes.
   * Components subscribe to this to keep their displayed list synchronized.
   */

  public ingredientsChanged = new Subject<Ingredient[]>();

  /**
   * @description
   * Subject that emits the index of the ingredient that is currently being edited.
   * Used by the form component to populate the input fields.
   */
  public startedEditing = new Subject<number>();

  private ingredients: Ingredient[] = [];

  /**
   * @description
   * Returns a copy of the current list of ingredients.
   * @returns {Ingredient[]} A shallow copy of the ingredients array.
   */
  public getIngredients(): Ingredient[] {
    return this.ingredients.slice();
  }

  /**
   * @description
   * Retrieves a single ingredient by its index in the list.
   * @param {number} index The index of the ingredient to retrieve.
   * @returns {Ingredient} The ingredient object.
   */

  public getIngredient(index: number): Ingredient {
    return this.ingredients[index];
  }

  /**
   * @description
   * Adds a single ingredient to the shopping list and notifies subscribers.
   * @param {Ingredient} ingredient The ingredient object to add.
   */

  public addIngredient(ingredient: Ingredient): void {
    this.ingredients.push(ingredient);
    this.ingredientsChanged.next(this.ingredients.slice());
  }

  /**
   * @description
   * Adds an array of ingredients to the shopping list and notifies subscribers.
   * Used typically when adding ingredients from a recipe.
   * @param {Ingredient[]} ingredients The array of ingredients to add.
   */

  public addIngredients(ingredients: Ingredient[]): void {
    this.ingredients.push(...ingredients);
    this.ingredientsChanged.next(this.ingredients.slice());
  }

  /**
   * @description
   * Updates an existing ingredient at the specified index and notifies subscribers.
   * @param {number} index The index of the ingredient to update.
   * @param {Ingredient} newIngredient The new ingredient object to replace the old one.
   */

  public updateIngredient(index: number, newIngredient: Ingredient): void {
    this.ingredients[index] = newIngredient;
    this.ingredientsChanged.next(this.ingredients.slice());
  }

  /**
   * @description
   * Deletes an ingredient from the list at the specified index and notifies subscribers.
   * @param {number} index The index of the ingredient to delete.
   */
  public deleteItem(index: number): void {
    this.ingredients.splice(index, 1);
    this.ingredientsChanged.next(this.ingredients.slice());
  }
}
