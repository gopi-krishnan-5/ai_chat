import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { DatePipe, CommonModule } from '@angular/common';
import axios from 'axios';

@Component({
  selector: 'app-history',
  templateUrl: './history.component.html',
  styleUrls: ['./history.component.css'],
  imports: [DatePipe, CommonModule]
})
export class HistoryComponent implements OnInit {
  messages: any[] = [];
  errorMessage: string = '';

  constructor(private route: ActivatedRoute, private cdr: ChangeDetectorRef) {}

  async ngOnInit() {
  try {
    const token = this.route.snapshot.queryParamMap.get('token');

    if (!token) {
      this.errorMessage = 'No token found.';
      return;
    }

    const res = await axios.get('https://ai-chat-kegi.onrender.com/api/history', {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });

    this.messages = [...res.data];
    this.cdr.detectChanges();

  } catch (error: any) {
    console.error("FULL AXIOS ERROR:", error);
    console.error("Error response:", error.response);
    console.error("Error response data:", error.response?.data);
    console.error("Error status:", error.response?.status);

    this.errorMessage = error.response?.data || 'Failed to fetch history';
    this.cdr.detectChanges();
  }
}
}