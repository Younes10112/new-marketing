import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from "@angular/forms";
import { map, Observable, of, startWith } from 'rxjs';
import { ApiService } from '../../../core/service/api-service/api.service';
import { ModulesNames, SectionsNames } from '../../../core/model/enums.model';
@Component({
  selector: 'app-banner',
  standalone: true,
imports: [CommonModule, ReactiveFormsModule],
templateUrl: './banner.component.html',
styleUrl: './banner.component.scss'
})
export class BannerComponent {
  apiService : ApiService = inject(ApiService);
  searchForm: FormGroup;
  filteredSuggestions: Observable<string[]> = of([]);
  // popularCategories: string[] = [
  //   "Electronics",
  //   "Fashion",
  //   "Home & Living",
  //   "Books",
  //   "Sports"
  // ];
  popularCategories: string[] = [];
  private suggestions: string[] = [
    "Smartphones",
    "Laptops",
    "Headphones",
    "Smart Watches",
    "Cameras"
  ];
  isLoaded = false;
  constructor(private fb: FormBuilder) {
    this.searchForm = this.fb.group({
      searchQuery: [""]
    });
  }

  ngOnInit() {
    this.preloadImage('/picture/banner/banner.jpeg');
    this.fetchCategories();
    this.filteredSuggestions = this.searchForm.get("searchQuery")!.valueChanges.pipe(
      startWith(""),
      map(value => this._filter(value as string))
    );
  }

  fetchCategories(){
    this.apiService._prepareUrl(ModulesNames.products,SectionsNames.categories);
    this.apiService.getAll().subscribe({
      next: (response) => {
        console.log('cat',response)
        this.popularCategories = response;
      },
      error: (err)=> {
        console.log("Error Fetching Data",err)
      },
    })
  }
  preloadImage(src: string) {
    const img = new Image();
    img.src = src;
    img.onload = () => {
      this.isLoaded = true; // Set loaded state to true when the image is ready
    };
  }
  private _filter(value: string): string[] {
    const filterValue = value.toLowerCase();
    return this.suggestions.filter(suggestion =>
      suggestion.toLowerCase().includes(filterValue)
    );
  }

  onSearch() {
    if (this.searchForm.valid) {
      console.log("Search query:", this.searchForm.get("searchQuery")?.value);
      // Implement search logic here
    }
  }

  clearSearch() {
    this.searchForm.get("searchQuery")?.setValue("");
  }

  selectCategory(category: string) {
    console.log("Selected category:", category);
    // Implement category selection logic here
  }
}
