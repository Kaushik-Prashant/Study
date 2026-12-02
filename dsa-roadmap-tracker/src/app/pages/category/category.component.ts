import { Component, Input, OnChanges, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { DataService } from '../../core/data.service';
import { ProgressService } from '../../core/progress.service';
import { CategoryGroup } from '../../core/models';

@Component({
  selector: 'app-category',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './category.component.html',
  styleUrl: './category.component.css',
})
export class CategoryComponent implements OnChanges {
  @Input() categoryId = '';
  category = signal<CategoryGroup | undefined>(undefined);

  constructor(readonly data: DataService, readonly progress: ProgressService) {}

  ngOnChanges(): void {
    this.category.set(this.data.getCategory(this.categoryId));
  }

  subjectClass(categoryId: string): string {
    return 'subject-' + categoryId;
  }
}
