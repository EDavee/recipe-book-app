import { Component, inject } from '@angular/core';
import { RecipeItemComponent } from './recipe-item/recipe-item.component';
import { RecipeService } from '../../recipe.service';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-recipe-list',
  imports: [RecipeItemComponent],
  templateUrl: './recipe-list.component.html',
  styleUrl: './recipe-list.component.css',
})
export class RecipeListComponent {
  public router = inject(Router);
  public route = inject(ActivatedRoute);
  public recipeService = inject(RecipeService);
  public recipes = this.recipeService.recipes;

  public onCreateNewRecipe(): void {
    this.router.navigate(['new'], { relativeTo: this.route });
  }
}
