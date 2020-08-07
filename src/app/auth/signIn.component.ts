import { Component, OnInit, OnDestroy } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { finalize } from 'rxjs/operators';

import { environment } from '@env/environment';
import { Logger, untilDestroyed } from '@core';
import { AuthService } from './auth.service';

const log = new Logger('Login');

@Component({
  selector: 'app-signin',
  templateUrl: './signIn.component.html',
})
export class SignInComponent implements OnInit, OnDestroy {
  constructor(private router: Router, private route: ActivatedRoute, private authenticationService: AuthService) {}

  ngOnInit() {
    console.log(this.router);
    console.log(this.route);
    debugger;
  }

  ngOnDestroy() {}
}
