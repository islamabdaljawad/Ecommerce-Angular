import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from './components/navbar/navbar';
import{Product} from './components/product/product';
import { Slider } from './components/slider/slider';
import {Footer} from './components/footer/footer'
@Component({
  selector: 'app-root',
  imports: [ Navbar,Product ,Slider,Footer],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  // protected readonly title = signal('Lab1');
}
