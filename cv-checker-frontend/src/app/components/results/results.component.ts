import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { CvMatchResult } from '../../models/cv-match-result.model';

@Component({
  selector: 'app-results',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './results.component.html',
  styleUrls: ['./results.component.css']
})
export class ResultsComponent implements OnInit {
  result: CvMatchResult | null = null;
  showStrengths: boolean = false;
  showWeakness: boolean = false;
  showRecommendations: boolean = false;

  constructor(private router: Router) {
    const navigation = this.router.getCurrentNavigation();
    if (navigation?.extras?.state) {
      this.result = navigation.extras.state['data'];
    }
  }

  ngOnInit(): void {
    if (!this.result) {
      this.router.navigate(['/']);
    }
  }

  goBack(): void {
    this.router.navigate(['/upload']);
  }

  toggleStrengths(): void {
    this.showStrengths = !this.showStrengths;
  }

  toggleWeakness(): void {
    this.showWeakness = !this.showWeakness;
  }

  toggleRecommendations(): void {
    this.showRecommendations = !this.showRecommendations;
  }

  getScoreClass(): string {
    if (!this.result) return '';

    const score = this.result.matchScore;
    if (score >= 70) return 'high';
    if (score >= 40) return 'medium';
    return 'low';
  }

  getScoreLabel(): string {
    if (!this.result) return '';

    const score = this.result.matchScore;
    if (score >= 70) return 'Excellent';
    if (score >= 40) return 'Average';
    return 'Needs Improvement';
  }

  getCircleStrokeDashoffset(): number {
    if (!this.result) return 314;
    const circumference = 2 * Math.PI * 50;
    const offset = circumference - (this.result.matchScore / 100) * circumference;
    return offset;
  }
}
