import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { DataService } from '../../core/data.service';
import { ProgressService } from '../../core/progress.service';
import { CategoryGroup } from '../../core/models';

@Component({
  selector: 'app-topics',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './topics.component.html',
  styleUrl: './topics.component.css',
})
export class TopicsComponent {
  readonly categories: CategoryGroup[];

  constructor(readonly data: DataService, readonly progress: ProgressService) {
    this.categories = data.categories;
  }

  subjectClass(categoryId: string): string {
    return 'subject-' + categoryId;
  }

  subjectIcon(categoryId: string): string {
    const icons: Record<string, string> = {
      azure: '☁️', dotnet: '♯', angular: '🅰️', dsa: '🧠', sql: '🗄️',
      agentic: '🤖', docker: '🐳', kubernetes: '☸️', devops: '⚙️',
    };
    return icons[categoryId] ?? '📘';
  }
}
