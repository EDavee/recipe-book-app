import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { RecipeService } from '../recipes/recipe.service';
import { Recipe } from '../recipes/recipe.model';
import { map, Observable, tap } from 'rxjs';

/**
 * @description
 * Service responsible for storing and fetching the recipe data to/from the backend (Firebase Realtime Database).
 * It uses the RecipeService as the local data source and sink.
 */

@Injectable({ providedIn: 'root' })
export class DataStorageService {
  public http = inject(HttpClient);
  public recipeService = inject(RecipeService);

  /**
   * @description
   * Stores the current array of recipes from the RecipeServic` to the Firebase backend.
   * This operation overwrites all existing recipes in the database using an HTTP PUT request.
   *
   * The Observable is subscribed to internally to initiate the request.
   */

  storeRecipes(): void {
    const recipes = this.recipeService.getRecipes();
    this.http
      .put(
        'https://ng-recipe-book-7fcca-default-rtdb.europe-west1.firebasedatabase.app/recipes.json',
        recipes
      )
      .subscribe((response) => {
        // console.log(response);
      });
  }

  /**
   * @description
   * Fetches the array of recipes from the Firebase backend.
   *
   * It includes logic to ensure that every fetched recipe object has an `ingredients` array,
   * even if the database response omits it for empty arrays (a common Firebase issue).
   *
   * The retrieved recipes are stored locally in the `RecipeService` using the `tap` operator
   * before the Observable is returned.
   *
   * @returns {Observable<Recipe[]>} An Observable that emits the array of fetched recipes.
   */

  public fetchRecipes(): Observable<Recipe[]> {
    return this.http
      .get<Recipe[]>(
        'https://ng-recipe-book-7fcca-default-rtdb.europe-west1.firebasedatabase.app/recipes.json'
      )
      .pipe(
        map((response) => {
          return response.map((recipe) => {
            return {
              ...recipe,
              ingredients: recipe.ingredients ? recipe.ingredients : [],
            };
          });
        }),
        tap((recipes) => {
          this.recipeService.setRecipes(recipes);
        })
      );
  }
}
