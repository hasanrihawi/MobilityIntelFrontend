import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

import { AuthenticationService, CredentialsService } from '@app/auth';
import { AuthService } from '@app/auth/auth.service';
import { CookieService } from 'ngx-cookie-service';
import { UserService } from '@app/user/userService.service';
import { map } from 'rxjs/operators';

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
    private userService: UserService,
    private credentialsService: CredentialsService,
    private cookieService: CookieService
  ) {
    this.userService.getUser$().subscribe((g) => (this.username = g.fullName));
  }

  ngOnInit() {}

  toggleMenu() {
    this.menuHidden = !this.menuHidden;
  }
  logout() {
    this.authenticationService.logout();
  }
  username: string;

  userPic() {
    return this.cookieService.get('pic');
  }
}
