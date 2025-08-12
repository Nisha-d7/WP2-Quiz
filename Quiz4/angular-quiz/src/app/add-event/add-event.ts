import { Component } from '@angular/core';
import { FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { EventService } from '../event.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-add-event',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './add-event.html',
  styleUrl: './add-event.css'
})
export class AddEvent {
  eventForm;

  constructor(private fb: FormBuilder, private eventService: EventService) {
    this.eventForm = this.fb.group({
      name: ['', Validators.required],
      detail: ['', Validators.required],
      category: ['', Validators.required]
    });
  }

  onSubmit() {
    if (this.eventForm.valid) {
      const event = {
        name: this.eventForm.value.name || '',
        detail: this.eventForm.value.detail || '',
        category: this.eventForm.value.category || ''
      };
      this.eventService.addEvent(event).subscribe(() => {
        alert('Event added!');
        this.eventForm.reset();
      });
    }
  }
}
