## Reflection Questions

### 1. Why is email verification important for security? What problems does it prevent?

Email verification helps confirm that the user owns the email address they provided. It prevents fake accounts, incorrect email addresses, and unauthorized access. It also makes sure that important account messages can reach the correct user.

### 2. Explain the "always return success" pattern in forgot password. Why is it a security best practice?

The system always returns the same success message whether the email exists or not. This prevents attackers from discovering which email addresses are registered in the system. It protects users' privacy and helps prevent email enumeration attacks.

### 3. What's the difference between a verification token and a reset token? Why do they have different expiration times?

A verification token is used to confirm a user's email address, while a reset token is used to change a forgotten password. They have different expiration times because password reset tokens are more sensitive. In our system, the verification token expires after 24 hours, while the reset token expires after 1 hour.

### 4. Why do we use crypto.randomBytes(32) instead of Math.random() or Date.now() for token generation?

We use `crypto.randomBytes(32)` because it generates secure and unpredictable random values. Unlike `Math.random()` or `Date.now()`, it is designed for security purposes. This makes tokens harder for attackers to guess.

### 5. What happens if a user never verifies their email? How does your system handle this?

If a user never verifies their email, their account remains unverified. Our system prevents unverified users from logging in. They can request another verification email to complete the process.

### 6. Explain why tokens are cleared after use. What security risk does this prevent?

Tokens are cleared after use so they cannot be used again. This prevents token reuse and reduces the risk of unauthorized access if someone gets an old verification or password reset link.

### 7. What is email enumeration and how does your implementation prevent it?

Email enumeration happens when attackers try to find out which email addresses are registered in a system. Our forgot-password feature prevents this by returning the same success message whether the email exists or not. This makes it harder for attackers to identify registered users.

### 8. If you had to implement two-factor authentication (2FA) on top of this system, how would you approach it?

I would add another security step after the user enters their correct email and password. The system would require a verification code from an authenticator app or a trusted device. The user must enter the correct code before accessing their account.

### 9. What are the trade-offs between using Ethereal (test service) vs. SendGrid (production service)?

Ethereal is useful for testing because it allows developers to preview emails without sending them to real users. However, it is not intended for actual email delivery. SendGrid is designed for production and can deliver emails to real users, but it requires proper configuration and may involve additional costs.

### 10. How would you handle a situation where a user's email provider marks your emails as spam?

I would check the email configuration and make sure the sender domain is properly authenticated using SPF, DKIM, and DMARC. I would also use a verified sender address, avoid suspicious email content, and monitor email delivery reports. If necessary, I would ask the user to check their spam folder.
