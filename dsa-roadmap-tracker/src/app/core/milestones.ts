import { DataService } from './data.service';
import { ProgressService } from './progress.service';

export interface Milestone {
  id: string;
  label: string;
  /** One milestone per learning topic. */
  requires: string[];
}

export interface MilestoneStatus extends Milestone {
  achieved: boolean;
  pct: number;
}

export function computeMilestones(data: DataService, progress: ProgressService): MilestoneStatus[] {
  return data.categories.flatMap((category) =>
    category.topics.map((topic) => {
      const done = progress.topicDoneCount(topic);
      const total = topic.items.length;
      const pct = total === 0 ? 0 : Math.round((done / total) * 100);
      return {
        id: topic.key,
        label: `${category.categoryName} — ${topic.topicName}`,
        requires: [topic.key],
        achieved: pct === 100,
        pct,
      };
    })
  );
}
