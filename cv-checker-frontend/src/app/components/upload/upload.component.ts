// import { Component } from '@angular/core';
// import { CommonModule } from '@angular/common';
// import { FormsModule } from '@angular/forms';
// import { Router } from '@angular/router';
// import { CvService } from '../../services/cv.service';

// @Component({
//   selector: 'app-upload',
//   standalone: true,
//   imports: [CommonModule, FormsModule],
//   templateUrl: './upload.component.html',
//   styleUrls: ['./upload.component.css']
// })
// export class UploadComponent {
//   selectedFile: File | null = null;
//   fileName: string = '';
//   jobDescription: string = '';
//   isLoading: boolean = false;
//   error: string = '';

//   constructor(
//     private cvService: CvService,
//     private router: Router
//   ) {}

//   onFileSelected(event: any): void {
//     const file = event.target.files[0];
//     if (file) {
//       const validTypes = ['application/pdf', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'text/plain'];

//       if (validTypes.includes(file.type)) {
//         this.selectedFile = file;
//         this.fileName = file.name;
//         this.error = '';
//       } else {
//         this.error = 'Please upload a PDF, DOCX, or TXT file';
//         this.selectedFile = null;
//         this.fileName = '';
//       }
//     }
//   }

//   onDragOver(event: DragEvent): void {
//     event.preventDefault();
//     event.stopPropagation();
//   }

//   onDrop(event: DragEvent): void {
//     event.preventDefault();
//     event.stopPropagation();

//     if (event.dataTransfer?.files && event.dataTransfer.files.length > 0) {
//       const file = event.dataTransfer.files[0];
//       const validTypes = ['application/pdf', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'text/plain'];

//       if (validTypes.includes(file.type)) {
//         this.selectedFile = file;
//         this.fileName = file.name;
//         this.error = '';
//       } else {
//         this.error = 'Please upload a PDF, DOCX, or TXT file';
//       }
//     }
//   }

//   removeFile(): void {
//     this.selectedFile = null;
//     this.fileName = '';
//   }

//   clearJobDescription(): void {
//     this.jobDescription = '';
//   }

//   scanCV(): void {
//     if (!this.selectedFile) {
//       this.error = 'Please select a CV file';
//       return;
//     }

//     if (!this.jobDescription.trim()) {
//       this.error = 'Please enter a job description';
//       return;
//     }

//     this.isLoading = true;
//     this.error = '';

//     this.cvService.matchCV(this.selectedFile, this.jobDescription).subscribe({
//       next: (result) => {
//         this.isLoading = false;
//         this.router.navigate(['/results'], { state: { data: result } });
//       },
//       error: (err) => {
//         this.isLoading = false;
//         this.error = 'Failed to analyze CV. Please try again.';
//         console.error('Error:', err);
//       }
//     });
//   }
// }
// src/app/components/upload/upload.component.ts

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