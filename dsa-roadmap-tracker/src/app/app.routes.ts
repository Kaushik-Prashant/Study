import { Routes } from '@angular/router';
import { TopicsComponent } from './pages/topics/topics.component';
import { CategoryComponent } from './pages/category/category.component';
import { TopicDetailComponent } from './pages/topic-detail/topic-detail.component';
import { RevisionComponent } from './pages/revision/revision.component';
import { MilestonesComponent } from './pages/milestones/milestones.component';

export const routes: Routes = [
  { path: '', component: TopicsComponent, title: 'Learning Subjects' },
  { path: 'topics', component: TopicsComponent, title: 'Learning Subjects' },
  { path: 'subjects/:categoryId', component: CategoryComponent, title: 'Subject Topics' },
  { path: 'topics/:categoryId/:topicId', component: TopicDetailComponent, title: 'Topic' },
  { path: 'revision', component: RevisionComponent, title: 'Revision' },
  { path: 'milestones', component: MilestonesComponent, title: 'Milestones' },
  { path: 'roadmap', redirectTo: '' },
  { path: '**', redirectTo: '' },
];
