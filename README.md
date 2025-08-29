# Multi-Model AI Chat Application

A sophisticated chat application that allows users to interact with multiple AI models (OpenAI, Google Gemini, and Anthropic Claude) through a single, unified interface. Built with Next.js, Supabase, and the Vercel AI SDK.

## Features

### 🤖 Multi-Model Support
- **OpenAI**: GPT-4, GPT-4 Turbo, GPT-3.5 Turbo
- **Google Gemini**: Gemini Pro, Gemini Pro Vision
- **Anthropic Claude**: Claude 3 Opus, Sonnet, Haiku

### 💬 Chat Interface
- Real-time streaming responses
- Conversation management and history
- Message persistence with Supabase
- Responsive design for all devices
- Model switching within conversations

### 👤 User Management
- Email/password authentication
- User profiles and preferences
- Secure session management
- Protected routes and middleware

### 📊 Analytics Dashboard
- Usage statistics and token tracking
- Conversation history with search
- Model usage analytics
- User profile management

### 🎨 Modern UI/UX
- Clean, professional design
- Dark/light mode support
- Responsive layout
- Accessible components with shadcn/ui

## Tech Stack

- **Framework**: Next.js 14 with App Router
- **Database**: Supabase (PostgreSQL)
- **Authentication**: Supabase Auth
- **AI Integration**: Vercel AI SDK
- **Styling**: Tailwind CSS v4
- **UI Components**: shadcn/ui
- **TypeScript**: Full type safety
- **Deployment**: Vercel

## Prerequisites

- Node.js 18+ 
- npm or yarn
- Supabase account
- API keys for AI providers:
  - OpenAI API key
  - Google AI API key (for Gemini)
  - Anthropic API key (for Claude)

## Setup Instructions

### 1. Clone and Install

\`\`\`bash
git clone <your-repo-url>
cd multi-model-chat
npm install
\`\`\`

### 2. Environment Variables

Create a `.env.local` file with the following variables:

\`\`\`env
# Supabase (automatically provided if using Vercel + Supabase integration)
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key

# AI Model API Keys
OPENAI_API_KEY=your_openai_api_key
GOOGLE_GENERATIVE_AI_API_KEY=your_google_ai_api_key
ANTHROPIC_API_KEY=your_anthropic_api_key

# Development redirect URL for Supabase auth
NEXT_PUBLIC_DEV_SUPABASE_REDIRECT_URL=http://localhost:3000
\`\`\`

### 3. Database Setup

Run the SQL schema to create the necessary tables:

\`\`\`sql
-- Execute the contents of scripts/001_create_users_schema.sql in your Supabase SQL editor
-- This creates users, conversations, and messages tables with RLS policies
\`\`\`

### 4. Supabase Authentication Configuration

In your Supabase dashboard:

1. Go to Authentication > Settings
2. Enable email/password authentication
3. Set Site URL to your domain (e.g., `http://localhost:3000` for development)
4. Add redirect URLs for authentication flows
5. Optionally enable OAuth providers (Google, GitHub)

### 5. Run Development Server

\`\`\`bash
npm run dev
\`\`\`

Visit `http://localhost:3000` to see the application.

## Project Structure

\`\`\`
├── app/
│   ├── api/chat/          # Chat API endpoint
│   ├── auth/              # Authentication pages
│   ├── chat/              # Main chat interface
│   ├── dashboard/         # User dashboard
│   └── landing/           # Landing page
├── components/
│   ├── auth/              # Authentication components
│   ├── chat/              # Chat interface components
│   ├── dashboard/         # Dashboard components
│   ├── landing/           # Landing page components
│   └── ui/                # Reusable UI components
├── lib/
│   ├── models/            # AI model configurations
│   ├── supabase/          # Supabase client utilities
│   └── utils/             # Utility functions
├── types/                 # TypeScript type definitions
└── scripts/               # Database migration scripts
\`\`\`

## Usage

### Getting Started

1. **Sign Up**: Create an account on the landing page
2. **Verify Email**: Check your email and verify your account
3. **Start Chatting**: Go to the chat interface and select an AI model
4. **Manage Conversations**: View and manage your chat history in the dashboard

### Chat Interface

- **Model Selection**: Choose from OpenAI, Gemini, or Claude models
- **New Conversation**: Start fresh conversations anytime
- **Message History**: All messages are automatically saved
- **Streaming Responses**: See AI responses in real-time

### Dashboard Features

- **Analytics**: View usage statistics and token consumption
- **Conversation Management**: Search, filter, and manage chat history
- **Profile Settings**: Update your user profile and preferences

## API Endpoints

### POST /api/chat

Handles chat messages and AI model interactions.

**Request Body:**
\`\`\`json
{
  "message": "Your message here",
  "model": "openai-gpt-4",
  "conversationId": "optional-conversation-id"
}
\`\`\`

**Response:**
Streaming response with AI-generated content and conversation metadata.

## Database Schema

### Users Table
- User profiles with authentication integration
- Automatic profile creation via database triggers

### Conversations Table
- Conversation metadata and model tracking
- User-specific conversation management

### Messages Table
- Message content with role-based organization
- Token usage tracking for analytics

All tables include Row Level Security (RLS) policies for data protection.

## Deployment

### Vercel Deployment

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy automatically on push

### Environment Variables for Production

Ensure all environment variables are set in your Vercel project settings, including AI API keys and Supabase credentials.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For issues and questions:
- Create an issue in the GitHub repository
- Check the documentation for common setup problems
- Ensure all environment variables are correctly configured

## Acknowledgments

- Built with [Next.js](https://nextjs.org/)
- Database and auth by [Supabase](https://supabase.com/)
- AI integration via [Vercel AI SDK](https://sdk.vercel.ai/)
- UI components from [shadcn/ui](https://ui.shadcn.com/)
