import { Component, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { JsonPipe } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { HttpBinService } from './http-bin.service';
import { UserData } from './models';

@Component({
  selector: 'app-root',
  imports: [ FormsModule, ReactiveFormsModule, JsonPipe],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {
  // protected readonly title = signal('http-app');

  // VARIABLES
  data!:UserData 
  form!:FormGroup

  // CONSTRUCTOR
  constructor(private http:HttpClient, private fb:FormBuilder, private httpBinSvc:HttpBinService) {}

  // METHODS
  // Form creation
  ngOnInit(): void {
      this.form = this.fb.group({
        userId:this.fb.control('123'),
        name:this.fb.control('txl'),
        email:this.fb.control('txl@gmail.com')
      })
  }

  // Triggered upon "POST"
  // Straight up post UserData object to httpbin.org
  doPost() {
    const formData:UserData = this.form.value
    this.httpBinSvc.doPost(formData)
      .then(result => {
        console.info('>>> Result: ', result)
        // Pass result to data (to be called and displayed in html)
        this.data = result
      })
      .catch(error => {
        console.error('>>> Error: ', error)
      })
  }

  // Triggered upon "POST As Form"
  // Post form data to httpbin.org
  doPostAsForm() {
    const formData:UserData = this.form.value
    this.httpBinSvc.doPostAsForm(formData)
      .then(result => {
        console.info('>>> Result: ', result)
        this.data = result
      })
      .catch(error => {
        console.error('>>> Error: ', error)
      })
  }

  // Triggered upon "GET"
  processForm() {
    const formData:UserData = this.form.value
    this.httpBinSvc.doGet(formData)
      .then(result => {
        console.info('>>> In then')
        this.data = result
      })
      .catch(error => {
        console.info('>>> In error')
        console.error('>>> Error: ', error)
      })
      .finally(() => {
        console.info('>>> In finally')
        this.ngOnInit()
      })
  }
}
