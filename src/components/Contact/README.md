# Contact Component

A fully functional contact form with validation, EmailJS integration, and glassmorphism design.

## Features

### ContactForm Component

- **React Hook Form Integration**: Efficient form state management with minimal re-renders
- **Real-time Validation**: Validates fields on blur with immediate feedback
- **Visual Feedback**:
  - Red border for invalid fields
  - Green checkmark for valid fields
  - Smooth animations for error messages
- **Loading States**: Disabled form with spinner during submission
- **Success/Error Messages**:
  - Animated success message with checkmark
  - Error message with retry option
  - Auto-hide success message after 5 seconds
- **Accessibility**:
  - ARIA live regions for error announcements
  - Proper labels and error associations
  - Keyboard accessible with logical tab order
  - Focus indicators on all interactive elements

### Contact Component

- **Two-Column Layout**: Form on left, contact info on right (desktop)
- **Responsive Design**: Stacks vertically on mobile devices
- **Glassmorphism Styling**: Modern frosted glass effect on form container
- **Scroll Animations**: Fade-in animation triggered on scroll
- **Contact Information**: Email, location, and social media links
- **Response Time Info**: Sets expectations for reply time

## Validation Rules

- **Name**: Required, minimum 2 characters
- **Email**: Required, valid email format (regex validated)
- **Subject**: Optional, minimum 2 characters if provided
- **Message**: Required, minimum 10 characters

## EmailJS Setup

1. Create an account at [EmailJS](https://www.emailjs.com/)
2. Add an email service (Gmail, Outlook, etc.)
3. Create an email template with these variables:
   - `{{from_name}}` - Sender's name
   - `{{from_email}}` - Sender's email
   - `{{subject}}` - Email subject
   - `{{message}}` - Message content
   - `{{to_name}}` - Your name (optional)
4. Get your credentials from EmailJS dashboard
5. Create a `.env` file in the project root:

```env
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
```

## Demo Mode

If EmailJS is not configured, the form will run in demo mode:

- Simulates a 1.5-second submission delay
- Logs form data to console
- Shows success message
- Perfect for development and testing

## Usage

```tsx
import { Contact } from './components/Contact';

function App() {
  return (
    <div>
      <Contact />
    </div>
  );
}
```

## Customization

### Contact Information

Edit the contact details in `Contact.tsx`:

- Email address
- Location
- Social media links (GitHub, LinkedIn, Twitter)
- Response time message

### Form Fields

To add or modify form fields:

1. Update the `ContactFormData` interface
2. Add validation function in `src/utils/validation.ts`
3. Add the field to the form in `ContactForm.tsx`
4. Update the EmailJS template to include the new field

### Styling

The component uses:

- Tailwind CSS utility classes
- CSS custom properties for theming
- Inline glassmorphism styles (can be extracted to CSS class)

### Animations

Animations are powered by Framer Motion:

- Fade-in on scroll (using `useScrollAnimation` hook)
- Staggered animations for contact info items
- Smooth transitions for form states
- Spring animation for success checkmark

## Accessibility Features

- Semantic HTML with proper ARIA attributes
- Keyboard navigation support
- Screen reader announcements for errors and success
- Focus management and visible focus indicators
- Proper heading hierarchy
- Color contrast compliant (WCAG AA)
- Touch-friendly tap targets (44x44px minimum)

## Requirements Satisfied

- ✅ 5.1: Contact form with name, email, subject, message fields
- ✅ 5.2: Smooth focus animations and micro-interactions
- ✅ 5.3: Real-time validation on blur with error messages
- ✅ 5.4: Email format validation with regex
- ✅ 5.5: Success message with animation on submission
- ✅ 5.6: Error message on failure with retry option
- ✅ 5.7: Inline error messages below fields
- ✅ 5.8: Smooth animations on form elements
- ✅ 9.1: Responsive design (mobile/tablet/desktop)
- ✅ 11.3: Keyboard accessible with focus indicators
- ✅ 11.4: Logical tab order
- ✅ 11.7: ARIA live regions for dynamic content

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance

- Minimal re-renders with React Hook Form
- Lazy validation (on blur, not on every keystroke)
- Optimized animations with Framer Motion
- No unnecessary API calls during typing
