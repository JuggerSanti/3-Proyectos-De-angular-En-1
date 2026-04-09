import { NgModule, Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SidebarComponent } from './sidebar/sidebar.component';



@NgModule({
  declarations: [
    SidebarComponent
  ],
exports: [
  SidebarComponent
],

  imports: [
    CommonModule
  ]
})
export class SharedModule { }
