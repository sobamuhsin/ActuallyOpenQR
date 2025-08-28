# ActuallyOpenQR

A secure, anonymous QR code generator that creates updatable QR codes without requiring user registration. Generate QR codes that point to any URL and update their destinations anytime using a unique security phrase.

## ✨ Features

- **🔐 Anonymous & Secure** - No registration required, completely anonymous
- **🔄 Dynamic Updates** - Change QR code destinations without changing the code itself
- **🛡️ Security Phrases** - 10-word unique phrases protect your QR codes from unauthorized changes
- **📱 Mobile Responsive** - Clean, modern interface that works on all devices
- **🌙 Theme Toggle** - Switch between light and Twitter-style dimmed dark themes
- **💾 Download Support** - Download QR codes as images and security info as text files
- **🚀 No Tracking** - No analytics, no data collection, privacy-focused

## 🛠️ Tech Stack

**Frontend:**
- React 18 with TypeScript
- Vite for build tooling
- Tailwind CSS for styling
- shadcn/ui component library
- Wouter for routing
- React Query for state management

**Backend:**
- Node.js with Express.js
- TypeScript with ES modules
- QR code generation using `qrcode` library
- In-memory storage with Drizzle ORM
- RESTful API design

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/sobamuhsin/ActuallyOpenQR.git
cd ActuallyOpenQR
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5000`

## 📖 How It Works

### 1. Generate
Enter any URL to create a QR code and receive a unique 10-word security phrase. The QR code image can be downloaded and used anywhere.

### 2. Share
Your QR code will always redirect to your current target URL. Print it, share it digitally, or use it however you need.

### 3. Update
Change the destination URL anytime using your QR code ID and security phrase. The QR code image never changes, only where it points.

## 🔒 Security Features

- **No User Accounts** - Completely anonymous, no personal information stored
- **Security Phrases** - 10-word phrases from a pool of 2250+ words provide strong protection
- **Stateless Design** - No session tracking or user profiling
- **Privacy Focused** - No analytics or data collection

## 🎨 Design

The interface features a clean, modern design inspired by popular URL shorteners with:
- Twitter-style dimmed dark theme option
- Bright, accessible color contrasts
- Intuitive user experience
- Mobile-first responsive design

## 📁 Project Structure

```
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/     # UI components
│   │   ├── pages/         # Route pages
│   │   ├── lib/           # Utilities and config
│   │   └── App.tsx        # Main app component
├── server/                # Express backend
│   ├── routes.ts          # API routes
│   ├── storage.ts         # Data storage layer
│   └── index.ts          # Server entry point
├── shared/                # Shared TypeScript types
│   └── schema.ts         # Data models and validation
└── package.json
```

## 🔧 API Endpoints

- `POST /api/create` - Generate new QR code with security phrase
- `POST /api/update/:id` - Update QR code target URL with security verification
- `GET /r/:id` - QR code redirect endpoint

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- Built with modern web technologies and best practices
- Inspired by the need for privacy-focused, user-friendly QR code management
- Designed with accessibility and user experience in mind

---

**🌟 Star this repository if you find it useful!**