import { inject, Inject, Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { RoomListParams } from '../models/room-list-params';
import { Observable } from 'rxjs';
import { Page } from '../models/page';
import { Room } from '../models/room';
import { HttpClient } from '@angular/common/http';
import { buildParams } from '../core/http/utils';

@Injectable({
  providedIn: 'root'
})
export class RoomService {
private http=inject(HttpClient);
private base=`${environment.apiUrl}/api/rooms`;
private baseOn=`${environment.roomServiceURL}`;

///rooms/search/pagination
  constructor() { }
  

  list(param?:RoomListParams):Observable<Page<Room>>{


    return this.http.get<Page<Room>>(this.base,{params:buildParams(param)});

  }
  create(body: any) : Observable<Room>{
    return this.http.post<Room>(this.base , body);
  }
  update(id: string, body: Room): Observable<Room> {
    return this.http.patch<Room>(`${this.base}/${id}`, body);
  }

  getById(id :string):Observable<Room>{
    return this.http.get<Room>(`${this.base}/${id}`);

  }
  
}
