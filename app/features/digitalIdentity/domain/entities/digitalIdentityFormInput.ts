export interface DigitalIdentityFormInput {
  id: string;
  label?: string;
  type:
    | 'text'
    | 'text-area'
    | 'single-select'
    | 'multi-select'
    | 'color'
    | 'link'
    | 'comment-response'
    | 'emoji'
    | 'section-title';
  enabled?: boolean;
}
