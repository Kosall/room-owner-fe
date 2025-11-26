import { Routes } from '@angular/router';
import { SectionComponent } from './components/section/section.component';
import { PropertiesDetailComponent } from './components/properties-detail/properties-detail.component';
import { RoomCreateComponent } from './components/room-create/room-create.component';
import { RoomFormComponent } from './components/room-form/room-form.component';
import { RoomDetailComponent } from './components/room-detail/room-detail.component';

export const routes: Routes = [
    {
        path: '', redirectTo: 'rooms', pathMatch: 'full'
    },
    {
        path: 'properties', component: SectionComponent
    },
    {
        path: 'properties/:id', component: PropertiesDetailComponent
    },
    {
        path:'rooms/new',component:RoomCreateComponent
    }
    ,
    {
        path: '**', redirectTo: 'properties'
    },


];
