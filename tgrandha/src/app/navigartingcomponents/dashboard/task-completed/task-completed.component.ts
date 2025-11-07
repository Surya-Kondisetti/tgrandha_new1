import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-task-completed',
  templateUrl: './task-completed.component.html',
  styleUrls: ['./task-completed.component.css']
})
export class TaskCompletedComponent {
  @Input() taskSubmissions: any[] = [];

  get chartData() {
    return [
      { label: 'Jan', value: this.getTasksForMonth('Jan') },
      { label: 'Feb', value: this.getTasksForMonth('Feb') },
      { label: 'Mar', value: this.getTasksForMonth('Mar') },
      { label: 'Apr', value: this.getTasksForMonth('Apr') },
      { label: 'May', value: this.getTasksForMonth('May') },
      { label: 'Jun', value: this.getTasksForMonth('Jun') }
    ];
  }

  getTasksForMonth(month: string): number {
    return this.taskSubmissions.filter(task => {
      const taskDate = new Date(task.submissionDate);
      return taskDate.getMonth() === new Date(`${month} 1, 2025`).getMonth();
    }).length;
  }

  maxValue: number = 25;
  hoveredIndex: number | null = null;
}
