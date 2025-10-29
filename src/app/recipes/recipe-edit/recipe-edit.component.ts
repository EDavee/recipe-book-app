import { Component, inject, OnDestroy, OnInit } from '@angular/core';
import {
  AbstractControl,
  FormArray,
  FormControl,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { ActivatedRoute, Params, Router } from '@angular/router';
import { RecipeService } from '../recipe.service';
import { Subscription } from 'rxjs';

/**
 * @description
 * Component responsible for handling both creating a new recipe and editing an existing one
 * using Angular Reactive Forms.
 *
 * It determines its mode (Create or Edit) based on the presence of an 'id' parameter in the URL.
 * It manages the recipe form structure, validation, submission, and ingredient list manipulation.
 *
 * @implements {OnInit} Initializes the form structure based on the routing parameters.
 * @implements {OnDestroy} Unsubscribes from the route parameters subscription.
 */

@Component({
  selector: 'app-recipe-edit',
  imports: [ReactiveFormsModule, FormsModule],
  templateUrl: './recipe-edit.component.html',
  styleUrl: './recipe-edit.component.css',
})
export class RecipeEditComponent implements OnInit, OnDestroy {
  public router = inject(Router);
  public route = inject(ActivatedRoute);
  public recipeService = inject(RecipeService);
  /**
   * @description The ID of the recipe being edited. Only set in edit mode.
   */
  public id!: number;
  /**
   * @description Flag indicating whether the component is in edit mode (true) or new mode (false).
   */
  public isEditMode = false;
  /**
   * @description The main FormGroup for the entire recipe form.
   */
  public recipeForm!: FormGroup;
  /**
   * @description Subscription for the route parameters to determine the component's mode.
   */
  public paramsSubscription!: Subscription;

  ngOnInit(): void {
    this.paramsSubscription = this.route.params.subscribe((params: Params) => {
      this.id = +params['id'];
      this.isEditMode = params['id'] != null;
      this.InitForm();
    });
  }

  ngOnDestroy(): void {
    this.paramsSubscription.unsubscribe();
  }

  /**
   * @description
   * Navigates up one level from the current route, effectively canceling the form action.
   */
  public onCancel(): void {
    this.router.navigate(['../', { relativetTo: this.route }]);
  }

  /**
   * @description
   * Deletes an ingredient FormGroup from the `ingredients` FormArray at the specified index.
   * @param {number} index The index of the ingredient to delete.
   */
  public onDeleteIngredient(index: number) {
    (<FormArray>this.recipeForm.get('ingredients')).removeAt(index);
  }

  /**
   * @description
   * Handles the submission of the recipe form.
   *
   * It calls updateRecipe in edit mode or addRecipe in new mode on the RecipeService,
   * then redirects the user away from the form.
   */
  public onSubmit(): void {
    if (this.isEditMode) {
      this.recipeService.updateRecipe(this.id, this.recipeForm.value);
      this.onCancel();
    } else {
      this.recipeService.addRecipe(this.recipeForm.value);
      this.router.navigate(['/recipes', { relativetTo: this.route }]);
    }
    this.onCancel();
  }

  /**
   * @description
   * Adds a new, empty FormGroup for an ingredient to the `ingredients` FormArray.
   * The new controls are initialized with required validation.
   */
  public onAddIngredient(): void {
    (<FormArray>this.recipeForm.get('ingredients')).push(
      new FormGroup({
        name: new FormControl(null, Validators.required),
        amount: new FormControl(null, [
          Validators.required,
          Validators.pattern(/^[1-9]+[0-9]*$/),
        ]),
      })
    );
  }

  /**
   * @description
   * Initializes the reactive recipe form (FormGroup).
   * It loads existing recipe data if isEditMode is true, otherwise it initializes empty fields.
   */
  private InitForm(): void {
    let recipeName = '';
    let recipeImagePath = '';
    let recipeDescription = '';
    let recipeIngredients = new FormArray<FormGroup>([]);

    if (this.isEditMode) {
      const recipe = this.recipeService.getRecipe(this.id);
      recipeName = recipe.name;
      recipeImagePath = recipe.imagePath;
      recipeDescription = recipe.description;
      if (recipe['ingredients']) {
        for (let ingredient of recipe.ingredients) {
          recipeIngredients.push(
            new FormGroup({
              name: new FormControl(ingredient.name, Validators.required),
              amount: new FormControl(ingredient.amount, [
                Validators.required,
                Validators.pattern(/^[1-9]+[0-9]*$/),
              ]),
            })
          );
        }
      }
    }

    this.recipeForm = new FormGroup({
      name: new FormControl(recipeName, Validators.required),
      imagePath: new FormControl(recipeImagePath, Validators.required),
      description: new FormControl(recipeDescription, Validators.required),
      ingredients: recipeIngredients,
    });
  }

  /**
   * @description
   * Getter for the controls of the ingredients FormArray.
   * Used in the template to iterate over the ingredient controls.
   * @returns {AbstractControl<any, any>[]} The array of ingredient form controls.
   */
  public get controls(): AbstractControl<any, any>[] {
    return (this.recipeForm.get('ingredients') as FormArray).controls;
  }
}
