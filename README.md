# SecureFile Online

SecureFile Online is a privacy-focused web application that allows users to encrypt and decrypt files directly in the browser using a password. Files are never stored on the server, ensuring data security and user privacy.

Live URL: [https://securefile.online](https://securefile.online)

---

## Features

* Client-side file encryption and decryption
* Password-protected encryption
* Supports multiple file types (PDF, ZIP, images, documents, etc.)
* Fast processing using modern browser APIs
* No file uploads; all operations happen locally in the browser
* Clean and minimal user interface

---

## Tech Stack

### Frontend

* Next.js
* TypeScript
* Web Crypto API

### Deployment

* Vercel
* Custom domain: securefile.online

## How It Works

1. The user selects a file
2. The user enters a password
3. The file is encrypted or decrypted locally in the browser
4. The processed file is downloaded instantly
5. No data is sent to or stored on a server

---

## Security Model

* Uses browser-native cryptography via the Web Crypto API
* Passwords are never stored or transmitted
* Files are never uploaded to a backend server
* Designed to minimize exposure to server-side data breaches

Important: If the password is lost, the encrypted file cannot be recovered.

---

## Local Development

```bash
# Clone the repository
git clone https://github.com/Somnath-Mishra/securefile.git

# Install dependencies
npm install

# Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.


---

If you find this project useful, consider giving it a star.
