import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from '@layout/header/header.component';
import { FooterComponent } from '@layout/footer/footer.component';
import { IntroComponent } from '@features/intro/intro.component';
import { CursorComponent } from '@shared/components/cursor/cursor.component';
import { WhatsappFloatComponent } from '@shared/components/whatsapp-float/whatsapp-float.component';
import { IntroService } from '@core/services/intro.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, HeaderComponent, FooterComponent, IntroComponent, CursorComponent, WhatsappFloatComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  readonly intro = inject(IntroService);
}
