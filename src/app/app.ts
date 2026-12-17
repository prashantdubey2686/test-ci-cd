import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Skelton } from './skelton/skelton';
import { Myform } from './passwordmismatch/myform/myform';
import { Signal } from './signals/signal/signal';
import { FormsModule } from '@angular/forms';
import { Data } from './services/data';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [Skelton, FormsModule, CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected title = 'geminichatbot';
  loding: boolean = false;
  aiService = inject(Data);

  prompt: string = '';

  messageai: any[] = [];
  constructor() {
    this.aiService.getMessageHistory().subscribe((message) => {
      if (message) {
        this.messageai.push(message);
        console.log('Message History:', this.messageai);
      }
    })
  }

  ngOninit() {
    addEventListener('offline', (e) =>{
      
    })

  }

  async sendMessage() {
    // 2. Stop executing immediately if already loading or prompt is empty
    if (this.loding) return;
    if (!this.prompt.trim()) return;

    // 3. Lock the thread instantly on the very first click
    this.loding = true;
    const currentPrompt = this.prompt;
    this.prompt = ''; // Clear input immediately to prevent double submits

    try {
      // 4. Call your API method (use your service reference here if applicable)
      await this.aiService.generateText(currentPrompt);
    } catch (error) {
      console.error('Submission error:', error);
    } finally {
      // 5. Always unlock the loading flag when everything finishes or fails
      this.loding = false;
    }
  }

}

