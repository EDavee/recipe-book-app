import { inject, Injectable, signal } from '@angular/core';
import { Recipe } from './recipe.model';
import { Ingredient } from '../shared/ingredient-model';
import { ShoppingListService } from '../shopping-list/shopping-list.service';

/**
 * @description
 * Service responsible for managing the state of all recipes in the application using Angular Signals.
 * It provides methods for retrieving, adding, updating, and deleting recipes.
 * It also handles adding recipe ingredients to the Shopping List via the ShoppingListService.
 *
 * @throws {ShoppingListService} shoppingListService for managing the shopping list.
 */

@Injectable({ providedIn: 'root' })
export class RecipeService {
  public shoppingListService = inject(ShoppingListService);

  /**
   * @description
   * A Signal holding the currently selected recipe. Used for recipe detail view.
   * Initializes as `undefined`.
   */
  public recipeSelected = signal<Recipe | undefined>(undefined);

  /**
   * @description
   * A Signal holding the array of all recipes. This is the source of truth for all recipe data.
   * Initializes as an empty array.
   */

  public recipes = signal<Recipe[]>([]);

  /**
   * @description
   * Overwrites the current array of recipes with a new array.
   * @param {Recipe[]} recipes The new array of recipes to set.
   */
  public setRecipes(recipes: Recipe[]): void {
    this.recipes.set(recipes);
  }

  /**
   * @description
   * Returns a copy of the current array of recipes.
   * @returns {Recipe[]} A shallow copy of the recipes array.
   */
  public getRecipes(): Recipe[] {
    return this.recipes().slice();
  }

  /**
   * @description
   * Retrieves a single recipe based on its index (ID).
   * Note: This method accesses recipes by array index, which might change.
   * @param {number} id The index (ID) of the recipe to retrieve.
   * @returns {Recipe} The recipe object at the given index.
   */
  public getRecipe(id: number): Recipe {
    return this.recipes()[id];
  }

  /**
   * @description
   * Sets the specified recipe as the currently selected recipe in the recipeSelected Signal.
   * @param {Recipe} recipe The recipe to select.
   */

  public selectRecipe(recipe: Recipe): void {
    this.recipeSelected.set(recipe);
  }

  /**
   * @description
   * Adds the list of ingredients from a recipe to the global Shopping List.
   * @param {Ingredient[]} ingredients The array of ingredients to add.
   */
  public addIngredientsToShoppingList(ingredients: Ingredient[]): void {
    this.shoppingListService.addIngredients(ingredients);
  }

  /**
   * @description
   * Adds a new recipe to the end of the recipes array using the update method on the Signal.
   * @param {Recipe} recipe The new recipe to add.
   */
  public addRecipe(recipe: Recipe): void {
    this.recipes.update((currentItems) => [...currentItems, recipe]);
  }

  /**
   * @description
   * Updates an existing recipe at a specific index with a new recipe object.
   * @param {number} index The index (ID) of the recipe to update.
   * @param {Recipe} newRecipe The new recipe data.
   */

  public updateRecipe(index: number, newRecipe: Recipe): void {
    this.recipes.update((currentRecipes) => {
      const updatedRecipes = [...currentRecipes];
      updatedRecipes[index] = newRecipe;

      return updatedRecipes;
    });
  }

  /**
   * @description
   * Deletes a recipe from the array based on its index (ID).
   * @param {number} id The index (ID) of the recipe to delete.
   */
  public deleteRecipe(id: number): void {
    this.recipes.update((currentRecipe) => {
      return currentRecipe.filter((_, index) => index !== id);
    });
  }
}
