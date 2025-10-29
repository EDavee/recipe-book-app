import { inject, Injectable } from '@angular/core';
import { Resolve } from '@angular/router';
import { Recipe } from './recipe.model';
import { DataStorageService } from '../shared/data-storage.service';
import { RecipeService } from './recipe.service';
import { Observable } from 'rxjs';

/**
 * @description
 * Angular Resolver Service responsible for ensuring that the recipe data is available
 * before a route is fully activated (e.g., the Recipe List page).
 *
 * It checks if recipes have already been loaded into the RecipeService.
 * If the recipe list is empty, it fetches the recipes from the backend via the
 * `DataStorageService`. Otherwise, it returns the currently loaded recipes.
 *
 * This prevents the Recipe List page from loading with a blank list.
 */

@Injectable({ providedIn: 'root' })
export class RecipesResolverService implements Resolve<Recipe[]> {
  public dataStorageService = inject(DataStorageService);
  public recipeService = inject(RecipeService);

  public resolve(): Recipe[] | Observable<Recipe[]> {
    const recipes = this.recipeService.getRecipes();

    if (recipes.length === 0) {
      return this.dataStorageService.fetchRecipes();
    } else {
      return recipes;
    }
  }
}
