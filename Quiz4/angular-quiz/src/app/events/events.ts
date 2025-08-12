import { Component } from '@angular/core';
import { EventService, Event } from '../event.service';
import { CommonModule } from '@angular/common';
import { EventDetail } from '../event-detail/event-detail';

@Component({
  selector: 'app-events',
  standalone: true,
  imports: [CommonModule, EventDetail],
  templateUrl: './events.html',
  styleUrl: './events.css'
})
export class Events {
  events: Event[] = [];

  constructor(private eventService: EventService) {}

  ngOnInit() {
    this.eventService.getEvents().subscribe(data => this.events = data);
  }
}
