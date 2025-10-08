import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { CvMatchResult } from '../models/cv-match-result.model';

// @ts-ignore
@Injectable({
  providedIn: 'root'
})
export class CvService {
  private apiUrl = 'http://localhost:8080/api/matchCV';

  constructor(private http: HttpClient) { }

  matchCV(file: File, jobDescription: string): Observable<CvMatchResult> {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('jobDescription', jobDescription);

    return this.http.post<CvMatchResult>(this.apiUrl, formData);
  }
}
