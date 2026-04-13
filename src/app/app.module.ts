import { NgModule } from '@angular/core';
import { BrowserModule, provideClientHydration } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { LoginComponent } from './login/login.component';
import { InterpolationExpComponent } from './interpolation-exp/interpolation-exp.component';
import { ClickablesComponent } from './clickables/clickables.component';
import { CounterAppComponent } from './counter-app/counter-app.component';
import { EventExpComponent } from './event-exp/event-exp.component';
import { StylingExpComponent } from './styling-exp/styling-exp.component';
import { EfElseExpComponent } from './ef-else-exp/ef-else-exp.component';
import { SwitchCaseExpComponent } from './switch-case-exp/switch-case-exp.component';
import { ForLoopExpComponent } from './for-loop-exp/for-loop-exp.component';
import { SignalsExpComponent } from './signals-exp/signals-exp.component';
import { EffectExpComponent } from './effect-exp/effect-exp.component';
import { ForLoopContextualVariableComponent } from './for-loop-contextual-variable/for-loop-contextual-variable.component';
import { TwoWayBindingComponent } from './two-way-binding/two-way-binding.component';
import { FormsModule } from '@angular/forms';
import { TodoListDemoComponent } from './todo-list-demo/todo-list-demo.component';
import { DynamicStylingExpComponent } from './dynamic-styling-exp/dynamic-styling-exp.component';
import { DirectivesExpComponent } from './directives-exp/directives-exp.component';
import { AboutComponent } from './about/about.component';
import { HomeComponent } from './home/home.component';
import { ContactUsComponent } from './contact-us/contact-us.component';
import { RoutingExpComponent } from './routing-ExpApp/routing-exp.component';
import { HeaderComponent } from './header/header.component';
import { PageNotFoundComponent } from './page-not-found/page-not-found.component';
import { ProfileComponent } from './profile/profile.component';

@NgModule({
  declarations: [
    AppComponent,
    LoginComponent,
    InterpolationExpComponent,
    ClickablesComponent,
    CounterAppComponent,
    EventExpComponent,
    StylingExpComponent,
    EfElseExpComponent,
    SwitchCaseExpComponent,
    ForLoopExpComponent,
    SignalsExpComponent,
    EffectExpComponent,
    ForLoopContextualVariableComponent,
    TwoWayBindingComponent,
    TodoListDemoComponent,
    DynamicStylingExpComponent,
    DirectivesExpComponent,
    AboutComponent,
    HomeComponent,
    ContactUsComponent,
    RoutingExpComponent,
    HeaderComponent,
    PageNotFoundComponent,
    ProfileComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule
  ],
  providers: [
    provideClientHydration()
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
