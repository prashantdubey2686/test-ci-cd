import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Subject } from 'rxjs/internal/Subject';
import { GoogleGenerativeAI } from '@google/generative-ai';  
import { environment } from '../../inviornment/invioronment';
@Injectable({
  providedIn: 'root',
})
export class Data {

  private googleGnerativeAi: GoogleGenerativeAI;
  messageHistory = new BehaviorSubject<any>(null);
  private chatSession: any; // Store the chat session instance

  constructor() {
    this.googleGnerativeAi = new GoogleGenerativeAI('api_key') 
    
     this.initChatSession();
  }

//  async generateText(prompt: string){debugger
//   const model = this.googleGnerativeAi.getGenerativeModel({model: 'gemini-3.6-flash'});
//   const result = await model.generateContent(prompt);
//   const response = await result.response;
//   const text = response.text;
//   console.log('Generated Text:', text);
// }

private initChatSession() {
  const model = this.googleGnerativeAi.getGenerativeModel({ model: 'gemini-3.6-flash' });
  
  // 2. startChat tracks history array references internally behind the scenes
  this.chatSession = model.startChat({
    history: [
      {
        role: 'user',
        parts: [{ text: 'Hello, you are a helpful chat assistant.' }],
      },
      {
        role: 'model',
        parts: [{ text: 'Understood. How can I help you today?' }],
      },
    ],
  });
}



async generateText(prompt: string) {debugger
  try {
    // 3. Immediately emit the user's message payload to the UI channel stream
    this.messageHistory.next({ role: 'user', content: prompt });
    
    // Safety check: ensure chat session is properly instantiated
    if (!this.chatSession) {
      this.initChatSession();
    }

    // 4. CRITICAL: Use chatSession.sendMessage() instead of model.generateContent()
    const result = await this.chatSession.sendMessage(prompt);
    
    if (result && result.response) {
      const response = await result.response;
      const text = response.text(); 
      console.log('Generated Text:', text);
       
      // 5. Emit the model assistant reply out to the application view
      this.messageHistory.next({ role: 'assistant', content: text });
    } else {
      console.error('Empty response received from the Gemini API.');
    }
  } catch (error) {
    console.error('Error executing generateContent:', error);
  }
}


getMessageHistory(): Observable<any> {
  return this.messageHistory.asObservable();  
}

}
