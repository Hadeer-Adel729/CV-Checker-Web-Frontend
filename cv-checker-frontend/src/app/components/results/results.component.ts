// import { Component, OnInit } from '@angular/core';
// import { CommonModule } from '@angular/common';
// import { Router } from '@angular/router';
// import { CvMatchResult } from '../../models/cv-match-result.model';

// @Component({
//   selector: 'app-results',
//   standalone: true,
//   imports: [CommonModule],
//   templateUrl: './results.component.html',
//   styleUrls: ['./results.component.css']
// })
// export class ResultsComponent implements OnInit {
//   result: CvMatchResult | null = null;
//   showStrengths: boolean = false;
//   showWeakness: boolean = false;
//   showRecommendations: boolean = false;

//   constructor(private router: Router) {
//     const navigation = this.router.getCurrentNavigation();
//     if (navigation?.extras?.state) {
//       this.result = navigation.extras.state['data'];
//     }
//   }

//   ngOnInit(): void {
//     if (!this.result) {
//       this.router.navigate(['/']);
//     }
//   }

//   goBack(): void {
//     this.router.navigate(['/upload']);
//   }

//   toggleStrengths(): void {
//     this.showStrengths = !this.showStrengths;
//   }

//   toggleWeakness(): void {
//     this.showWeakness = !this.showWeakness;
//   }

//   toggleRecommendations(): void {
//     this.showRecommendations = !this.showRecommendations;
//   }

//   getScoreClass(): string {
//     if (!this.result) return '';

//     const score = this.result.matchScore;
//     if (score >= 70) return 'high';
//     if (score >= 40) return 'medium';
//     return 'low';
//   }

//   getScoreLabel(): string {
//     if (!this.result) return '';

//     const score = this.result.matchScore;
//     if (score >= 70) return 'Excellent';
//     if (score >= 40) return 'Average';
//     return 'Needs Improvement';
//   }

//   getCircleStrokeDashoffset(): number {
//     if (!this.result) return 314;
//     const circumference = 2 * Math.PI * 50;
//     const offset = circumference - (this.result.matchScore / 100) * circumference;
//     return offset;
//   }
// }

// src/app/components/result/result.component.ts

import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { CvService } from '../../services/cv.service';
import { CvMatchResult } from '../../models/cv-match-result.model';

@Component({
  selector: 'app-result',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './results.component.html',
  styleUrls: ['./results.component.css']
})
export class ResultComponent implements OnInit {
  result: CvMatchResult | null = null;
  // Remove the individual show flags and use an object instead
  sectionStates = {
    strengths: false,
    weaknesses: false,
    improvements: false,
    summary: false
  };
  circumference: number = 2 * Math.PI * 80;
  offset: number = 0;

  constructor(
    private cvAnalyzerService: CvService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.result = this.cvAnalyzerService.getResult();
    
    console.log('Full result object:', this.result);
    console.log('Strengths:', this.result?.strengths);
    console.log('Weaknesses:', this.result?.weaknesses);
    console.log('Improvements:', this.result?.improvements);
    
    if (!this.result) {
      this.router.navigate(['/upload']);
      return;
    }

    const matchScore = this.result.matchScore || 50;
    this.offset = this.circumference - (matchScore / 100) * this.circumference;
  }

  getMatchColor(score: number): string {
    if (score >= 70) return 'text-green-600';
    if (score >= 50) return 'text-orange-600';
    return 'text-red-600';
  }

  getMatchLabel(score: number): string {
    if (score >= 70) return 'Good Match';
    if (score >= 50) return 'Average';
    return 'Needs Improvement';
  }

  getStrokeColor(score: number): string {
    if (score >= 70) return '#10b981';
    if (score >= 50) return '#f97316';
    return '#ef4444';
  }

  navigateToUpload(): void {
    this.cvAnalyzerService.clearResult();
    this.router.navigate(['/upload']);
  }

  toggleSection(section: keyof typeof this.sectionStates): void {
    this.sectionStates[section] = !this.sectionStates[section];
  }

  // Helper method to check if section should be shown
  shouldShowSection(section: keyof typeof this.sectionStates): boolean {
    return this.sectionStates[section];
  }
}