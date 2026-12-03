import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Card, CardContent, CardHeader } from 'flowbite-angular/card'
import { Alert, AlertContent } from 'flowbite-angular/alert';
// import { Theme } from 'flowbite-angular/theme-toggle';
import { Button } from 'flowbite-angular/button';
@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Card, CardContent, CardHeader, Alert, AlertContent, Button],
  templateUrl: './app.html',
  styleUrl: './app.css',
  host: {
    class: 'flex flex-wrap flex-col gap-3',
  },
  // hostDirectives: [Theme],
})
export class App {
  protected readonly title = signal('sparkd');
  
  // setTheme(theme: 'light' | 'dark') {
  //   document.documentElement.setAttribute('data-theme', theme);
  // }
}
