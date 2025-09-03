type InputType = 'text' | 'email' | 'password' | 'number' | 'tel' | 'url';

export interface InputControlProps {
  label: string;
  placeholder: string;
  name: string;
  type: InputType;
  required?: boolean;
}
