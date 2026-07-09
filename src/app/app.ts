import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { WebLayout } from "./layout/web-layout/web-layout";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, WebLayout],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('proyecto_frontend_angular_inventarios');
}
