'use server';

// Simple in-memory rate limiter per IP / timestamp
const rateLimitMap = new Map<string, number>();

export interface BookingFormData {
  fullName: string;
  phoneNumber: string;
  preferredDate: string;
  preferredSession: 'morning' | 'evening' | 'sunday';
  concern: string;
  preferredLanguage: 'English' | 'Hindi';
  notes?: string;
  patientReferralCode?: string;
}

export interface BookingResponse {
  success: boolean;
  message: string;
  persisted?: boolean;
  errors?: Record<string, string[]>;
  data?: {
    bookingId: string;
    fullName: string;
    phoneNumber: string;
    concern: string;
    preferredSession: string;
    preferredDate: string;
  };
}

async function dispatchBookingNotifications(payload: {
  bookingId: string;
  fullName: string;
  phoneNumber: string;
  preferredDate: string;
  preferredSession: string;
  concern: string;
  notes?: string;
  timestamp: string;
}): Promise<boolean> {
  const tasks: Promise<Response>[] = [];

  const webhookUrl = process.env.BOOKING_WEBHOOK_URL;
  if (webhookUrl) {
    const secret = process.env.BOOKING_WEBHOOK_SECRET;
    tasks.push(
      fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        redirect: 'follow',
        signal: AbortSignal.timeout(8000),
        body: JSON.stringify({
          ...payload,
          ...(secret ? { secret } : {}),
          source: 'drgauravsharma.clinic',
        }),
      })
    );
  }

  const resendKey = process.env.RESEND_API_KEY;
  const notifyEmail = process.env.BOOKING_NOTIFY_EMAIL;
  if (resendKey && notifyEmail) {
    const fromAddr =
      process.env.RESEND_FROM_EMAIL || 'appointments@drgauravsharma.clinic';
    tasks.push(
      fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: fromAddr,
          to: [notifyEmail],
          subject: `[OPD Request ${payload.bookingId}] ${payload.fullName} — ${payload.concern}`,
          text: [
            `Booking Reference: ${payload.bookingId}`,
            `Patient Name: ${payload.fullName}`,
            `Phone: ${payload.phoneNumber}`,
            `Preferred Date: ${payload.preferredDate} (${payload.preferredSession})`,
            `Concern: ${payload.concern}`,
            payload.notes ? `Clinical Notes: ${payload.notes}` : '',
            `Submitted At: ${payload.timestamp}`,
          ]
            .filter(Boolean)
            .join('\n'),
        }),
      })
    );
  }

  if (tasks.length === 0) return false;
  const results = await Promise.allSettled(tasks);
  return results.some((r) => r.status === 'fulfilled' && r.value.ok);
}

export async function submitBookingConsultation(
  prevState: any,
  formData: FormData
): Promise<BookingResponse> {
  const fullName = ((formData.get('fullName') as string) || '').trim();
  const rawPhone = ((formData.get('phoneNumber') as string) || '').trim();
  const phoneNumber = rawPhone.replace(/[\s()-]/g, '');
  const preferredDate = ((formData.get('preferredDate') as string) || '').trim();
  const preferredSession = ((formData.get('preferredSession') as string) || '').trim();
  const concern = ((formData.get('concern') as string) || '').trim();
  const notes = ((formData.get('notes') as string) || '').trim();
  const patientReferralCode = ((formData.get('patientReferralCode') as string) || '').trim();

  // 1. Honeypot check (silently drop bots)
  if (patientReferralCode.length > 0) {
    return {
      success: true,
      message: 'Your consultation request has been recorded.',
    };
  }

  // 2. Native validation without external dependencies
  const errors: Record<string, string[]> = {};

  if (!fullName || fullName.length < 2) {
    errors.fullName = ['Full name must be at least 2 characters long'];
  } else if (fullName.length > 100) {
    errors.fullName = ['Full name cannot exceed 100 characters'];
  }

  if (!phoneNumber || !/^(?:\+91|91)?[6-9]\d{9}$/.test(phoneNumber)) {
    errors.phoneNumber = ['Please provide a valid 10-digit Indian mobile number'];
  }

  if (!preferredDate) {
    errors.preferredDate = ['Preferred date is required'];
  }

  if (!['morning', 'evening', 'sunday'].includes(preferredSession)) {
    errors.preferredSession = ['Please select an OPD session'];
  }

  if (!concern) {
    errors.concern = ['Please select your primary clinical concern'];
  }

  if (notes.length > 500) {
    errors.notes = ['Notes cannot exceed 500 characters'];
  }

  if (Object.keys(errors).length > 0) {
    return {
      success: false,
      message: 'Please correct the highlighted errors.',
      errors,
    };
  }

  // 3. Rate limiting check by sanitized phone number
  const now = Date.now();
  const lastSubmission = rateLimitMap.get(phoneNumber);
  if (lastSubmission && now - lastSubmission < 30000) {
    return {
      success: false,
      message: 'A request was just received for this number. Please wait 30 seconds before retrying.',
    };
  }
  rateLimitMap.set(phoneNumber, now);

  // Generate unique booking reference
  const bookingId = `GS-${Math.floor(100000 + Math.random() * 900000)}`;
  const timestamp = new Date().toISOString();

  // Dispatch to configured clinic webhook / email provider (optional env)
  const persisted = await dispatchBookingNotifications({
    bookingId,
    fullName,
    phoneNumber,
    preferredDate,
    preferredSession,
    concern,
    notes: notes || undefined,
    timestamp,
  });

  // Log clinical booking request for server telemetry
  console.log('[CLINIC BOOKING SUBMISSION]', {
    bookingId,
    fullName,
    phoneNumber,
    preferredDate,
    preferredSession,
    concern,
    persisted,
    timestamp,
  });

  return {
    success: true,
    persisted,
    message: 'Your appointment consultation request has been received. Please confirm your slot via WhatsApp or call +91 97602 30687.',
    data: {
      bookingId,
      fullName,
      phoneNumber,
      concern,
      preferredSession,
      preferredDate,
    },
  };
}
