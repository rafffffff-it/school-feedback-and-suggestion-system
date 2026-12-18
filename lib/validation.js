const CATEGORIES = ['Suggestion', 'Complaint', 'Inquiry', 'Compliment'];

function validateFeedback({ category, subject, message } = {}) {
  const errors = [];
  const normalizedCategory = String(category || '').trim();
  const normalizedSubject = String(subject || '').trim();
  const normalizedMessage = String(message || '').trim();

  if (!CATEGORIES.includes(normalizedCategory)) {
    errors.push('Choose a valid category.');
  }

  if (normalizedSubject.length < 5 || normalizedSubject.length > 120) {
    errors.push('Subject must be 5–120 characters.');
  }

  if (normalizedMessage.length < 5 || normalizedMessage.length > 255) {
    errors.push('Message must be 5–255 characters.');
  }

  return {
    valid: errors.length === 0,
    errors,
    value: {
      category: normalizedCategory,
      subject: normalizedSubject,
      message: normalizedMessage
    }
  };
}

module.exports = { CATEGORIES, validateFeedback };