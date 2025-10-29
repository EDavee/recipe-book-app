import { Component, inject, OnInit } from '@angular/core';
import { RecipeListComponent } from './recipe-detail/recipe-list/recipe-list.component';
import { Recipe } from './recipe.model';
import { RecipeService } from './recipe.service';
import { RouterOutlet } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-recipes',
  imports: [RecipeListComponent, RouterOutlet],
  templateUrl: './recipes.component.html',
  styleUrl: './recipes.component.css',
})
export class RecipesComponent implements OnInit {
  public recipeService = inject(RecipeService);
  public selectedRecipe = this.recipeService.recipeSelected;

  ngOnInit(): void {}

  public onRecipeSelected(recipe: Recipe): void {
    this.recipeService.selectRecipe(recipe);
  }
}
