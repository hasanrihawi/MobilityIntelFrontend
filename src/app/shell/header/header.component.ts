import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

import { AuthenticationService, CredentialsService } from '@app/auth';
import { AuthService } from '@app/auth/auth.service';
import { CookieService } from 'ngx-cookie-service';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss'],
})
export class HeaderComponent implements OnInit {
  menuHidden = true;

  constructor(
    private router: Router,
    private authenticationService: AuthService,
    private credentialsService: CredentialsService,
    private cookieService: CookieService
  ) {}

  ngOnInit() {}

  toggleMenu() {
    this.menuHidden = !this.menuHidden;
  }
  setDefaultPic() {}
  logout() {
    this.authenticationService.logout();
  }

  get username(): string | null {
    return this.cookieService.get('name');
  }

  userPic() {
    return this.cookieService.get('pic');
  }
}
