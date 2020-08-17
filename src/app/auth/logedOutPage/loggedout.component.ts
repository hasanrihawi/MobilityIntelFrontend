import { Component, OnInit, OnDestroy } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { finalize } from 'rxjs/operators';

import { environment } from '@env/environment';
import { Logger, untilDestroyed } from '@core';
import { CookieService } from 'ngx-cookie-service';

const log = new Logger('Login');

@Component({
  selector: 'logged-out',
  templateUrl: './loggedout.component.html',
})
export class LoggedOut implements OnInit, OnDestroy {
  constructor(private router: Router, private cookieService: CookieService) {}
  get username(): string | null {
    var name = this.cookieService.get('name');
    if (!name) name = ', our dear customer';
    return name;
  }
  userPic() {
    return this.cookieService.get('pic');
  }
  ngOnInit() {}

  ngOnDestroy() {}
}
