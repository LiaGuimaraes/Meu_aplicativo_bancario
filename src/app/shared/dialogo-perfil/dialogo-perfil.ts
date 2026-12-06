import { CommonModule } from '@angular/common';
import { Component, Inject } from '@angular/core';
import { MatDialogModule, MAT_DIALOG_DATA } from '@angular/material/dialog';


@Component({
  selector: 'app-dialogo-perfil',
  standalone: true,
  imports: [MatDialogModule, CommonModule ],
  templateUrl: './dialogo-perfil.html',
  styleUrl: './dialogo-perfil.scss',
})
export class DialogoPerfil {
perfil: any;
  constructor(@Inject(MAT_DIALOG_DATA) public data: any) {}

}
