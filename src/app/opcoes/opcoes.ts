import { Component, ChangeDetectionStrategy } from '@angular/core';
import {MatProgressBarModule} from '@angular/material/progress-bar';
import {MatButtonModule} from '@angular/material/button';
import {MatCardModule} from '@angular/material/card';
import {MatChipsModule} from '@angular/material/chips';
import { CommonModule } from '@angular/common';
import { RouterLink } from "@angular/router";



@Component({
  selector: 'app-opcoes',
  standalone: true,
  imports: [
    MatButtonModule,
    MatCardModule,
    MatChipsModule,
    MatProgressBarModule,
    CommonModule,
    RouterLink
],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './opcoes.html',
  styleUrl: './opcoes.scss',
})
export class Opcoes {

}

