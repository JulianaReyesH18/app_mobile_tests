export interface SubmitClientFeedbackRequestParams {
  accessToken: string;
  rating: string;
  feedback?: string;
}

export interface SubmitClientFeedbackResponse {
  success: boolean;
}

export interface CheckClientFeedbackRequestParams {
  accessToken: string;
}

export interface CheckClientFeedbackResponse {
  display_form: boolean;
  type: 'initial' | 'recurrent';
}
