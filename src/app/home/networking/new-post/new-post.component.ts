import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { UserService } from '@app/user/userService.service';
import { NetworkingService } from '../networking.service';

@Component({
  selector: 'app-new-post',
  templateUrl: './new-post.component.html',
  styleUrls: ['./new-post.component.scss'],
})
export class NewPostComponent implements OnInit {
  replyForm: FormGroup;
  constructor(
    private formBuilder: FormBuilder,
    private networkingService: NetworkingService,
    private route: ActivatedRoute,
    private userService: UserService
  ) {}
  ngOnInit(): void {
    this.replyForm = this.formBuilder.group({
      message: ['', Validators.required],
      tags: ['', Validators.required],
    });
  }
  onSubmit() {
    this.submitted = true;
    // stop here if form is invalid
    if (this.replyForm.invalid) {
      console.log(this.replyForm);
      return;
    }
    var textToSend = this.replyForm.get('message').value;
    this.replyForm.controls['message'].setValue('');
    this.networkingService
      .newPost$({
        description: textToSend,
        topics: [
          {
            name: 'Phone',
          },
        ],
      })
      .subscribe(
        (g) => {},
        (error) => {}
      );
  }
  submitted: boolean = false;
  get replyFormControles() {
    return this.replyForm.controls;
  }
}
