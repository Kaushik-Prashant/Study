import { Routes } from '@angular/router';
import { TopicsComponent } from './pages/topics/topics.component';
import { TopicDetailComponent } from './pages/topic-detail/topic-detail.component';
import { RevisionComponent } from './pages/revision/revision.component';
import { MilestonesComponent } from './pages/milestones/milestones.component';

export const routes: Routes = [
  { path: '', component: TopicsComponent, title: 'Learning Topics' },
  { path: 'topics', component: TopicsComponent, title: 'Learning Topics' },
  { path: 'topics/:categoryId/:topicId', component: TopicDetailComponent, title: 'Topic' },
  { path: 'revision', component: RevisionComponent, title: 'Revision' },
  { path: 'milestones', component: MilestonesComponent, title: 'Milestones' },
  // Keep old bookmarks working; the day-based roadmap is no longer used.
  { path: 'roadmap', redirectTo: '' },
  { path: '**', redirectTo: '' },
];
