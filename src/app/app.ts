import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly title = signal('hamerr-sample');

  founders = [
    {
      name: 'Mithun',
      role: 'Co-Founder',
      initial: 'M',
      description:
        'Passionate about building technology that solves real-world problems and creates opportunities for millions of skilled workers.',
    },
    {
      name: 'Ankit',
      role: 'Co-Founder',
      initial: 'A',
      description:
        'Focused on business strategy, partnerships, and building a trusted ecosystem connecting workers and employers.',
    },
    {
      name: 'Vivek',
      role: 'Co-Founder',
      initial: 'V',
      description: `Vivek is the driving force behind Hamerr's product experience, ensuring the platform is intuitive, reliable, and built around the real needs of blue-collar workers and employers. With expertise spanning user experience and product strategy, he focuses on creating solutions that are simple to use while solving meaningful hiring challenges.

He believes great products come from listening to users, making thoughtful decisions, and turning ideas into practical features that create real impact. At Hamerr, Vivek is committed to building a platform that empowers skilled professionals with better opportunities and helps businesses hire with confidence.

His leadership philosophy centers on collaboration, clarity, and continuous improvement—creating an environment where innovation thrives and every decision contributes to Hamerr's mission of transforming blue-collar hiring.`,
    },
  ];
}
