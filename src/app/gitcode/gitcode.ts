import { Component } from '@angular/core';
import { Card, CardContent, CardHeader } from 'flowbite-angular/card'

@Component({
  selector: 'app-gitcode',
  imports: [Card, CardContent, CardHeader],
  templateUrl: './gitcode.html',
  styleUrl: './gitcode.css',
})
export class Gitcode {}
