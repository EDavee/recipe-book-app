import { Component, input } from '@angular/core';
import { Recipe } from '../../../recipe.model';
import { RouterLink } from '@angular/router';
import { WordLimitPipe } from '../../../../shared/word-limit.pipe';

@Component({
  selector: 'app-recipe-item',
  imports: [RouterLink, WordLimitPipe],
  templateUrl: './recipe-item.component.html',
  styleUrl: './recipe-item.component.css',
})
export class RecipeItemComponent {
  public recipe = input.required<Recipe>();
  public index = input<number>();
}
