export interface ApiSubmitClientFeedbackRequest {
  rating: string;
  feedback?: string;
}

export interface ApiSubmitClientFeedbackResponse {
  success: boolean;
}

export interface ApiCheckClientFeedbackResponse {
  display_form: boolean;
  type: 'initial' | 'recurrent';
}
