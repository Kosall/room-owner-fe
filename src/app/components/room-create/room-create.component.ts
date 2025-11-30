import { Component, ElementRef, inject, ViewChild } from '@angular/core';
import { Room } from '../../models/room';
import { Router } from '@angular/router';
import { RoomService } from '../../services/room.service';
import { RoomFormComponent } from '../room-form/room-form.component';
import { delay } from 'rxjs';
import {MatSnackBar} from '@angular/material/snack-bar'
declare var bootstrap:any;
@Component({
  standalone:true,
  selector: 'app-room-create',
  imports: [RoomFormComponent],
  templateUrl: './room-create.component.html',
  styleUrl: './room-create.component.css'
})
export class RoomCreateComponent {
  private roomService = inject(RoomService);
  private router = inject(Router);

  @ViewChild('roomToast') toastElement!:ElementRef;
 toastMessage='';
  loadToast(message:string,delay :number=3000){
    this.toastMessage=message;
    const toast=new bootstrap.Toast(this.toastElement.nativeElement,{
      delay:delay,
      autohide:true
    });
    toast.show();
  }

  onCreate(body: Room) {
    
    this.roomService.create(body).subscribe({
      next: created => {
        // navigate to detail page
       
        this.router.navigate(['/rooms', created.id]); /* /rooms/id */
         this.loadToast("Room created successfully!!",3000);
        
      },
      error: err => {
        console.error('Create failed', err);
        alert('Failed to create room.');
      }
    });
    
  }

}
