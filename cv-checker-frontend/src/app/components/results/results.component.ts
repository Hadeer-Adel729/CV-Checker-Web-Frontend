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

     this.offset = this.result.matchScore ;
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
