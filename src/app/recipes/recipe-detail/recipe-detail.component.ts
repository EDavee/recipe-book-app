import { Component, inject, OnInit } from '@angular/core';
import { Recipe } from '../recipe.model';
import { RecipeService } from '../recipe.service';
import { ActivatedRoute, Params, Router } from '@angular/router';

@Component({
  selector: 'app-recipe-detail',
  imports: [],
  templateUrl: './recipe-detail.component.html',
  styleUrl: './recipe-detail.component.css',
  standalone: true,
})
export class RecipeDetailComponent implements OnInit {
  public router = inject(Router);
  public route = inject(ActivatedRoute);
  public recipeService = inject(RecipeService);

  public recipe: Recipe | undefined;
  public id!: number;

  ngOnInit(): void {
    const id = this.route.params.subscribe((params: Params) => {
      this.id = +params['id'];
      this.recipe = this.recipeService.getRecipe(this.id);
    });
  }

  public onAddToShoppingList(): void {
    const currentRecipe = this.recipe;
    if (currentRecipe) {
      this.recipeService.addIngredientsToShoppingList(
        currentRecipe.ingredients
      );
    }
  }

  public onEditRecipe(): void {
    this.router.navigate([`edit`], { relativeTo: this.route });
  }

  public onDeleteRecipe(): void {
    this.recipeService.deleteRecipe(this.id);
    this.router.navigate(['/recipes'], { relativeTo: this.route });
  }
}
