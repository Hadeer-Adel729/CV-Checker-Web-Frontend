
import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CvService } from '../../services/cv.service';

@Component({
  selector: 'app-upload',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './upload.component.html',
  styleUrls: ['./upload.component.css']
})
export class UploadComponent {
  file: File | null = null;
  fileName: string = '';
  jobDescription: string = '';
  loading: boolean = false;
  error: string = '';

  constructor(
    private cvAnalyzerService: CvService,
    private router: Router
  ) {}

  onFileSelected(event: any): void {
    const selectedFile = event.target.files[0];
    if (selectedFile) {
      const validTypes = [
        'application/pdf',
        'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
        'text/plain'
      ];

      if (validTypes.includes(selectedFile.type)) {
        this.file = selectedFile;
        this.fileName = selectedFile.name;
        this.error = '';
      } else {
        this.error = 'Please upload a valid file (PDF, DOCX, or TXT)';
        this.file = null;
        this.fileName = '';
      }
    }
  }

  onSubmit(): void {
    if (!this.file) {
      this.error = 'Please upload your CV';
      return;
    }

    if (!this.jobDescription.trim()) {
      this.error = 'Please enter the job description';
      return;
    }

    this.loading = true;
    this.error = '';

    this.cvAnalyzerService.analyzeCV(this.file, this.jobDescription).subscribe({
      next: (result) => {
        this.cvAnalyzerService.setResult(result);
        this.loading = false;
        this.router.navigate(['/results']);
      },
      error: (err) => {
        this.error = err.error?.message || 'An error occurred while analyzing your CV';
        this.loading = false;
      }
    });
  }

  onClear(): void {
    this.file = null;
    this.fileName = '';
    this.jobDescription = '';
    this.error = '';
  }

  navigateToHome(): void {
    this.router.navigate(['/']);
  }
}