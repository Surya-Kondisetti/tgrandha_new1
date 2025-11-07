import { Component, OnInit } from '@angular/core';
import { FeedbackService } from 'src/app/services/feedback.service';
import { JobService } from 'src/app/services/job.service';
import { MessageService } from 'src/app/services/message.service';

@Component({
  selector: 'app-talenthub',
  templateUrl: './talenthub.component.html',
  styleUrls: ['./talenthub.component.css']
})
export class TalenthubComponent implements OnInit {
  tabs = [
    { label: 'Home', key: 'home' },
    { label: 'Jobs', key: 'jobs' },
    { label: 'Message Center', key: 'messages' },
    { label: 'Feedback', key: 'feedback' }
  ];
  activeTab: string = 'home';
  isLoading: boolean = false;
  feedbacks: any[] = [];
  searchTerm = '';
  pageSize = 10;
  currentPage = 1;
  feedbackText = '';
  feedbackSuccess = false;
  jobCards: any[] = [];
  chatRooms = [
    { title: 'AWS - GenAI', tag: 'Free Seat' },
    { title: 'Java - Full Stack', tag: 'Batch 7' }
  ];
  selectedRoom = 'Java - Full Stack';
  messages: any[] = [];
  newMessage: string = '';

  constructor(
    private feedbackService: FeedbackService,
    private jobService: JobService,
    private messageService: MessageService
  ) { }

  ngOnInit(): void {
    this.loadFeedbacks();
    this.loadJobs();
    this.loadMessages(this.selectedRoom);
  }

  switchTab(tabKey: string) {
    this.activeTab = tabKey;
    if (tabKey === 'home') this.loadFeedbacks();
    else if (tabKey === 'jobs') this.loadJobs();
    else if (tabKey === 'messages') this.loadMessages(this.selectedRoom);
  }

  loadFeedbacks() {
    this.isLoading = true;
    this.feedbackService.getFeedbacks().subscribe(data => {
      this.feedbacks = data;
      this.isLoading = false;
    });
  }

  filteredFeedbacks() {
    const term = this.searchTerm.toLowerCase();
    return this.feedbacks.filter(f =>
      f.name.toLowerCase().includes(term) || f.comment.toLowerCase().includes(term)
    );
  }

  paginatedFeedbacks() {
    const start = (this.currentPage - 1) * this.pageSize;
    return this.filteredFeedbacks().slice(start, start + this.pageSize);
  }

  nextPage() {
    if (this.currentPage * this.pageSize < this.filteredFeedbacks().length) {
      this.currentPage++;
    }
  }

  prevPage() {
    if (this.currentPage > 1) {
      this.currentPage--;
    }
  }
  submitFeedback() {
    if (!this.feedbackText.trim()) return;
    const feedbackPayload = {
      name: 'User',
      description: 'This is a sample feedback description.',
      comment: this.feedbackText
    };
    this.feedbackService.createFeedback(feedbackPayload).subscribe({
      next: () => {
        this.feedbackText = '';
        this.feedbackSuccess = true;
        this.loadFeedbacks();
        setTimeout(() => (this.feedbackSuccess = false), 3000);
      },
      error: (err) => {
        console.error('Feedback submission failed:', err);
      }
    });
  }



  loadJobs() {
    this.jobService.getJobs().subscribe(data => {
      this.jobCards = data;
    });
  }

  loadMessages(room: string) {
    this.messageService.getMessages(room).subscribe(data => {
      this.messages = data;
    });
  }

  sendMessage() {
    if (!this.newMessage.trim()) return;
    const msg = {
      chatRoom: this.selectedRoom,
      from: 'You',
      text: this.newMessage,
      self: true
    };
    this.messageService.postMessage(msg).subscribe(savedMsg => {
      this.messages.push(savedMsg);
      this.newMessage = '';
    });
  }

  selectRoom(room: string) {
    this.selectedRoom = room;
    this.loadMessages(room);
  }
}
