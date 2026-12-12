
import { ConfirmPage } from "./confirmPage"
import {EventsPage} from "./eventsPage"
import {HomePage} from "./homePage"
import {LoginPage} from "./loginPage"
import {RegisterPage} from "./registerPage"
import { Page } from "@playwright/test"


export class PoManager {  

  private readonly page: Page;
  private _confirmPage?: ConfirmPage;
  private _eventsPage?: EventsPage;
  private _homePage?: HomePage;
  private _loginPage?: LoginPage;
  private _registerPage?: RegisterPage;


  constructor(page: Page) {
    this.page = page;
  }

    get confirmPage(): ConfirmPage {
    return (this._confirmPage ??= new ConfirmPage(this.page));
  }

    get eventsPage(): EventsPage {
        return (this._eventsPage ??= new EventsPage(this.page));
    }

  get homePage(): HomePage {
    return (this._homePage ??= new HomePage(this.page));
  }

  get loginPage(): LoginPage {
    return (this._loginPage ??= new LoginPage(this.page));
  }

  get registerPage(): RegisterPage {
    return (this._registerPage ??= new RegisterPage(this.page));
  }
}