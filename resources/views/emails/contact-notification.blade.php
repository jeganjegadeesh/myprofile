<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>New Portfolio Message</title>
</head>
<body style="font-family: Arial, sans-serif; background: #101114; color: #ffffff; padding: 24px;">
    <div style="max-width: 600px; margin: 0 auto; background: #191B20; border: 1px solid #303238; border-radius: 12px; padding: 24px;">
        <h2 style="color: #C5F467; margin-top: 0;">New Contact Submission</h2>
        <p style="color: #B7BAC2; margin: 8px 0;"><strong>From:</strong> {{ $contactMessage->name }} ({{ $contactMessage->email }})</p>
        <p style="color: #B7BAC2; margin: 8px 0;"><strong>Subject:</strong> {{ $contactMessage->subject }}</p>
        <hr style="border: 0; border-top: 1px solid #303238; margin: 16px 0;">
        <p style="color: #ffffff; white-space: pre-line; line-height: 1.6;">{{ $contactMessage->message }}</p>
        <hr style="border: 0; border-top: 1px solid #303238; margin: 16px 0;">
        <p style="color: #B7BAC2; font-size: 12px;">Sent from your portfolio contact form ({{ $contactMessage->created_at?->toDayDateTimeString() }}).</p>
    </div>
</body>
</html>
